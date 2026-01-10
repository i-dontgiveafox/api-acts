module.exports = {
  // For Tailwind v4 use `purge`; if you upgrade to v3+, rename to `content`.
  purge: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        discord: {
          blurple: '#5865F2',
          background: '#2f3136',
          surface: '#202225',
          surfaceLight: '#36393f',
        },
      },
      boxShadow: {
        'discord-lg': '0 10px 30px rgba(0,0,0,0.6)',
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
