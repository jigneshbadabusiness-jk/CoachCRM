/* js/pages/AutomationPage.js */
import store from '../store.js';
import { interpolateTemplate } from '../utils.js';

export default class AutomationPage {
  constructor() {
    this.activeTab = 'campaigns'; // 'campaigns' or 'templates'
    this.showRuleModal = false;
    this.showTemplateModal = false;
    
    // Subscribe to store updates
    this.unsubscribe = store.subscribe(() => {
      this.reRender();
    });
  }

  render() {
    return `
      <div class="page-container">
        <!-- Tabs -->
        <div class="tabs">
          <div class="tab-item ${this.activeTab === 'campaigns' ? 'active' : ''}" id="tab-campaign-rules">Trigger Campaigns</div>
          <div class="tab-item ${this.activeTab === 'templates' ? 'active' : ''}" id="tab-templates-library">Message Templates</div>
        </div>

        <!-- Content Area -->
        <div class="automation-content" id="automation-tab-body">
          ${this.activeTab === 'campaigns' ? this.renderCampaigns() : this.renderTemplates()}
        </div>

        <!-- Create Rule Modal -->
        ${this.showRuleModal ? this.renderRuleModal() : ''}

        <!-- Create Template Modal -->
        ${this.showTemplateModal ? this.renderTemplateModal() : ''}
      </div>
    `;
  }

