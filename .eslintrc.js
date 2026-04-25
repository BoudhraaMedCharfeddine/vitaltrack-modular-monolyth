module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: 'tsconfig.json',
    tsconfigRootDir: __dirname,
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint/eslint-plugin'],
  extends: [
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  root: true,
  env: {
    node: true,
    jest: true,
  },
  ignorePatterns: ['.eslintrc.js'],
  rules: {
    '@typescript-eslint/interface-name-prefix': 'off',
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    // Prevent cross-module imports bypassing index.ts barrel
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: ['*/modules/patient/domain/*', '*/modules/patient/infrastructure/*', '*/modules/patient/application/*'],
            message: 'Import from patient module via its index.ts barrel only.',
          },
          {
            group: ['*/modules/practitioner/domain/*', '*/modules/practitioner/infrastructure/*', '*/modules/practitioner/application/*'],
            message: 'Import from practitioner module via its index.ts barrel only.',
          },
          {
            group: ['*/modules/measurement/domain/*', '*/modules/measurement/infrastructure/*', '*/modules/measurement/application/*'],
            message: 'Import from measurement module via its index.ts barrel only.',
          },
          {
            group: ['*/modules/alert/domain/*', '*/modules/alert/infrastructure/*', '*/modules/alert/application/*'],
            message: 'Import from alert module via its index.ts barrel only.',
          },
          {
            group: ['*/modules/notification/domain/*', '*/modules/notification/infrastructure/*', '*/modules/notification/application/*'],
            message: 'Import from notification module via its index.ts barrel only.',
          },
          {
            group: ['*/modules/report/domain/*', '*/modules/report/infrastructure/*', '*/modules/report/application/*'],
            message: 'Import from report module via its index.ts barrel only.',
          },
        ],
      },
    ],
  },
};
