/**
 * Main entry point for @archerjessop/dom-utilities
 */

// Date utilities
const { calculateDOM, calculateTimeDifference } = require('./lib/date/calculations');

// Extraction utilities  
const { extractPhoneNumber, extractBedrooms, extractEmail, extractPrice } = require('./lib/extraction/text-extraction');

// Validation utilities
const { validatePhoneNumber, validateEmail, validateDate } = require('./lib/validation/validators');

// Export everything
module.exports = {
  // Date utilities
  calculateDOM,
  calculateTimeDifference,

  // Extraction utilities
  extractPhoneNumber,
  extractBedrooms,
  extractEmail,
  extractPrice,

  // Validation utilities
  validatePhoneNumber,
  validateEmail,
  validateDate
};