  renderCampaigns() {
    const rules = store.getAutomations();
    
    return `
      <div class="card bg-glass">
        <div class="list-header" style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <h3 class="card-title">Lead Automation Rules</h3>
            <p class="text-secondary font-sm">Set up trigger-based follow-ups to engage leads instantly.</p>
          </div>
          <button class="btn btn-primary" id="open-rule-modal"><i data-lucide="plus"></i> Add Rule</button>
        </div>

        <div class="rules-grid">
          ${rules.length === 0 ? `
            <div class="empty-list-placeholder">No active campaign rules. Create one to automate your lead follow-up.</div>
          ` : rules.map(rule => {
            const template = store.getTemplates().find(t => t.id === rule.templateId);
            return `
              <div class="rule-card card bg-glass card-interactive">
                <div class="rule-card-header">
                  <div class="rule-title-group">
                    <span class="rule-name">${rule.name}</span>
                    <span class="badge badge-info">${rule.trigger.replace('_', ' ')}</span>
                  </div>
                  <label class="switch">
                    <input type="checkbox" class="toggle-rule-active" data-id="${rule.id}" ${rule.active ? 'checked' : ''}>
                    <span class="slider round"></span>
                  </label>
                </div>
                
                <div class="rule-flow-graphic">
                  <div class="flow-step">
                    <i data-lucide="sparkles" class="step-icon"></i>
                    <span>Trigger Form</span>
                  </div>
                  <div class="flow-arrow"><i data-lucide="chevron-right"></i></div>
                  <div class="flow-step">
                    <i data-lucide="${rule.actionType === 'whatsapp' ? 'message-circle' : 'mail'}" class="step-icon"></i>
                    <span>${rule.actionType === 'whatsapp' ? 'WhatsApp' : 'Email'}</span>
                  </div>
                </div>

                <div class="rule-footer">
                  <span class="rule-template-ref">Template: <strong>${template ? template.name : 'Unknown'}</strong></span>
                  <button class="btn-icon btn-sm delete-rule-btn" data-id="${rule.id}"><i data-lucide="trash-2"></i></button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  renderTemplates() {
    const templates = store.getTemplates();
    const mockLead = { name: "Sarah Jenkins", company: "TechCorp" };

    return `
      <div class="grid-2" style="grid-template-columns: 1.1fr 0.9fr; align-items: start;">
        <!-- Templates List -->
        <div class="card bg-glass">
          <div class="list-header" style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <h3 class="card-title">Message Templates</h3>
              <p class="text-secondary font-sm">Manage SMS, WhatsApp, and Email copies.</p>
            </div>
            <button class="btn btn-primary" id="open-template-modal"><i data-lucide="plus"></i> Create Template</button>
          </div>

          <div class="templates-list">
            ${templates.map(tpl => `
              <div class="template-item-card card bg-glass card-interactive" data-tpl-id="${tpl.id}">
                <div class="tpl-item-header">
                  <div class="tpl-icon-box ${tpl.type === 'whatsapp' ? 'green' : 'blue'}">
                    <i data-lucide="${tpl.type === 'whatsapp' ? 'message-square' : 'mail'}"></i>
                  </div>
                  <div class="tpl-item-details">
                    <span class="tpl-item-name">${tpl.name}</span>
                    <span class="tpl-item-type">${tpl.type.toUpperCase()}</span>
                  </div>
                </div>
                <div class="tpl-item-preview-text">${tpl.body.substr(0, 80)}...</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Real-Time Template Compiler Preview -->
        <div class="card bg-glass">
          <h3 class="card-title">Dynamic Output Preview</h3>
          <p class="text-secondary font-sm" style="margin-bottom:12px;">This displays how merge tags compile for prospective client <strong>${mockLead.name}</strong>.</p>
          
          <div class="compiled-preview-box" id="template-compilation-box">
            <span class="preview-empty-hint">Select a template on the left to preview compiled view.</span>
          </div>
        </div>
      </div>
    `;
  }

  renderRuleModal() {
    const templates = store.getTemplates();
    return `
      <div class="modal-backdrop" id="rule-modal-backdrop">
        <div class="modal">
          <div class="modal-header">
            <h3>Add Campaign Rule</h3>
            <button class="btn-icon" id="close-rule-modal"><i data-lucide="x"></i></button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label">Rule / Campaign Name</label>
              <input type="text" class="form-input" id="rule-name-input" placeholder="e.g. Lead Form Auto Welcome">
            </div>
            
            <div class="form-group">
              <label class="form-label">Event Trigger</label>
              <select class="form-select" id="rule-trigger-input">
                <option value="form_submission">Form Submitted (Lead Captured)</option>
                <option value="appointment_booked">Appointment Calendar Booked</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Action Delivery Channel</label>
              <select class="form-select" id="rule-action-input">
                <option value="whatsapp">Send WhatsApp Message</option>
                <option value="email">Send Email Campaign</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Select Message Template</label>
              <select class="form-select" id="rule-template-input">
                ${templates.map(t => `<option value="${t.id}">${t.name} (${t.type.toUpperCase()})</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="cancel-rule-modal">Cancel</button>
            <button class="btn btn-primary" id="save-new-rule">Create Rule</button>
          </div>
        </div>
      </div>
    `;
  }

  renderTemplateModal() {
    return `
      <div class="modal-backdrop" id="template-modal-backdrop">
        <div class="modal" style="max-width:600px;">
          <div class="modal-header">
            <h3>Create Message Template</h3>
            <button class="btn-icon" id="close-template-modal"><i data-lucide="x"></i></button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label">Template Title</label>
              <input type="text" class="form-input" id="tpl-name-input" placeholder="e.g. Discovery Call Prep Notice">
            </div>

            <div class="form-group">
              <label class="form-label">Template Type</label>
              <select class="form-select" id="tpl-type-input">
                <option value="whatsapp">WhatsApp / SMS Template</option>
                <option value="email">Email Template</option>
              </select>
            </div>

            <div class="form-group" id="tpl-subject-group" style="display:none;">
              <label class="form-label">Email Subject</label>
              <input type="text" class="form-input" id="tpl-subject-input" placeholder="Enter email subject line">
            </div>

            <div class="form-group">
              <label class="form-label">Message Body</label>
              <div class="merge-tags-toolbar">
                <button class="btn btn-secondary btn-sm merge-tag-btn" data-tag="{first_name}">+ First Name</button>
                <button class="btn btn-secondary btn-sm merge-tag-btn" data-tag="{company}">+ Company Name</button>
                <button class="btn btn-secondary btn-sm merge-tag-btn" data-tag="{booking_link}">+ Booking Link</button>
              </div>
              <textarea class="form-textarea" id="tpl-body-input" placeholder="Type template body. Use {first_name} for personalization..."></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="cancel-template-modal">Cancel</button>
            <button class="btn btn-primary" id="save-new-template">Save Template</button>
          </div>
        </div>
      </div>
    `;
  }

  onMount() {
    this.addEventListeners();
    this.injectStyles();
  }

  reRender() {
    const tabBody = document.getElementById('automation-tab-body');
    if (tabBody) {
      tabBody.innerHTML = this.activeTab === 'campaigns' ? this.renderCampaigns() : this.renderTemplates();
    }
    
    // Manage Rule Modal in DOM
    const ruleBackdrop = document.getElementById('rule-modal-backdrop');
    if (this.showRuleModal && !ruleBackdrop) {
      this.reRenderFull();
    } else if (!this.showRuleModal && ruleBackdrop) {
      this.reRenderFull();
    }

    // Manage Template Modal in DOM
    const templateBackdrop = document.getElementById('template-modal-backdrop');
    if (this.showTemplateModal && !templateBackdrop) {
      this.reRenderFull();
    } else if (!this.showTemplateModal && templateBackdrop) {
      this.reRenderFull();
    }

    if (window.lucide) window.lucide.createIcons();
  }

  reRenderFull() {
    const mainContent = document.getElementById('main-content-display');
    if (mainContent) {
      mainContent.innerHTML = this.render();
      this.onMount();
    }
  }

  addEventListeners() {
    // Tab switching
    const tabCamp = document.getElementById('tab-campaign-rules');
    const tabTpl = document.getElementById('tab-templates-library');
    
    if (tabCamp && tabTpl) {
      tabCamp.addEventListener('click', () => {
        this.activeTab = 'campaigns';
        this.reRenderFull();
      });
      tabTpl.addEventListener('click', () => {
        this.activeTab = 'templates';
        this.reRenderFull();
      });
    }

    // Modal triggers & action listeners
    document.addEventListener('click', (e) => {
      // Toggle Campaign Rule Modal
      if (e.target.id === 'open-rule-modal') {
        this.showRuleModal = true;
        this.reRenderFull();
      }
      if (e.target.closest('#close-rule-modal') || e.target.closest('#cancel-rule-modal') || e.target.id === 'rule-modal-backdrop') {
        this.showRuleModal = false;
        this.reRenderFull();
      }

      // Save new Campaign Rule
      if (e.target.id === 'save-new-rule') {
        const nameVal = document.getElementById('rule-name-input')?.value;
        const trigger = document.getElementById('rule-trigger-input')?.value;
        const actionType = document.getElementById('rule-action-input')?.value;
        const templateId = document.getElementById('rule-template-input')?.value;

        if (nameVal && templateId) {
          store.addAutomation({ name: nameVal, trigger, actionType, templateId });
          this.showRuleModal = false;
          this.reRenderFull();
        } else {
          alert("All fields are required.");
        }
      }

      // Toggle Template Modal
      if (e.target.id === 'open-template-modal') {
        this.showTemplateModal = true;
        this.reRenderFull();
      }
      if (e.target.closest('#close-template-modal') || e.target.closest('#cancel-template-modal') || e.target.id === 'template-modal-backdrop') {
        this.showTemplateModal = false;
        this.reRenderFull();
      }

      // Save Template
      if (e.target.id === 'save-new-template') {
        const name = document.getElementById('tpl-name-input')?.value;
        const type = document.getElementById('tpl-type-input')?.value;
        const subject = document.getElementById('tpl-subject-input')?.value;
        const body = document.getElementById('tpl-body-input')?.value;

        if (name && body) {
          store.addTemplate({ name, type, subject, body });
          this.showTemplateModal = false;
          this.reRenderFull();
        } else {
          alert("Template Title and Body content are required.");
        }
      }

      // Click template item on list to show compiler preview
      const tplItem = e.target.closest('.template-item-card');
      if (tplItem) {
        const id = tplItem.getAttribute('data-tpl-id');
        this.showTemplateCompiler(id);
      }

      // Delete rule
      const delBtn = e.target.closest('.delete-rule-btn');
      if (delBtn) {
        const ruleId = delBtn.getAttribute('data-id');
        if (confirm("Delete this automation rule?")) {
          store.deleteAutomation(ruleId);
        }
      }

      // Merge tags insertion
      const tagBtn = e.target.closest('.merge-tag-btn');
      if (tagBtn) {
        const tag = tagBtn.getAttribute('data-tag');
        const textarea = document.getElementById('tpl-body-input');
        if (textarea) {
          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          const text = textarea.value;
          textarea.value = text.substring(0, start) + tag + text.substring(end);
          textarea.focus();
          textarea.selectionStart = textarea.selectionEnd = start + tag.length;
        }
      }
    });

    // Toggle rule active status
    document.addEventListener('change', (e) => {
      if (e.target.classList.contains('toggle-rule-active')) {
        const id = e.target.getAttribute('data-id');
        const active = e.target.checked;
        store.updateAutomation(id, { active });
      }

      // Toggle subject input in template creator based on type selection
      if (e.target.id === 'tpl-type-input') {
        const isEmail = e.target.value === 'email';
        const grp = document.getElementById('tpl-subject-group');
        if (grp) grp.style.display = isEmail ? 'block' : 'none';
      }
    });
  }

  showTemplateCompiler(templateId) {
    const template = store.getTemplates().find(t => t.id === templateId);
    const container = document.getElementById('template-compilation-box');
    
    if (template && container) {
      const mockLead = { name: "Sarah Jenkins", company: "TechCorp" };
      const compiledText = interpolateTemplate(template.body, mockLead);
      
      let previewMarkup = "";
      if (template.type === 'whatsapp') {
        previewMarkup = `
          <div class="whatsapp-mock-bubble">
            <div class="wa-bubble-body">
              <p class="wa-message-text">${compiledText.replaceAll('\n', '<br>')}</p>
              <span class="wa-message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
            </div>
          </div>
        `;
      } else {
        previewMarkup = `
          <div class="email-mock-preview">
            <div class="email-preview-header">
              <div><strong>Subject:</strong> ${template.subject ? interpolateTemplate(template.subject, mockLead) : '(No Subject)'}</div>
              <div><strong>To:</strong> sarah.j@techcorp.io</div>
            </div>
            <div class="email-preview-body">
              ${compiledText.replaceAll('\n', '<br>')}
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <h4 style="margin-bottom:8px; font-weight:600;">${template.name} (${template.type.toUpperCase()})</h4>
        ${previewMarkup}
      `;
    }
  }

  onUnmount() {
    if (this.unsubscribe) this.unsubscribe();
  }

  injectStyles() {
    if (document.getElementById('automation-page-styles')) return;

    const styles = `
      .rules-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: var(--spacing-lg);
        margin-top: var(--spacing-md);
      }
      
      .rule-card {
        padding: var(--spacing-md);
        gap: var(--spacing-md);
      }
      
      .rule-card-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
      }
      
      .rule-title-group {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      
      .rule-name {
        font-weight: 600;
        font-size: 0.95rem;
      }
      
      /* Toggle Switch styles */
      .switch {
        position: relative;
        display: inline-block;
        width: 38px;
        height: 20px;
        flex-shrink: 0;
      }
      .switch input { opacity: 0; width: 0; height: 0; }
      .slider {
        position: absolute;
        cursor: pointer;
        top: 0; left: 0; right: 0; bottom: 0;
        background-color: rgba(255,255,255,0.08);
        transition: .4s;
        border: var(--border-glass);
      }
      .slider:before {
        position: absolute;
        content: "";
        height: 12px; width: 12px;
        left: 3px; bottom: 3px;
        background-color: var(--text-secondary);
        transition: .4s;
      }
      input:checked + .slider { background-color: var(--primary); }
      input:checked + .slider:before {
        transform: translateX(18px);
        background-color: #ffffff;
      }
      .slider.round { border-radius: 34px; }
      .slider.round:before { border-radius: 50%; }
      
      /* Flow Graphic */
      .rule-flow-graphic {
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0,0,0,0.15);
        border-radius: var(--radius-md);
        padding: 10px;
        gap: var(--spacing-md);
        border: 1px solid rgba(255,255,255,0.02);
      }
      
      body.light-mode .rule-flow-graphic {
        background: rgba(0,0,0,0.02);
      }
      
      .flow-step {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 0.75rem;
        font-weight: 500;
        color: var(--text-secondary);
      }
      
      .step-icon { width: 14px; height: 14px; color: var(--primary); }
      .flow-arrow { color: var(--text-muted); display: flex; }
      .flow-arrow i { width: 14px; height: 14px; }
      
      .rule-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-top: 1px solid rgba(255,255,255,0.04);
        padding-top: var(--spacing-sm);
        font-size: 0.75rem;
        color: var(--text-secondary);
      }
      
      body.light-mode .rule-footer {
        border-top-color: rgba(0,0,0,0.03);
      }
      
      /* Templates List styling */
      .templates-list {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-md);
        margin-top: var(--spacing-md);
      }
      
      .template-item-card {
        padding: var(--spacing-md);
        cursor: pointer;
      }
      
      .tpl-item-header {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
      }
      
      .tpl-icon-box {
        width: 32px;
        height: 32px;
        border-radius: var(--radius-sm);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tpl-icon-box.green { background: rgba(16,185,129,0.1); color: #10b981; }
      .tpl-icon-box.blue { background: rgba(59,130,246,0.1); color: #3b82f6; }
      .tpl-icon-box i { width: 16px; height: 16px; }
      
      .tpl-item-details {
        display: flex;
        flex-direction: column;
      }
      .tpl-item-name { font-size: 0.85rem; font-weight: 600; }
      .tpl-item-type { font-size: 0.65rem; color: var(--text-muted); font-weight: 600; }
      .tpl-item-preview-text { font-size: 0.75rem; color: var(--text-secondary); margin-top: 8px; }
      
      /* Compilation preview */
      .compiled-preview-box {
        background: rgba(0,0,0,0.15);
        border: var(--border-glass);
        border-radius: var(--radius-md);
        padding: var(--spacing-lg);
        min-height: 240px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
      
      body.light-mode .compiled-preview-box {
        background: rgba(0,0,0,0.02);
      }
      
      .preview-empty-hint {
        color: var(--text-muted);
        font-size: 0.85rem;
        text-align: center;
      }
      
      /* WhatsApp Message bubble mockup */
      .whatsapp-mock-bubble {
        background: #075e54; /* dark green theme */
        padding: var(--spacing-md);
        border-radius: var(--radius-lg) var(--radius-lg) 0 var(--radius-lg);
        max-width: 85%;
        align-self: flex-end;
        box-shadow: var(--shadow-sm);
        margin-top: 12px;
      }
      .wa-bubble-body {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .wa-message-text { font-size: 0.85rem; color: white; line-height: 1.4; }
      .wa-message-time { font-size: 0.65rem; color: rgba(255,255,255,0.7); text-align: right; }
      
      /* Email mockup */
      .email-mock-preview {
        background: var(--background-secondary);
        border: var(--border-glass);
        border-radius: var(--radius-md);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .email-preview-header {
        background: rgba(255,255,255,0.02);
        border-bottom: var(--border-glass);
        padding: var(--spacing-sm) var(--spacing-md);
        font-size: 0.75rem;
        color: var(--text-secondary);
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .email-preview-body {
        padding: var(--spacing-md);
        font-size: 0.8rem;
        line-height: 1.5;
        color: var(--text-primary);
      }
      
      /* Merge tags */
      .merge-tags-toolbar {
        display: flex;
        gap: 6px;
        margin-bottom: 6px;
      }
      .merge-tag-btn {
        padding: 2px 6px !important;
        font-size: 0.7rem !important;
      }
    `;

    const styleEl = document.createElement('style');
    styleEl.id = 'automation-page-styles';
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
  }
}
