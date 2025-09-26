// Utility functions for time tracking component

/**
 * Check if hours are locked based on time and timezone
 * @param {string} time - Time string 
 * @param {string} timezone - Timezone string
 * @param {string} format - Date format
 * @returns {boolean} - Whether hours are locked
 */
export const getLockHours = (time, timezone, format) => {
  // Implementation depends on your business logic
  // This is a placeholder - replace with actual logic
  return true; // or false based on your requirements
};

/**
 * Convert timestamp to readable format
 * @param {number|string} timestamp - Timestamp to convert
 * @returns {string} - Formatted time string
 */
export const TimestampConverter = (timestamp) => {
  // Implementation for timestamp conversion
  // This is a placeholder - replace with actual logic
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });
};

/**
 * Convert time to 24-hour format
 * @param {string} time - Time string in 12-hour format
 * @returns {string} - Time in 24-hour format
 */
export const convertTo24HourFormatback = (time) => {
  // Implementation for 24-hour format conversion
  // This is a placeholder - replace with actual logic
  if (!time) return '';
  
  const [timePart, modifier] = time.split(' ');
  let [hours, minutes] = timePart.split(':');
  
  if (hours === '12') {
    hours = '00';
  }
  
  if (modifier === 'PM' || modifier === 'pm') {
    hours = parseInt(hours, 10) + 12;
  }
  
  return `${hours}:${minutes}`;
};

/**
 * Convert date/time between timezones
 * @param {string} date - Date string
 * @param {string} timezone - Target timezone
 * @param {string} format - Date format
 * @returns {string} - Converted date string
 */
export const zoneConverter = (date, timezone, format) => {
  // Implementation for timezone conversion
  // This is a placeholder - replace with actual logic
  return date; // Return converted date
};

/**
 * Format time with leading zeros
 * @param {number} time - Time value
 * @returns {string} - Formatted time string
 */
export const formatTime = (time) => {
  return time < 10 ? `0${time}` : `${time}`;
};

/**
 * Validate that input contains no alphabetic characters
 * @param {string} value - Input value to validate
 * @returns {boolean} - Whether input is valid (no alphabets)
 */
export const validateNoAlphabets = (value) => {
  const regex = /^[0-9:.\s]*$/;
  return regex.test(value);
};

/**
 * Count total characters in text fields for UI layout
 * @param {string} projectName - Project name
 * @param {string} sprintName - Sprint name (optional)
 * @param {string} clientName - Client name (optional)
 * @returns {number} - Total character count
 */
export const currentTextCount = (projectName = '', sprintName = '', clientName = '') => {
  const projectLength = projectName ? projectName.length : 0;
  const sprintLength = sprintName ? sprintName.length : 0;
  const clientLength = clientName ? clientName.length : 0;
  
  return projectLength + sprintLength + clientLength;
};