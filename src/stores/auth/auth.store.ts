import { computed, ref, onMounted } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

import { authenticate, getUserInfo } from '@/api'
import {
  ControlMode,
  ControlType,
  ControlUserGroup,
  type UserCredentials,
  type UserInfo,
} from '@/types'
import { localStorageKeys } from '@/utils/constants'
import { useGameStore, useSocketStore } from '@/stores'

export const useAuthStore = defineStore('auth', () => {
  const userInfo = ref<UserInfo | null>(
    JSON.parse(localStorage.getItem(localStorageKeys.userInfo) ?? '{}'),
  )
  const authToken = ref<string>(localStorage.getItem(localStorageKeys.authToken) ?? '')
  const isLogin = computed<boolean>(() => {
    return !!(userInfo.value && Object.keys(userInfo.value).length && authToken.value)
  })
  const userControlMode = computed<ControlMode | undefined>(() => userInfo.value?.cf)
  const userControlType = computed<ControlType | undefined>(() => userInfo.value?.ct)
  const userControlGroup = computed<ControlUserGroup | undefined>(() => userInfo.value?.cg)

  // The url user was at before getting forced logout
  const returnUrl = ref('')

  const router = useRouter()
  const toast = useToast()
  const { t } = useI18n()
  const { initSocket } = useSocketStore()
  const gameStore = useGameStore()

  onMounted(() => {
    // 若本地已有 authToken 直接初始化 ws
    authToken.value && initSocket(authToken.value)
  })

  const handleLoginError = (errorMessage?: string) => {
    router.push({ name: 'login' })
    toast.error(errorMessage || t('login.loginFailedToast'))
  }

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
      authToken.value = token
      localStorage.setItem(localStorageKeys.authToken, token)

      const userInfoRes = await getUserInfo()

      if (userInfoRes.err !== 0) {
        throw new Error(userInfoRes.msg.code.toString())
      }

      const user = userInfoRes.msg?.user
      const uid = user?.id

      if (token && uid) {
        userInfo.value = user
        localStorage.setItem(localStorageKeys.userInfo, JSON.stringify(user))

        gameStore.resetPlayId()
        initSocket(authToken.value)
        router.push({ name: 'lobby' })
      } else {
        handleLoginError()
      }
    } catch (err) {
      handleLoginError()
    }
  }

  const apiModeLogin = async (token: string) => {
    try {
      if (token) {
        authToken.value = token
        localStorage.setItem(localStorageKeys.authToken, token)

        const userInfoRes = await getUserInfo()

        if (userInfoRes.err !== 0) {
          throw new Error(userInfoRes.msg.code.toString())
        }

        const user = userInfoRes.msg?.user
        const uid = user?.id

        if (uid) {
          userInfo.value = user
          localStorage.setItem(localStorageKeys.userInfo, JSON.stringify(user))

          gameStore.resetPlayId()
          initSocket(authToken.value)
          router.push({ name: 'lobby' })
        }
      } else {
        handleLoginError()
      }
    } catch (err) {
      handleLoginError()
    }
  }

  const logout = () => {
    userInfo.value = null
    authToken.value = ''
    localStorage.removeItem(localStorageKeys.userInfo)
    localStorage.removeItem(localStorageKeys.authToken)
    router.push({ name: 'login' })
  }

  return {
    userInfo,
    authToken,
    isLogin,
    /** CF1: 成本盤 | CF2: 賠率盤 */
    userControlMode,
    /** CTA: A盤 | CTB: B盤 */
    userControlType,
    /** CGM: 主盤 | CGS: 分盤 */
    userControlGroup,
    returnUrl,
    login,
    apiModeLogin,
    logout,
  }
})
