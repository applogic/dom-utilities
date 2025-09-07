const {
  calculateDOM,
  calculateTimeDifference,
  extractPhoneNumber,
  extractBedrooms,
  extractEmail,
  extractPrice,
  validatePhoneNumber,
  validateEmail,
  validateDate
} = require('../index');

describe('DOM Utilities', () => {
  describe('Date Calculations', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2024-03-15'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test('calculateDOM should work correctly', () => {
      const result = calculateDOM('01/15/2024');
      expect(result).toBe('59 (01/15/2024)');
    });

    test('calculateTimeDifference should work correctly', () => {
      const result = calculateTimeDifference('2024-03-01');
      expect(result.days).toBe(14);
      expect(result.formatted).toBe('14d 0h 0m');
    });
  });

  describe('Text Extraction', () => {
    test('extractPhoneNumber should extract from text', () => {
      const text = 'Call us at (555) 123-4567 for more info';
      expect(extractPhoneNumber(text)).toBe('(555) 123-4567');
    });

    test('extractBedrooms should extract from text', () => {
      const text = 'This property has 15 bedrooms';
      expect(extractBedrooms(text)).toBe(15);
    });

    test('extractEmail should extract from text', () => {
      const text = 'Contact john@example.com for details';
      const emails = extractEmail(text);
      expect(emails).toContain('john@example.com');
    });

    test('extractPrice should extract from text', () => {
      const text = 'Listed at $1,500,000 or best offer';
      const prices = extractPrice(text);
      expect(prices).toContain(1500000);
    });
  });

  describe('Validation', () => {
    test('validatePhoneNumber should validate correctly', () => {
      expect(validatePhoneNumber('(555) 123-4567')).toBe(true);
      expect(validatePhoneNumber('555-123-4567')).toBe(true);
      expect(validatePhoneNumber('123-456')).toBe(false);
    });

    test('validateEmail should validate correctly', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('invalid-email')).toBe(false);
    });

    test('validateDate should validate correctly', () => {
      expect(validateDate('2024-03-15')).toBe(true);
      expect(validateDate('invalid-date')).toBe(false);
    });
  });
});
