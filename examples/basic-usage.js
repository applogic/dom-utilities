const {
  calculateDOM,
  extractPhoneNumber,
  extractBedrooms,
  extractEmail,
  extractPrice,
  validatePhoneNumber
} = require('../index');

// Example text content
const sampleText = `
Property Listing Details:
- Listed on: 01/15/2024
- 15 bedrooms, 12 bathrooms
- Price: $1,500,000
- Contact: John Smith at (555) 123-4567
- Email: john.smith@realty.com
`;

console.log('DOM Utilities Example Usage\n');

// Calculate days on market
const dom = calculateDOM('01/15/2024');
console.log('Days on Market:', dom);

// Extract phone number
const phone = extractPhoneNumber(sampleText);
console.log('Phone Number:', phone);

// Extract bedrooms
const bedrooms = extractBedrooms(sampleText);
console.log('Bedrooms:', bedrooms);

// Extract emails
const emails = extractEmail(sampleText);
console.log('Emails:', emails);

// Extract prices
const prices = extractPrice(sampleText);
console.log('Prices:', prices);

// Validate phone
const phoneValid = validatePhoneNumber(phone);
console.log('Phone Valid:', phoneValid);
