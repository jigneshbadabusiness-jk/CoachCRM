/* js/app.js */
import store from './store.js';
import Sidebar from './components/Sidebar.js';
import Header from './components/Header.js';

// Pages
import DashboardPage from './pages/DashboardPage.js';
import LeadsPage from './pages/LeadsPage.js';
import LeadGenPage from './pages/LeadGenPage.js';
import AutomationPage from './pages/AutomationPage.js';
import BookingPage from './pages/BookingPage.js';
import LmsPage from './pages/LmsPage.js';
import InboxPage from './pages/InboxPage.js';
import SettingsPage from './pages/SettingsPage.js';

class App {
  constructor() {
    this.sidebar = null;
    this.header = null;
    this.activePage = null;
    this.routes = {
      '#/dashboard': DashboardPage,
      '#/leads': LeadsPage,
      '#/leadgen': LeadGenPage,
      '#/automation': AutomationPage,
      '#/booking': BookingPage,
      '#/lms': LmsPage,
      '#/inbox': InboxPage,
      '#/settings': SettingsPage
    };
  }

  init() {
    // Apply personalization colors on startup
    this.applyBrandCustomization();

    // Instantiate layout templates
    this.sidebar = new Sidebar('sidebar-container');
    this.sidebar.render();

    this.header = new Header('header-container');
    this.header.render();

    // Listen to route changes
    window.addEventListener('hashchange', () => this.route());
    window.addEventListener('load', () => {
      // Set default route if empty
      if (!window.location.hash) {
        window.location.hash = '#/dashboard';
      } else {
        this.route();
      }
    });

    // Listen for landing page capture message requests
    window.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'COACH_CRM_FORM_CAPTURE') {
        const payload = event.data.payload;
        
        // Add lead to store
        const newLead = store.addLead(payload);
        
        // Push notification alert into header instances
        if (this.header) {
          this.header.notifications.unshift({
            id: `notif_${Date.now()}`,
            text: `Landing Page lead captured: "${newLead.name}"`,
            time: 'Just now',
            unread: true
          });
          this.header.render();
        }
        
        // Alert user of incoming client submission
        alert(`🔔 CRM Alert: New lead registration received from ${newLead.name}! Check your pipeline.`);
      }
    });
  }

  applyBrandCustomization() {
    const settings = store.getSettings();
    const primaryColor = settings.customization.primaryColor || '#6366f1';
    
    // Apply brand accent color to stylesheet variable
    document.documentElement.style.setProperty('--primary', primaryColor);
    document.documentElement.style.setProperty('--primary-glow', `${primaryColor}14`);
    
    // Theme toggle matching state
    if (settings.customization.theme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }

  route() {
    const rawHash = window.location.hash || '#/dashboard';
    
    // Strip query parameters for routing lookup
    const routeHash = rawHash.split('?')[0];
    const PageClass = this.routes[routeHash] || DashboardPage;

    // Call unmount on active page to clear timers/listeners
    if (this.activePage && typeof this.activePage.onUnmount === 'function') {
      this.activePage.onUnmount();
    }

    // Instantiate and render new page
    this.activePage = new PageClass();
    const displayContainer = document.getElementById('main-content-display');
    if (displayContainer) {
      displayContainer.innerHTML = this.activePage.render();
      
      // Call mount lifecycle hook
      if (typeof this.activePage.onMount === 'function') {
        this.activePage.onMount();
      }
    }

    // Resolve icons via Lucide CDN library
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
}

// Bootstrap application
const app = new App();
app.init();
export default app;
