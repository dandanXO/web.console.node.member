import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

import { authenticate } from '@/api'
import { type UserCredentials, type UserInfo } from '@/types'
import { localStorageKeys } from '@/utils/constants'

export const useAuthStore = defineStore('auth', () => {
  const userInfo = ref<UserInfo | null>(
    JSON.parse(localStorage.getItem(localStorageKeys.userInfo) ?? '{}'),
  )
  const authToken = ref<string | null>(localStorage.getItem(localStorageKeys.authToken) ?? '')
  const isLogin = computed<Boolean>(
    () => !!(Object.keys((userInfo.value as Object) || {}).length && authToken.value),
  )

  // The url user was at before getting forced logout.
  const returnUrl = ref('')

  const router = useRouter()
  const toast = useToast()
  const { t } = useI18n()

  const login = async ({ password, username }: UserCredentials) => {
    try {
      // FIXME: Bypass authenticate API call before API is ready
      router.push({ name: 'lobby' })
      return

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
        router.push({ name: 'lobby' })
      }
    } catch (err) {
      toast.error(t('login.loginFailedToast'))
    }
  }

  const logout = () => {
    userInfo.value = null
    authToken.value = null
    localStorage.removeItem(localStorageKeys.userInfo)
    localStorage.removeItem(localStorageKeys.authToken)
    router.push({ name: 'login' })
  }

  return { userInfo, authToken, isLogin, returnUrl, login, logout }
})
