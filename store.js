/* js/store.js */
import { INITIAL_DATABASE } from './database.js';
import { generateId, interpolateTemplate } from './utils.js';

const STORAGE_KEY = 'coachcrm_db';

class Store {
  constructor() {
    this.state = this.loadState();
    this.subscribers = new Set();
  }

  loadState() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error("Failed to parse storage, using database seed", e);
    }
    
    // Seed and return initial data
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATABASE));
    return JSON.parse(JSON.stringify(INITIAL_DATABASE));
  }

  saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    this.notify();
  }

  /* --- Subscriptions --- */
  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  notify() {
    for (const callback of this.subscribers) {
      try {
        callback(this.state);
      } catch (e) {
        console.error("Subscriber notification failed", e);
      }
    }
  }

  /* --- Getters --- */
  getLeads() { return this.state.leads; }
  getLead(id) { return this.state.leads.find(l => l.id === id); }
  getAppointments() { return this.state.appointments; }
  getCourses() { return this.state.courses; }
  getChats() { return this.state.chats; }
  getTemplates() { return this.state.templates; }
  getAutomations() { return this.state.automations; }
  getSettings() { return this.state.settings; }

  /* --- Lead Mutations --- */
  addLead(leadData) {
    const newLead = {
      id: generateId('lead'),
      name: leadData.name || 'Anonymous Prospect',
      email: leadData.email || '',
      phone: leadData.phone || '',
      company: leadData.company || '',
      value: Number(leadData.value) || 0,
      status: leadData.status || 'new',
      source: leadData.source || 'Manual Entry',
      tags: leadData.tags || [],
      createdAt: new Date().toISOString(),
      notes: leadData.notes || '',
      activity: [
        { id: generateId('act'), type: 'note', content: 'Lead created.', date: new Date().toISOString() }
      ],
      lmsProgress: leadData.lmsProgress || {}
    };
    this.state.leads.unshift(newLead);
    this.saveState();
    
    // Run automations for form submission
    if (newLead.source !== 'Manual Entry') {
      this.triggerAutomation('form_submission', newLead);
    }
    
    return newLead;
  }

  updateLead(leadId, updatedFields) {
    const leadIndex = this.state.leads.findIndex(l => l.id === leadId);
    if (leadIndex !== -1) {
      this.state.leads[leadIndex] = { ...this.state.leads[leadIndex], ...updatedFields };
      this.saveState();
    }
  }

  deleteLead(leadId) {
    this.state.leads = this.state.leads.filter(l => l.id !== leadId);
    // clean up associated chats
    this.state.chats = this.state.chats.filter(c => c.leadId !== leadId);
    // clean up associated appointments
    this.state.appointments = this.state.appointments.filter(a => a.leadId !== leadId);
    this.saveState();
  }

  moveLead(leadId, newStatus) {
    const lead = this.getLead(leadId);
    if (lead && lead.status !== newStatus) {
      const oldStatus = lead.status;
      lead.status = newStatus;
      lead.activity.unshift({
        id: generateId('act'),
        type: 'status_change',
        content: `Status updated from ${oldStatus.replace('_', ' ')} to ${newStatus.replace('_', ' ')}.`,
        date: new Date().toISOString()
      });
      this.saveState();
    }
  }

  addLeadActivity(leadId, activityType, content) {
    const lead = this.getLead(leadId);
    if (lead) {
      lead.activity.unshift({
        id: generateId('act'),
        type: activityType,
        content: content,
        date: new Date().toISOString()
      });
      this.saveState();
    }
  }

  /* --- Appointment Mutations --- */
  addAppointment(apptData) {
    const newAppt = {
      id: generateId('appt'),
      leadId: apptData.leadId || '',
      title: apptData.title || 'Meeting',
      start: apptData.start,
      end: apptData.end,
      type: apptData.type || 'Discovery Call',
      notes: apptData.notes || ''
    };
    this.state.appointments.push(newAppt);
    
    // Log appointment activity for lead
    if (newAppt.leadId) {
      this.addLeadActivity(
        newAppt.leadId, 
        'meeting', 
        `Meeting booked: ${newAppt.title} (${new Date(newAppt.start).toLocaleString()})`
      );
      
      const lead = this.getLead(newAppt.leadId);
      if (lead) {
        this.triggerAutomation('appointment_booked', lead, {
          bookingDate: new Date(newAppt.start).toLocaleDateString(),
          bookingTime: new Date(newAppt.start).toLocaleTimeString()
        });
      }
    }
    
    this.saveState();
    return newAppt;
  }

  /* --- LMS Mutations --- */
  addCourse(courseData) {
    const newCourse = {
      id: generateId('course'),
      title: courseData.title,
      description: courseData.description,
      banner: courseData.banner || 'linear-gradient(135deg, #3b82f6, #06b6d4)',
      modules: []
    };
    this.state.courses.push(newCourse);
    this.saveState();
    return newCourse;
  }

  addModule(courseId, moduleTitle) {
    const course = this.state.courses.find(c => c.id === courseId);
    if (course) {
      const newModule = {
        id: generateId('module'),
        title: moduleTitle,
        lessons: []
      };
      course.modules.push(newModule);
      this.saveState();
      return newModule;
    }
  }

  addLesson(courseId, moduleId, lessonData) {
    const course = this.state.courses.find(c => c.id === courseId);
    if (course) {
      const module = course.modules.find(m => m.id === moduleId);
      if (module) {
        const newLesson = {
          id: generateId('lesson'),
          title: lessonData.title,
          duration: lessonData.duration || '10m',
          videoUrl: lessonData.videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4',
          content: lessonData.content || ''
        };
        module.lessons.push(newLesson);
        this.saveState();
        return newLesson;
      }
    }
  }

  updateLeadLmsProgress(leadId, courseId, progressPercentage) {
    const lead = this.getLead(leadId);
    if (lead) {
      lead.lmsProgress = lead.lmsProgress || {};
      const currentProgress = lead.lmsProgress[courseId] || 0;
      if (progressPercentage > currentProgress) {
        lead.lmsProgress[courseId] = progressPercentage;
        this.addLeadActivity(leadId, 'lms', `Progress in course updated to ${progressPercentage}%`);
        this.saveState();
      }
    }
  }

  /* --- WhatsApp / Chat Mutations --- */
  getOrCreateChatForLead(leadId) {
    let chat = this.state.chats.find(c => c.leadId === leadId);
    if (!chat) {
      const lead = this.getLead(leadId);
      chat = {
        id: generateId('chat'),
        leadId: leadId,
        name: lead ? lead.name : 'Unknown Contact',
        unread: 0,
        messages: []
      };
      this.state.chats.push(chat);
      this.saveState();
    }
    return chat;
  }

  sendWhatsAppMessage(chatId, content, sender = 'coach') {
    const chat = this.state.chats.find(c => c.id === chatId);
    if (chat) {
      const newMsg = {
        id: generateId('msg'),
        sender: sender,
        content: content,
        timestamp: new Date().toISOString()
      };
      chat.messages.push(newMsg);
      if (sender === 'client') {
        chat.unread += 1;
      }
      
      // Update Lead timeline
      if (chat.leadId) {
        this.addLeadActivity(
          chat.leadId,
          sender === 'coach' ? 'sms' : 'incoming_sms',
          `${sender === 'coach' ? 'Sent' : 'Received'} WhatsApp: "${content}"`
        );
      }
      
      this.saveState();
      return newMsg;
    }
  }

  clearUnreadCount(chatId) {
    const chat = this.state.chats.find(c => c.id === chatId);
    if (chat && chat.unread > 0) {
      chat.unread = 0;
      this.saveState();
    }
  }

  /* --- Automation Logic --- */
  triggerAutomation(triggerType, lead, extraVars = {}) {
    const activeRules = this.state.automations.filter(a => a.trigger === triggerType && a.active);
    
    activeRules.forEach(rule => {
      const template = this.state.templates.find(t => t.id === rule.templateId);
      if (template) {
        const bodyContent = interpolateTemplate(template.body, { ...lead, ...extraVars });
        
        // Schedule execute (mocked as instant or tiny delay for user feedback)
        setTimeout(() => {
          if (rule.actionType === 'whatsapp') {
            const chat = this.getOrCreateChatForLead(lead.id);
            this.sendWhatsAppMessage(chat.id, bodyContent, 'coach');
          } else if (rule.actionType === 'email') {
            this.addLeadActivity(
              lead.id, 
              'email', 
              `Sent Email [${template.name}]: "${bodyContent}"`
            );
          }
        }, 1000);
      }
    });
  }

  addAutomation(rule) {
    const newRule = {
      id: generateId('auto'),
      name: rule.name,
      trigger: rule.trigger,
      actionType: rule.actionType,
      templateId: rule.templateId,
      delayDays: Number(rule.delayDays) || 0,
      active: true
    };
    this.state.automations.push(newRule);
    this.saveState();
    return newRule;
  }

  updateAutomation(id, fields) {
    const idx = this.state.automations.findIndex(a => a.id === id);
    if (idx !== -1) {
      this.state.automations[idx] = { ...this.state.automations[idx], ...fields };
      this.saveState();
    }
  }

  deleteAutomation(id) {
    this.state.automations = this.state.automations.filter(a => a.id !== id);
    this.saveState();
  }

  addTemplate(tpl) {
    const newTpl = {
      id: generateId('tpl'),
      name: tpl.name,
      type: tpl.type,
      subject: tpl.subject || '',
      body: tpl.body
    };
    this.state.templates.push(newTpl);
    this.saveState();
    return newTpl;
  }

  /* --- Settings --- */
  updateSettings(fields) {
    this.state.settings = { ...this.state.settings, ...fields };
    this.saveState();
  }
}

// Export a single instance to be used application-wide
export const store = new Store();
export default store;
