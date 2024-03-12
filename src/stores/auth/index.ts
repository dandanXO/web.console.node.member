import { ref } from 'vue'
import { defineStore } from 'pinia'

import router from '@/router'
import { authenticate } from '@/api'

/**
 * NOTE:
 * Dev phase mock store, implement actual auth related functions later
 */
export const useAuthStore = defineStore('auth_store', () => {
  /**
   * FIXME:
   * User info placeholder, rename according to business logic.
   * Also need to add the interface for real data structure.
   */
  const authInfo = ref<any>(JSON.parse(localStorage.getItem('authInfo') ?? '{}'))

  // The url user was at before getting forced logout.
  const returnUrl = ref('')

  // TODO: Pass auth params
  const login = async () => {
    console.log('Try login') // FIXME: Remove comment

    try {
      const remoteAuthInfo = await authenticate()

      if (remoteAuthInfo.token && remoteAuthInfo.uid) {
        authInfo.value = {
          token: remoteAuthInfo.token,
          uid: remoteAuthInfo.uid,
        }
        localStorage.setItem('authInfo', JSON.stringify(remoteAuthInfo))
        router.push('/')
      }
    } catch (err) {
      // TODO: Add error handling & failed notification
    }
  }

  const logout = () => {
    console.log('Try logout') // FIXME: Remove comment

    authInfo.value = null
    localStorage.removeItem('authInfo')
    router.push('/login')
  }

  // TODO: On auth state change callback handling (optional)

  return { authInfo, returnUrl, login, logout }
})
