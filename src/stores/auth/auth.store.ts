import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'

import router from '@/router'
import { authenticate } from '@/api'
import { type UserCredentials, type UserInfo } from '@/types'
import { localStorageKeys } from '@/utils/constants'

export const useAuthStore = defineStore('auth_store', () => {
  const userInfo = ref<UserInfo | null>(
    JSON.parse(localStorage.getItem(localStorageKeys.userInfo) ?? '{}'),
  )
  const authToken = ref<string | null>(
    JSON.parse(localStorage.getItem(localStorageKeys.authToken) ?? '{}'),
  )
  const isLogin = computed<Boolean>(() => !!(userInfo.value && authToken.value))

  // The url user was at before getting forced logout.
  const returnUrl = ref('')

  const toast = useToast()

  const login = async ({ password, username }: UserCredentials) => {
    try {
      const authenticateRes = await authenticate({
        user: {
          username,
          password,
        },
        agent: '', // TODO: Get agent at login function
      })
      const token = authenticateRes.msg?.token
      const user = authenticateRes.msg?.user
      const uid = user?.id

      if (token && uid) {
        userInfo.value = user
        authToken.value = token
        localStorage.setItem(localStorageKeys.userInfo, JSON.stringify(userInfo))
        localStorage.setItem(localStorageKeys.authToken, token)
        router.push('/')
      }
    } catch (err) {
      toast.error('登入失敗') // TODO: Text from i18n (SL-44)
    }
  }

  const logout = () => {
    userInfo.value = null
    authToken.value = null
    localStorage.removeItem(localStorageKeys.userInfo)
    localStorage.removeItem(localStorageKeys.authToken)
    router.push('/login')
  }

  return { userInfo, authToken, isLogin, returnUrl, login, logout }
})
