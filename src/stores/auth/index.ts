import { ref } from 'vue'
import { defineStore } from 'pinia'

import router from '@/router'

/**
 * NOTE:
 * Dev phase mock store, implement actual auth related functions later
 */
export const useAuthStore = defineStore('auth_store', () => {
  const isLogin = ref(false)
  const user = ref<any>(null) // FIXME: User info placeholder, rename according to business logic

  // The url user was at before getting forced logout.
  const returnUrl = ref('')

  const login = () => {
    console.log('Try login') // FIXME: Remove comment
    user.value = {
      name: 'Dave',
    }
    isLogin.value = true

    router.push('/')
  }

  const logout = () => {
    console.log('Try logout') // FIXME: Remove comment
    user.value = null
    isLogin.value = false

    router.push('/login')
  }

  // TODO: Init func
  // TODO: On auth state change callback handling (optional)

  return { isLogin, user, returnUrl, login, logout }
})
