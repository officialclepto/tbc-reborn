// Builds www/vendor/tailwind.css (run: npm run build:css). Bundled so the
// game works offline inside the Android/iOS apps.
module.exports = {
  content: ['./www/index.html'],
  theme: { extend: {} },
  plugins: [],
};
