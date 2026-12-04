import js from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import globals from 'globals';

export default [
  { ignores: ['build/**', 'dist/**', 'dist2/**'] },
  {
    ...js.configs.recommended,
    files: ['**/*.{js,mjs,ts}'],
    languageOptions: { globals: globals.node },
    rules: {
      ...js.configs.recommended.rules,
      'object-curly-newline': ['error', { ImportDeclaration: 'never' }],
      'init-declarations': ['error', 'always'],
      'prefer-destructuring': ['error', {
        VariableDeclarator: { array: true, object: true },
        AssignmentExpression: { array: true, object: false }
      }, { enforceForRenamedProperties: true }],
      'no-empty-function': ['error', { allow: ['arrowFunctions'] }],
      'prefer-named-capture-group': 'error',
      'no-use-before-define': 'error',
    },
  },
  {
    files: ['**/*.ts'],
    languageOptions: { parser: tsParser },
    rules: { 'no-undef': 'off' },
  },
  {
    files: ['webpack.config.js'],
    languageOptions: { sourceType: 'commonjs' },
  },
];
