import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  safelist: [
    {
      pattern: /bg-+/, // For enabling dynamic bg (Ref: https://stackoverflow.com/a/75907974)
    },
    {
      pattern: /border-(wave-blue|wave-red|wave-green)/, // 用于波浪边框颜色
    },
  ],
  theme: {
    extend: {
      colors: {
        'main-100': '#FFFFDC',
        'main-300': '#FFEEB6',
        'main-400': '#FFDC66',
        'main-700': '#F8AF3E',
        'main-900': '#E89900',
        'wave-blue': '#3F78CE',
        'wave-red': '#FE314D',
        'wave-green': '#3EA887',
        'wave-gray': '#9E9E9E',
        'wave-light-blue': '#F7FAFF',
        'wave-light-red': '#FFF7F7',
        'wave-light-green': '#F7FFFB',
        'txt-base': '#666',
        'txt-base-dark': '#DDD', // TODO: Add to Tailwind dark mode config, so there's only text-base keyword left (SL-82)
        'txt-tit': '#333',
        'txt-card-tit': '#464646',
        'txt-card-base': '#666666',
        'txt-link': '#166EC0',
        'txt-placeholder': 'rgba(102,102,102,0.6)',
        'txt-attention': '#D3302F',
        'txt-attention-normal': '#FF626C',
        'txt-attention-light': '#FFBDC1',
        'txt-attention-lightest': '#FFECEC',
        'txt-attention-disable': '#A2A2A2',
        'txt-plateB': '#90BAF8',
        'bw-50': '#F6F6F6',
        'bw-100': '#ECECEC',
        'bw-200': '#D7D7D7',
        'bw-300': '#ACACAC',
        'bw-600': '#929292',
        'bw-800': '#363636',
        'bw-900': '#202020',
      },
      fontFamily: {
        roboto: ['Roboto'],
        'noto-sans-tc': ['Noto Sans TC'],
        'noto-serif-tc': ['Noto Serif TC'],
        arial: ['Arial'],
        'arial-black': ['Arial Black'],
        montserrat: ['Montserrat'],
        poppins: ['Poppins'],
      },
    },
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
