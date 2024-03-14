import './assets/styles/base.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Toast, { type PluginOptions, POSITION } from 'vue-toastification'
import 'vue-toastification/dist/index.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

const toastOptions: PluginOptions = {
  position: POSITION.TOP_CENTER, // global default position
  timeout: 5000, // global default timeout
  hideProgressBar: true,
  closeButton: false,
  icon: false,
}
app.use(Toast, toastOptions)

/**
 * 'createPinia()' need to be injected just before app.mount() for devtool to
 * work on Chrome. (See: https://stackoverflow.com/a/77783775/5721873)
 */
app.use(createPinia())

app.mount('#app')
