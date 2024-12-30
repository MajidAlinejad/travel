/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    'postcss-mixins': {},
    'postcss-simple-vars': {},
    'postcss-calc': {},
    'postcss-import': {},
    'tailwindcss/nesting': {},
    autoprefixer: {},
  },
};

export default config;
