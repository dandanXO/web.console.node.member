# web.console.node.member

Dev site: https://lottery-member.wincore.io

- USERNAME: (Ask Sean or Dave for latest username for each user group)
- PASSWORD: P@ssw0rd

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

Get the latest `.env` from Dave, reference the format of `.env.example`

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
npm run preview

# or
npm run build:develop # 開發站：研發團隊開發測試環境
npm run build:testing # 驗收站：公司功能驗收測試環境
npm run build:staging # 測試站：複製正式環境資料環境
npm run build:release # 正式站
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Directories

- `/api`: api callers
- `/assets`: static resources
- `/components`: reusable vue components
- `/composables`: composable functions
- `/helpers`: contextual functions that contains business logics
- `/layouts`: layout components (e.g., PCLayout, MobileLayout)
- `/utils`: non-contextual functions that can be used anywhere anytime
- `/router`: app's route configs, divided into `pc` and `mobile` named routes
- `/stores`: Pinia store related
- `/views`: UI views

## Development

### Login Flow

登入流程分為兩種:

1. 一般登入 (於 Login Page 透過 Username / Password 進行登入)
2. API 登入 (直接透過 URL 參數傳遞 token, 跳過 Login Page)

Ref: [會員端登陸流程 Wiki](https://gitlab.wincore.io/super-lottery/web.console.node.member/-/wikis/%E6%9C%83%E5%93%A1%E7%AB%AF%E7%99%BB%E5%85%A5%E6%B5%81%E7%A8%8B)

### Assets Path

Always use `@` alias for assets path, e.g. `@/assets/images/modal-close-icon.svg`, so that the path is recognized by Vite.

In CSS styles, use `@` alias in url() function, e.g. `url('@/assets/images/modal-close-icon.svg')`.

### Vue-router Navigation Guard

由於前後端資料流預設以 WebSocket 進行交互, 當頁面需要 authentication 時 (`meta.requiresAuth = true`),
默認等待 socket 回傳 `CONNECTED` event 後才進行跳轉，透過此方式進入每個 View Component 時可確保 WebSocket 已是連線狀態，可以直接進行 socket store `emit` function 不需要額外判斷已連線與否。

具體實作於 `src/router/index.ts` 中的 `beforeEach` method, 當 WebSocket 尚未連線,
呼叫 `waitForWsConnection()` function 非同步進行 `next()` 呼叫;
同時, 於 `src/App.vue` conditional render `<LoadingBlock />` 當作等候連線階段的展示元件。

### Styling

- [TailwindCSS](https://tailwindcss.com/) for basic styling
- [Daisyui](https://daisyui.com/) as UIKit
- Use scoped CSS/SCSS under SFC for edge case styles handling
- Global styles at `src/assets/styles/base.css`

### i18n ([vue-i18n](https://vue-i18n.intlify.dev/))

- Add language json files under `src/assets/languages/{lang}`
- Register messages map in `src/assets/languages/index.ts`, `messages` object

### ScrollArea

當你希望將容器設置為可捲動時，優先使用 `<ScrollArea />` 元件。這個元件會自動隱藏捲軸，當容器被捲動時才會顯示，並且可以進行客製化樣式。

以下是一個範例：

```vue
import ScrollArea from '@/components/ScrollArea'

<ScrollArea>希望可以 scroll 的區塊，不用加上 `overflow-auto`</ScrollArea>
```
