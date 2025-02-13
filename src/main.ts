import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Toast, { type PluginOptions, POSITION } from 'vue-toastification'
import { createI18n } from 'vue-i18n'

import App from './App.vue'
import router from './router'
import { messages, locales } from '@/assets/languages'

/**
 * Global CSS & 3rd party libraries CSS
 */
import './assets/styles/base.css'
import 'vue-toastification/dist/index.css'
import 'overlayscrollbars/overlayscrollbars.css'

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
  closeButton: false,
  icon: false,
}
app.use(Toast, toastOptions)

/**
 * i18n plugin
 */
app.use(
  createI18n({
    legacy: false, // Set to false to enable composition api
    locale: locales['zh-TW'],
    fallbackLocale: locales['zh-TW'],
    globalInjection: true,
    messages: messages,
  }),
)

/**
 * Pinia plugin
 *
 * NOTE:
 * createPinia() needs to be injected just before app.mount() for devtool to
 * work on Chrome. (See: https://stackoverflow.com/a/77783775/5721873)
 */
app.use(createPinia())

app.mount('#app')
