export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink:           '#172F35',
        'brand-green': '#176B5B',
        'page-bg':     '#F7F9F5',
        muted:         '#516663',
        stroke:        '#D5E2DA',
        'pale-green':  '#DDEDE5',
      },
      fontFamily: {
        sans: ['Arial', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero-mobile':  ['36px', { lineHeight: '1.15', fontWeight: '800' }],
        'hero-desktop': ['58px', { lineHeight: '1.1',  fontWeight: '800' }],
      },
      borderRadius: {
        card: '14px',
      },
    },
  },
  plugins: [],
}
