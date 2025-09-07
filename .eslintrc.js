module.exports = {
  env: {
    node: true,
    es2021: true,
    jest: true,
    browser: true
  },
  extends: ['eslint:recommended'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  rules: {
    'no-unused-vars': 'error',
    'prefer-const': 'error'
  },
  overrides: [
    {
      // Allow console statements in examples and error logging
      files: ['examples/**/*.js'],
      rules: {
        'no-console': 'off'
      }
    },
    {
      // Allow console.error for error logging in lib files
      files: ['lib/**/*.js'],
      rules: {
        'no-console': ['warn', { allow: ['warn', 'error'] }]
      }
    }
  ]
};