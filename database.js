/* js/database.js */

export const INITIAL_DATABASE = {
  leads: [
    {
      id: "lead_1",
      name: "Sarah Jenkins",
      email: "sarah.j@techcorp.io",
      phone: "+1 (555) 234-5678",
      company: "TechCorp Inc.",
      value: 3500,
      status: "new",
      source: "Landing Page",
      tags: ["High Ticket", "Enterprise"],
      createdAt: "2026-06-05T08:30:00Z",
      notes: "Interested in the Executive Coaching Package. Wants to scale her engineering team from 10 to 50 managers.",
      activity: [
        { id: "act_1", type: "note", content: "Created lead from High Ticket Landing Page.", date: "2026-06-05T08:30:00Z" }
      ],
      lmsProgress: {}
    },
    {
      id: "lead_2",
      name: "David Chen",
      email: "dchen@innovatelab.co",
      phone: "+1 (555) 876-5432",
      company: "Innovate Labs",
      value: 1200,
      status: "contacted",
      source: "LinkedIn Outreach",
      tags: ["Consulting"],
      createdAt: "2026-06-03T10:15:00Z",
      notes: "Expressed interest in business agility workshops. Sent calendar link for introductory chat.",
      activity: [
        { id: "act_2", type: "note", content: "LinkedIn contact established.", date: "2026-06-03T10:15:00Z" },
        { id: "act_3", type: "sms", content: "Sent WhatsApp message: 'Hi David! Let me know if you would like to chat about business agility.'", date: "2026-06-03T10:20:00Z" }
      ],
      lmsProgress: {}
    },
    {
      id: "lead_3",
      name: "Emma Watson",
      email: "emma@creativestudio.com",
      phone: "+1 (555) 345-6789",
      company: "Creative Studio",
      value: 5000,
      status: "meeting_scheduled",
      source: "Referral",
      tags: ["Premium VIP"],
      createdAt: "2026-06-01T14:00:00Z",
      notes: "Referred by Mark. Looking for a 12-month business alignment framework. Booked strategy call.",
      activity: [
        { id: "act_4", type: "note", content: "Referral intake logged.", date: "2026-06-01T14:00:00Z" },
        { id: "act_5", type: "meeting", content: "Discovery Call scheduled for 2026-06-07 at 10:00 AM.", date: "2026-06-02T09:00:00Z" }
      ],
      lmsProgress: {
        "course_1": 15
      }
    },
    {
      id: "lead_4",
      name: "Marcus Aurelius",
      email: "marcus@philosophy.edu",
      phone: "+1 (555) 456-7890",
      company: "Stoic Consulting",
      value: 2500,
      status: "proposal_sent",
      source: "Webinar",
      tags: ["Leadership"],
      createdAt: "2026-05-28T16:45:00Z",
      notes: "Proposal sent for 'Modern Stoic Leadership Masterclass' for 5 key partners. Waiting on signoff.",
      activity: [
        { id: "act_6", type: "note", content: "Attended webinar: 'Leading with Resiliency'.", date: "2026-05-28T16:45:00Z" },
        { id: "act_7", type: "proposal", content: "Sent Executive stoic program proposal ($2,500 total).", date: "2026-05-30T11:00:00Z" }
      ],
      lmsProgress: {
        "course_1": 60,
        "course_2": 10
      }
    },
    {
      id: "lead_5",
      name: "Olivia Martinez",
      email: "olivia.m@greenventures.org",
      phone: "+1 (555) 567-8901",
      company: "Green Ventures",
      value: 7500,
      status: "won",
      source: "Google Search",
      tags: ["Enterprise", "High Ticket"],
      createdAt: "2026-05-15T09:00:00Z",
      notes: "Closed 6-month scale consulting retainer. Setup student profile for LMS.",
      activity: [
        { id: "act_8", type: "note", content: "First intake completed.", date: "2026-05-15T09:00:00Z" },
        { id: "act_9", type: "contract", content: "Signed contract & paid retainer deposit.", date: "2026-05-18T15:30:00Z" }
      ],
      lmsProgress: {
        "course_1": 100,
        "course_2": 80
      }
    },
    {
      id: "lead_6",
      name: "Robert Kovacs",
      email: "rkovacs@retailhub.net",
      phone: "+1 (555) 678-9012",
      company: "RetailHub Ltd.",
      value: 1500,
      status: "lost",
      source: "Cold Email",
      tags: ["Retail"],
      createdAt: "2026-05-20T11:30:00Z",
      notes: "Budget constraints. Did not qualify at this time. Keep in newsletter database.",
      activity: [
        { id: "act_10", type: "note", content: "Expressed budget constraints.", date: "2026-05-25T14:00:00Z" }
      ],
      lmsProgress: {}
    }
  ],
  
  appointments: [
    {
      id: "appt_1",
      leadId: "lead_3",
      title: "Discovery Call - Emma Watson",
      start: "2026-06-07T10:00:00",
      end: "2026-06-07T10:30:00",
      type: "Discovery Call",
      notes: "Review business structure and align goals."
    },
    {
      id: "appt_2",
      leadId: "lead_2",
      title: "Strategy Session - David Chen",
      start: "2026-06-08T14:00:00",
      end: "2026-06-08T15:00:00",
      type: "Strategy Consultation",
      notes: "Discuss custom training options."
    },
    {
      id: "appt_3",
      leadId: "lead_5",
      title: "1-on-1 Monthly Retainer - Olivia Martinez",
      start: "2026-06-09T11:00:00",
      end: "2026-06-09T12:00:00",
      type: "Monthly Coaching",
      notes: "First review of scale progress."
    }
  ],

  courses: [
    {
      id: "course_1",
      title: "High-Ticket Client Acquisition Accelerator",
      description: "Learn the exact processes and message templates to sign premium $5k+ coaching clients without ad spend.",
      banner: "linear-gradient(135deg, #6366f1, #a855f7)",
      modules: [
        {
          id: "m1",
          title: "Module 1: Positioning & Offer Creation",
          lessons: [
            { id: "l1_1", title: "1.1 Auditing Your True Market Value", duration: "12m", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", content: "In this lesson, we break down how to value your expertise and audit your credentials so that you can create an offer clients are happy to pay $5,000+ for." },
            { id: "l1_2", title: "1.2 Designing the Irresistible Flagship Offer", duration: "18m", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", content: "Structure your coaching package with milestones, deliverables, accountability, and support frameworks so it sells itself." }
          ]
        },
        {
          id: "m2",
          title: "Module 2: LinkedIn Lead Machines",
          lessons: [
            { id: "l2_1", title: "2.1 Optimizing Your Profile for Conversion", duration: "15m", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", content: "Optimize your headline, bio, and featured section to act as a 24/7 lead generating landing page." },
            { id: "l2_2", title: "2.2 The Stoic Direct Message System", duration: "22m", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", content: "How to open conversations, build trust, and transition chat threads into discovery phone calls." }
          ]
        }
      ]
    },
    {
      id: "course_2",
      title: "The Stoic Leader Blueprint",
      description: "Cultivating resilience, absolute focus, and robust productivity systems using ancient Stoic methodologies.",
      banner: "linear-gradient(135deg, #06b6d4, #3b82f6)",
      modules: [
        {
          id: "m3",
          title: "Module 1: Core Stoic Axioms",
          lessons: [
            { id: "l3_1", title: "1.1 Dichotomy of Control in Business", duration: "14m", videoUrl: "https://www.w3schools.com/html/movie.mp4", content: "Understand what lies within your power (actions, character) and what does not (markets, client decisions) to reduce daily leadership stress." },
            { id: "l3_2", title: "1.2 Amor Fati: Embracing Market Crises", duration: "11m", videoUrl: "https://www.w3schools.com/html/movie.mp4", content: "Turn obstacles into fuel. Learn methods for reframing critical mistakes into systemic growth pivots." }
          ]
        }
      ]
    }
  ],

  chats: [
    {
      id: "chat_1",
      leadId: "lead_1",
      name: "Sarah Jenkins",
      unread: 1,
      messages: [
        { id: "msg_1_1", sender: "client", content: "Hi! I submitted the coaching intake form on your landing page. When should we talk?", timestamp: "2026-06-05T08:30:00Z" },
        { id: "msg_1_2", sender: "coach", content: "Hi Sarah! Welcome! I reviewed your details. Feel free to pick a slot that fits you on my booking link: coachcrm.io/book/discovery", timestamp: "2026-06-05T08:45:00Z" },
        { id: "msg_1_3", sender: "client", content: "Perfect! I will schedule it for Monday morning.", timestamp: "2026-06-05T09:12:00Z" }
      ]
    },
    {
      id: "chat_2",
      leadId: "lead_2",
      name: "David Chen",
      unread: 0,
      messages: [
        { id: "msg_2_1", sender: "coach", content: "Hey David, it was great connecting on LinkedIn today. Let me know if you would like to chat about business agility.", timestamp: "2026-06-03T10:20:00Z" },
        { id: "msg_2_2", sender: "client", content: "Thanks for reaching out! We are currently looking for workshops for our engineering leads. How does your pricing work?", timestamp: "2026-06-03T10:55:00Z" },
        { id: "msg_2_3", sender: "coach", content: "We offer both custom bespoke training and a ready-made curriculum package. Do you have 15 minutes next week to map it out?", timestamp: "2026-06-03T11:10:00Z" }
      ]
    },
    {
      id: "chat_3",
      leadId: "lead_3",
      name: "Emma Watson",
      unread: 0,
      messages: [
        { id: "msg_3_1", sender: "client", content: "Hi, Mark told me you do outstanding work. Excited for our call on Sunday!", timestamp: "2026-06-02T09:15:00Z" },
        { id: "msg_3_2", sender: "coach", content: "Thanks Emma! Looking forward to detailing your business alignment strategy. Speak then!", timestamp: "2026-06-02T09:30:00Z" }
      ]
    }
  ],

  templates: [
    {
      id: "tpl_1",
      name: "Welcome Greeting (WhatsApp)",
      type: "whatsapp",
      subject: "",
      body: "Hi {first_name}! Thanks for interest in my coaching program. I've logged your request and would love to chat. You can book our discovery call here: coachcrm.io/book/discovery"
    },
    {
      id: "tpl_2",
      name: "Meeting Confirmation (Email)",
      type: "email",
      subject: "Confirmed: Strategy Session with Coach",
      body: "Hi {first_name},\n\nYour strategy session has been booked. I look forward to working with you to map out your scale plan.\n\nDate: {booking_date}\nTime: {booking_time}\n\nTalk soon!"
    },
    {
      id: "tpl_3",
      name: "LMS Account Setup (WhatsApp)",
      type: "whatsapp",
      subject: "",
      body: "Welcome to the Accelerator, {first_name}! Your course account is active. Log in with your email to start: coachcrm.io/lms-portal"
    }
  ],

  automations: [
    {
      id: "auto_1",
      name: "New Lead Welcome Sequence",
      trigger: "form_submission",
      actionType: "whatsapp",
      templateId: "tpl_1",
      delayDays: 0,
      active: true
    },
    {
      id: "auto_2",
      name: "Appointment Confirmation",
      trigger: "appointment_booked",
      actionType: "email",
      templateId: "tpl_2",
      delayDays: 0,
      active: true
    }
  ],

  settings: {
    profile: {
      name: "Coach Alexander",
      title: "Business & Stoic Leadership Consultant",
      email: "alexander@coachcrm.io",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop"
    },
    customization: {
      brandName: "Apex Coaching",
      primaryColor: "#6366f1",
      accentColor: "#a855f7",
      theme: "dark"
    },
    billing: {
      plan: "pro",
      status: "active",
      renewalDate: "2026-07-01"
    }
  }
};
