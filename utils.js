/* js/utils.js */

/**
 * Generate a random unique ID with a prefix
 * @param {string} prefix 
 * @returns {string}
 */
export function generateId(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Format date to a readable local string (e.g., "Jun 6, 2026")
 * @param {string|Date} dateStr 
 * @returns {string}
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

/**
 * Format datetime to time (e.g., "10:00 AM")
 * @param {string|Date} dateStr 
 * @returns {string}
 */
export function formatTime(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

/**
 * Format currency value
 * @param {number} value 
 * @returns {string}
 */
export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

/**
 * Render templates by replacing placeholders like {first_name}
 * @param {string} templateBody 
 * @param {Object} variables 
 * @returns {string}
 */
export function interpolateTemplate(templateBody, variables = {}) {
  let result = templateBody;
  const map = {
    '{first_name}': variables.firstName || variables.name?.split(' ')[0] || 'there',
    '{full_name}': variables.name || 'friend',
    '{company}': variables.company || 'your company',
    '{booking_date}': variables.bookingDate || 'Monday',
    '{booking_time}': variables.bookingTime || '10:00 AM',
    '{booking_link}': 'coachcrm.io/book/discovery'
  };

  for (const [placeholder, val] of Object.entries(map)) {
    result = result.replaceAll(placeholder, val);
  }
  return result;
}

/**
 * Relative time formatter (e.g., "5m ago")
 * @param {string|Date} dateStr 
 * @returns {string}
 */
export function formatRelativeTime(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return 'Yesterday';
  return formatDate(date);
}
