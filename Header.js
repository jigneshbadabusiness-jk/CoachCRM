/* js/components/Header.js */
import store from '../store.js';

export default class Header {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.notifications = [
      { id: 'n1', text: 'New lead "Sarah Jenkins" submitted intake form.', time: '10m ago', unread: true },
      { id: 'n2', text: 'Strategy Session with Emma Watson starts in 30m.', time: '1h ago', unread: true },
      { id: 'n3', text: 'Marcus Aurelius viewed Lesson 1.2 video.', time: '3h ago', unread: false }
    ];
    this.showNotifications = false;

    // Listen for hashchange to update titles
    window.addEventListener('hashchange', () => this.updateTitle());
  }

  render() {
    const isLightMode = document.body.classList.contains('light-mode');
    const title = this.getPageTitle();
    const unreadCount = this.notifications.filter(n => n.unread).length;

    const html = `
      <header class="app-header">
        <div class="header-left">
          <h1 class="header-page-title" id="header-title-text">${title}</h1>
        </div>

        <div class="header-right">
          <!-- Global Search -->
          <div class="header-search-container">
            <i data-lucide="search" class="search-icon"></i>
            <input type="text" placeholder="Search leads, courses, bookings..." class="header-search-input" id="global-search-input">
          </div>

          <!-- Light/Dark Toggle -->
          <button class="header-btn" id="theme-toggle-btn" title="Toggle Theme">
            <i data-lucide="${isLightMode ? 'moon' : 'sun'}" id="theme-icon"></i>
          </button>

          <!-- Notification Bell -->
          <div class="notification-container">
            <button class="header-btn" id="notif-bell-btn" title="Notifications">
              <i data-lucide="bell"></i>
              ${unreadCount > 0 ? `<span class="notif-badge">${unreadCount}</span>` : ''}
            </button>
            <div class="notif-dropdown ${this.showNotifications ? 'show' : ''}" id="notif-dropdown-el">
              <div class="notif-header">
                <span>Notifications</span>
                ${unreadCount > 0 ? `<button class="notif-clear-btn" id="notif-clear-btn">Mark all read</button>` : ''}
              </div>
              <ul class="notif-list">
                ${this.notifications.length === 0 ? `
                  <li class="notif-empty">No notifications</li>
                ` : this.notifications.map(n => `
                  <li class="notif-item ${n.unread ? 'unread' : ''}">
                    <p class="notif-text">${n.text}</p>
                    <span class="notif-time">${n.time}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        </div>
      </header>
    `;

    this.container.innerHTML = html;
    this.addEventListeners();
    this.injectStyles();
  }

  addEventListeners() {
    // Theme Toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const body = document.body;
        body.classList.toggle('light-mode');
        const isLight = body.classList.contains('light-mode');
        
        // Save to settings store
        const settings = store.getSettings();
        settings.customization.theme = isLight ? 'light' : 'dark';
        store.updateSettings(settings);
        
        // Update Icon
        const icon = document.getElementById('theme-icon');
        if (icon) {
          icon.setAttribute('data-lucide', isLight ? 'moon' : 'sun');
          if (window.lucide) window.lucide.createIcons();
        }
      });
    }

    // Notification Dropdown Toggle
    const bellBtn = document.getElementById('notif-bell-btn');
    const dropdown = document.getElementById('notif-dropdown-el');
    if (bellBtn) {
      bellBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.showNotifications = !this.showNotifications;
        dropdown.classList.toggle('show');
      });
    }

    // Clear notifications
    const clearBtn = document.getElementById('notif-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.notifications.forEach(n => n.unread = false);
        this.render();
      });
    }

    // Global click listener to close dropdown
    document.addEventListener('click', () => {
      if (this.showNotifications) {
        this.showNotifications = false;
        const dropdown = document.getElementById('notif-dropdown-el');
        if (dropdown) dropdown.classList.remove('show');
      }
    });

    // Simple search keyup simulation
    const searchInput = document.getElementById('global-search-input');
    if (searchInput) {
      searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
          alert(`Searching for: "${searchInput.value}"... (Simulated search)`);
          searchInput.value = '';
        }
      });
    }
  }

  updateTitle() {
    const titleEl = document.getElementById('header-title-text');
    if (titleEl) {
      titleEl.textContent = this.getPageTitle();
    }
  }

  getPageTitle() {
    const hash = window.location.hash || '#/dashboard';
    if (hash.startsWith('#/dashboard')) return 'Dashboard Analytics';
    if (hash.startsWith('#/leads')) return 'Lead Management & Sales';
    if (hash.startsWith('#/leadgen')) return 'Lead Generation & Forms';
    if (hash.startsWith('#/automation')) return 'Lead Campaign Automation';
    if (hash.startsWith('#/booking')) return 'Calendar & Booking Scheduling';
    if (hash.startsWith('#/lms')) return 'LMS Portal & Course Studio';
    if (hash.startsWith('#/inbox')) return 'Shared WhatsApp Inbox';
    if (hash.startsWith('#/settings')) return 'Settings & Brand Profile';
    return 'CoachCRM';
  }

  injectStyles() {
    if (document.getElementById('header-component-styles')) return;

    const styles = `
      .app-header {
        height: var(--header-height);
        background-color: var(--background);
        border-bottom: var(--border-glass);
        padding: 0 var(--spacing-lg);
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        z-index: 5;
        transition: background-color var(--transition-normal);
      }
      
      .header-page-title {
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-primary);
      }
      
      .header-right {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
      }
      
      .header-search-container {
        position: relative;
        width: 280px;
      }
      
      .search-icon {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        width: 16px;
        height: 16px;
        color: var(--text-muted);
      }
      
      .header-search-input {
        width: 100%;
        padding: 0.55rem 12px 0.55rem 36px;
        background: rgba(255, 255, 255, 0.04);
        border: var(--border-glass);
        border-radius: var(--radius-md);
        color: var(--text-primary);
        font-size: 0.85rem;
        outline: none;
        transition: all var(--transition-fast);
      }
      
      body.light-mode .header-search-input {
        background: rgba(0, 0, 0, 0.03);
      }
      
      .header-search-input:focus {
        background: rgba(255, 255, 255, 0.08);
        border-color: var(--primary);
        box-shadow: 0 0 0 3px var(--primary-glow);
      }
      
      body.light-mode .header-search-input:focus {
        background: white;
      }
      
      .header-btn {
        width: 38px;
        height: 38px;
        border-radius: var(--radius-md);
        background: rgba(255, 255, 255, 0.04);
        border: var(--border-glass);
        color: var(--text-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        position: relative;
        transition: all var(--transition-fast);
      }
      
      body.light-mode .header-btn {
        background: rgba(0, 0, 0, 0.03);
      }
      
      .header-btn:hover {
        background: rgba(255, 255, 255, 0.08);
        color: var(--primary);
        border-color: var(--card-hover-border);
      }
      
      body.light-mode .header-btn:hover {
        background: rgba(0, 0, 0, 0.06);
      }
      
      .header-btn i {
        width: 18px;
        height: 18px;
      }
      
      /* Notifications */
      .notification-container {
        position: relative;
      }
      
      .notif-badge {
        position: absolute;
        top: 2px;
        right: 2px;
        background: var(--primary);
        color: white;
        font-size: 0.65rem;
        font-weight: 700;
        width: 15px;
        height: 15px;
        border-radius: var(--radius-full);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 8px var(--primary);
      }
      
      .notif-dropdown {
        position: absolute;
        top: 48px;
        right: 0;
        width: 320px;
        background: var(--background-secondary);
        border: var(--border-glass);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg), 0 10px 40px rgba(0,0,0,0.5);
        display: none;
        flex-direction: column;
        z-index: 1000;
      }
      
      .notif-dropdown.show {
        display: flex;
        animation: fadeIn 0.15s ease-out;
      }
      
      .notif-header {
        padding: var(--spacing-sm) var(--spacing-md);
        border-bottom: var(--border-glass);
        font-weight: 600;
        font-size: 0.85rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      
      .notif-clear-btn {
        background: none;
        border: none;
        color: var(--primary);
        font-size: 0.75rem;
        font-weight: 500;
        cursor: pointer;
      }
      
      .notif-clear-btn:hover {
        text-decoration: underline;
      }
      
      .notif-list {
        list-style: none;
        max-height: 240px;
        overflow-y: auto;
      }
      
      .notif-item {
        padding: var(--spacing-sm) var(--spacing-md);
        border-bottom: var(--border-glass);
        transition: background-color var(--transition-fast);
      }
      
      .notif-item:last-child {
        border-bottom: none;
      }
      
      .notif-item.unread {
        background: rgba(99, 102, 241, 0.04);
        border-left: 2px solid var(--primary);
      }
      
      .notif-text {
        font-size: 0.8rem;
        color: var(--text-primary);
        margin-bottom: 2px;
        line-height: 1.3;
      }
      
      .notif-time {
        font-size: 0.7rem;
        color: var(--text-muted);
      }
      
      .notif-empty {
        padding: var(--spacing-lg);
        text-align: center;
        color: var(--text-muted);
        font-size: 0.8rem;
      }
    `;

    const styleEl = document.createElement('style');
    styleEl.id = 'header-component-styles';
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
  }
}
