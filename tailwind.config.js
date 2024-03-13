import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  // For unused styles tree shaking
  purge: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  content: [],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        light: {
          primary: '#E89900',
        },
      },
    ],
  },
}
