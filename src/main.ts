import { createApp, h } from 'vue'
import { createPinia } from 'pinia'
import Toast, { type PluginOptions, POSITION } from 'vue-toastification'

import App from './App.vue'
import router from './router'
import toastCloseIcon from './assets/images/toast-close-icon.svg'

/**
 * Global CSS & 3rd party libraries CSS
 */
import './assets/styles/base.css'
import 'vue-toastification/dist/index.css'
import 'overlayscrollbars/overlayscrollbars.css'
import { i18n } from './utils/i18n'

const app = createApp(App)

/**
 * Router plugin
 */
app.use(router)

/**
 * Toast plugin
 */
const toastOptions: PluginOptions = {
  position: POSITION.TOP_CENTER, // global default position
  timeout: 2000, // global default timeout
  hideProgressBar: true,
  closeButton: h('img', { src: toastCloseIcon }),
  icon: false,
}
app.use(Toast, toastOptions)

/**
 * i18n plugin
 */
app.use(i18n)

/**
 * Pinia plugin
 *
 * NOTE:
 * createPinia() needs to be injected just before app.mount() for devtool to
 * work on Chrome. (See: https://stackoverflow.com/a/77783775/5721873)
 */
app.use(createPinia())

app.mount('#app')

// 在 mount 之後移除 loading
document.body.classList.remove('initial-loading')
