import { computed, ref, onMounted } from 'vue'
import { defineStore } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useStorage } from '@vueuse/core'

import { authenticate, getUserInfo } from '@/api'
import {
  ErrorCode,
  ControlMode,
  ControlType,
  ControlUserGroup,
  type UserCredentials,
  type UserInfo,
  type SocketResponseData,
  type WalletInfo,
} from '@/types'
import { localStorageKeys } from '@/utils/constants'
import { useSocketStore } from '@/stores'

export const useAuthStore = defineStore('auth', () => {
  const userInfo = useStorage<UserInfo>(localStorageKeys.userInfo, {} as UserInfo)
  const authToken = useStorage<string>(localStorageKeys.authToken, '')
  const isLogin = computed<boolean>(() => {
    return !!(userInfo.value && Object.keys(userInfo.value).length && authToken.value)
  })
  const userControlMode = computed<ControlMode | undefined>(() => userInfo.value?.cf)
  const userControlType = computed<ControlType | undefined>(() => userInfo.value?.ct)
  const userControlGroup = computed<ControlUserGroup | undefined>(() => userInfo.value?.cg)
  const isOddsMode = computed<boolean>(() => userControlMode.value === ControlMode.odds)

  // The url user was at before getting forced logout
  const returnUrl = ref('')

  const router = useRouter()
  const toast = useToast()
  const { t } = useI18n()
  const socketStore = useSocketStore()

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

      const userInfoRes = await getUserInfo()

      if (userInfoRes.err !== 0) {
        throw new Error(userInfoRes.msg.code.toString())
      }

      const user = userInfoRes.msg?.user
      const uid = user?.id

      if (token && uid) {
        userInfo.value = user

        socketStore.connect()
        router.push({ name: 'lobby' })
      } else {
        handleLoginError()
      }
    } catch (err) {
      console.error(err)
      handleLoginError()
    }
  }

  const apiModeLogin = async (token: string) => {
    try {
      if (token) {
        authToken.value = token

        const userInfoRes = await getUserInfo()

        if (userInfoRes.err !== 0) {
          throw new Error(userInfoRes.msg.code.toString())
        }

        const user = userInfoRes.msg?.user
        const uid = user?.id

        if (uid) {
          userInfo.value = user

          console.log('New login auth token init WS') // FIXME: Temp debug purpose, remove later  (SL-672)
          socketStore.connect()
          router.push({ name: 'lobby' })
        }
      } else {
        handleLoginError()
      }
    } catch (err) {
      console.error(err)
      handleLoginError()
    }
  }

  const logout = () => {
    userInfo.value = {} as UserInfo
    authToken.value = ''
    socketStore.disconnect()
    router.push({ name: 'login' })
  }

  const getUserInfoFromWs = () => {
    // WS: 01.02
    socketStore.emit({
      action: 'REQ.GET.user',
      data: {
        route: {
          user_id: 'me',
        },
      },
    })
  }

  const updateUserInfo = (user: UserInfo) => {
    userInfo.value = user
  }

  const updateUserWallets = (wallets: WalletInfo[]) => {
    if (!userInfo.value) return

    userInfo.value = {
      ...userInfo.value,
      wallets,
    }
  }

  const bindEvents = () => {
    socketStore.on('RSP.GET.user', (data: SocketResponseData<{ user: UserInfo }>) => {
      if (data.err === ErrorCode.success) {
        updateUserInfo(data.msg.user)
      }
    })

    // For PUSH event, only user's wallets info in the WS PUSH message instead of the full UserInfo
    socketStore.on('PUSH.user', (data: SocketResponseData<{ user: UserInfo }>) => {
      if (data.err === ErrorCode.success) {
        updateUserWallets(data.msg.user.wallets)
      }
    })
  }

  onMounted(() => {
    bindEvents()
  })

  return {
    userInfo,
    authToken,
    isLogin,
    userControlMode,
    userControlType,
    userControlGroup,
    isOddsMode,
    returnUrl,
    login,
    apiModeLogin,
    logout,
    getUserInfoFromWs,
  }
})
