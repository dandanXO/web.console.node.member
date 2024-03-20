# web.console.node.member

## Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/) with following extensions
  - [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (remember to disable Vetur to prevent conflict)
  - [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin)
  - [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
  - [PostCSS Language Support](https://marketplace.visualstudio.com/items?itemName=csstools.postcss)
  - [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Directories

- `/api`: api callers
- `/assets`: static resources
- `/components`: reusable vue components
- `/helpers`: contextual functions that contains business logics
- `/utils`: non-contextual functions that can be used anywhere anytime
- `/router`: app's route configs
- `/stores`: Pinia store related
- `/views`: UI views

## Development

### Styling

- [TailwindCSS](https://tailwindcss.com/) for basic styling
- [Daisyui](https://daisyui.com/) as UIKit
- Use scoped CSS/SCSS under SFC for edge case styles handling
- Global styles at `src/assets/styles/base.css`

### i18n ([vue-i18n](https://vue-i18n.intlify.dev/))

- Add language json files under `src/assets/languages/{lang}`
- Register messages map in `src/assets/languages/index.ts`, `messages` object
