import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

import { authenticate } from '@/api'
import { type UserCredentials, type UserInfo } from '@/types'
import { localStorageKeys } from '@/utils/constants'
import { useSocketStore } from '@/stores'

export const useAuthStore = defineStore('auth', () => {
  const userInfo = ref<UserInfo | null>(
    JSON.parse(localStorage.getItem(localStorageKeys.userInfo) ?? '{}'),
  )
  const authToken = ref<string | null>(localStorage.getItem(localStorageKeys.authToken) ?? '')
  const isLogin = computed<Boolean>(
    () => !!(Object.keys((userInfo.value as Object) || {}).length && authToken.value),
  )

  // The url user was at before getting forced logout
  const returnUrl = ref('')

  const router = useRouter()
  const toast = useToast()
  const { t } = useI18n()
  const { initSocket } = useSocketStore()

  const login = async ({ password, username }: UserCredentials) => {
    try {
      const authenticateRes = await authenticate({
        user: {
          username,
          password,
        },
        agent: '', // TODO: Get agent at login function
      })

      if (authenticateRes.err !== 0) {
        throw new Error(authenticateRes.msg.code.toString())
      }

      const token = authenticateRes.msg?.token
      const user = authenticateRes.msg?.user
      const uid = user?.id

      if (token && uid) {
        userInfo.value = user
        authToken.value = token
        localStorage.setItem(localStorageKeys.userInfo, JSON.stringify(user))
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

  // Re-init socket when token changed
  watch(
    authToken,
    (newAuthToken) => {
      newAuthToken && initSocket(newAuthToken)
    },
    {
      immediate: true,
    },
  )

  return { userInfo, authToken, isLogin, returnUrl, login, logout }
})
