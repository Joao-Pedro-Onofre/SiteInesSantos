/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js}'],
  corePlugins: { preflight: false }, // keep Bootstrap base styles
  theme: {
    extend: {
      keyframes: {
        'halo-spin': { to: { transform: 'translate(-50%,-50%) rotate(360deg)' } }
      },
      animation: { 'halo-spin': 'halo-spin 6s linear infinite' }
    }
  },
  plugins: []
}
