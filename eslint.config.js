// @ts-check
const eslint = require('@eslint/js');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');
const customPlugin = require('./eslint-plugin-custom/index');
const importPlugin = require('eslint-plugin-import/lib/index');

module.exports = tseslint.config(
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.stylistic,
      ...angular.configs.tsRecommended,
      {
        languageOptions: {
          parserOptions: {
            projectService: true,
          },
        },
      },
      eslintPluginPrettierRecommended,
    ],
    plugins: {
      '@custom': customPlugin,
      '@import-plugin': importPlugin,
    },
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'mdcr',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'mdcr',
          style: 'kebab-case',
        },
      ],
      '@angular-eslint/sort-lifecycle-methods': 'error',
      '@angular-eslint/no-async-lifecycle-method': 'error',
      '@angular-eslint/no-conflicting-lifecycle': 'error',
      '@angular-eslint/no-output-on-prefix': 'off',
      '@angular-eslint/no-uncalled-signals': 'error',
      '@angular-eslint/pipe-prefix': ['error', { prefixes: ['mdcr'] }],
      '@angular-eslint/prefer-output-readonly': 'error',
      '@angular-eslint/prefer-signals': 'error',
      '@angular-eslint/use-component-selector': 'error',
      '@angular-eslint/use-lifecycle-interface': 'error',

      '@typescript-eslint/explicit-function-return-type': [
        2,
        {
          allowConciseArrowFunctionExpressionsStartingWithVoid: false,
          allowDirectConstAssertionInArrowFunctions: false,
          allowedNames: [],
          allowExpressions: false,
          allowFunctionsWithoutTypeParameters: true,
          allowHigherOrderFunctions: false,
          allowIIFEs: false,
          allowTypedFunctionExpressions: true,
        },
      ],
      '@typescript-eslint/explicit-module-boundary-types': [
        'error',
        {
          allowArgumentsExplicitlyTypedAsAny: true,
          allowDirectConstAssertionInArrowFunctions: false,
          allowedNames: [],
          allowHigherOrderFunctions: false,
          allowOverloadFunctions: false,
          allowTypedFunctionExpressions: true,
        },
      ],
      '@typescript-eslint/explicit-member-accessibility': [
        'error',
        {
          accessibility: 'explicit',
          overrides: {
            constructors: 'no-public',
          },
        },
      ],
      '@typescript-eslint/naming-convention': [
        'warn',
        {
          selector: 'default',
          format: ['camelCase', 'snake_case'],
          leadingUnderscore: 'allow',
          trailingUnderscore: 'forbid',
        },
        {
          selector: 'variable',
          format: ['camelCase', 'UPPER_CASE', 'snake_case'],
          leadingUnderscore: 'allow',
          trailingUnderscore: 'forbid',
        },
        { selector: ['typeLike', 'enumMember'], format: ['PascalCase', 'UPPER_CASE'] },
        { selector: 'property', format: ['camelCase', 'UPPER_CASE', 'snake_case', 'PascalCase'] },
      ],
      '@typescript-eslint/array-type': ['off', { default: 'array-simple' }],
      '@typescript-eslint/consistent-type-assertions': 'off',
      '@typescript-eslint/consistent-type-definitions': 'off',
      '@typescript-eslint/dot-notation': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-mixed-enums': 'error',
      '@typescript-eslint/prefer-readonly': 'error',
      '@typescript-eslint/typedef': ['error', { parameter: true, propertyDeclaration: true }],
      '@typescript-eslint/unified-signatures': 'error',

      '@custom/class-member-spacing': 'error',
      '@custom/class-member-ordering': 'error',
      '@custom/require-return-type-for-private-methods': 'error',

      '@import-plugin/order': [
        'error',
        {
          'newlines-between': 'always',
          groups: ['internal', 'unknown', 'external', 'builtin', ['parent', 'sibling', 'index']],
          pathGroups: [
            { pattern: '@angular/**', group: 'internal' },
            { pattern: '(rxjs | rxjs/**)', group: 'unknown' },
            { pattern: '@pages/**', group: 'builtin' },
            { pattern: '@shared/**', group: 'builtin' },
            { pattern: '@core/**', group: 'builtin' },
          ],
          pathGroupsExcludedImportTypes: ['type', 'object'],
        },
      ],

      curly: ['error', 'multi-line'],
      eqeqeq: ['error', 'smart'],
      'guard-for-in': 'error',
      'no-console': ['error', { allow: ['warn', 'error', 'trace'] }],
      'prefer-object-spread': 'error',
      'prefer-template': 'error',
    },
  },
  {
    files: ['**/*.html'],
    extends: [
      ...angular.configs.templateRecommended,
      ...angular.configs.templateAccessibility,
      eslintPluginPrettierRecommended,
    ],
    rules: {
      '@angular-eslint/template/eqeqeq': 'off',
      '@angular-eslint/template/no-duplicate-attributes': 'error',
      '@angular-eslint/template/prefer-self-closing-tags': 'error',
    },
  },
  {
    files: ['**/*.spec.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.stylistic,
      ...angular.configs.tsRecommended,
      eslintPluginPrettierRecommended,
    ],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/explicit-member-accessibility': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
    },
  },
);
