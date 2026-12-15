const { defineConfig } = require('eslint/config');
const js = require('@eslint/js');
const ts = require('@typescript-eslint/eslint-plugin');

module.exports = defineConfig({
  files: ['src/**/*.ts'],
  extends: [js.configs.recommended, ts.configs['flat/recommended']],
  rules: {
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': ['error', {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
    }],
  },
});
