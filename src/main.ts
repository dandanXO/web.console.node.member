import './assets/base.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

/**
 * 'createPinia()' need to be injected just before app.mount() for devtool to
 * work on Chrome. (See: https://stackoverflow.com/a/77783775/5721873)
 */
app.use(createPinia())

app.mount('#app')
