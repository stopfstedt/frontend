export default {
  printWidth: 100,
  plugins: [
    'prettier-plugin-ember-template-tag',
    'prettier-plugin-yaml',
  ],
  overrides: [
    {
      files: '*.{js,gjs,ts,gts,mjs,mts,cjs,cts}',
      options: {
        singleQuote: true,
        templateSingleQuote: false,
      },
    },
  ],
};
