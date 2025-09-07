# @archerjessop/dom-utilities

Comprehensive DOM manipulation and data extraction utilities for web applications. Perfect for web scraping, data extraction, and DOM-based calculations.

## Installation

```bash
npm install @archerjessop/dom-utilities
```

## Usage

```javascript
const {
  calculateDOM,
  extractPhoneNumber,
  extractBedrooms,
  validatePhoneNumber
} = require('@archerjessop/dom-utilities');

// Calculate days on market
const dom = calculateDOM('01/15/2024');
console.log(dom); // "59 (01/15/2024)"

// Extract phone number from text
const phone = extractPhoneNumber('Call us at (555) 123-4567');
console.log(phone); // "(555) 123-4567"

// Extract bedroom count
const bedrooms = extractBedrooms('This 15 bedroom property...');
console.log(bedrooms); // 15

// Validate phone number
const isValid = validatePhoneNumber('(555) 123-4567');
console.log(isValid); // true
```

## API Reference

### Date Utilities
- `calculateDOM(dateString)` - Calculate days on market from listing date
- `calculateTimeDifference(startDate, endDate)` - Calculate time difference between dates

### Extraction Utilities  
- `extractPhoneNumber(text)` - Extract phone numbers from text or DOM
- `extractBedrooms(text)` - Extract bedroom count from text
- `extractEmail(text)` - Extract email addresses from text
- `extractPrice(text)` - Extract price values from text

### Validation Utilities
- `validatePhoneNumber(phone)` - Validate phone number format
- `validateEmail(email)` - Validate email format  
- `validateDate(dateString)` - Validate date string

## Browser Support

Works in both Node.js and browser environments. In browser environments, functions can extract data directly from the DOM when no text parameter is provided.

## License

MIT
