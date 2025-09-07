module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/lib', '<rootDir>/__tests__'],
  testMatch: ['**/__tests__/**/*.test.js'],
  collectCoverageFrom: [
    'lib/**/*.js',
    'index.js'
  ],
  coverageReporters: ['text', 'lcov', 'html']
};
