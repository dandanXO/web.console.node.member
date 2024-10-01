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
import { useSocketStore } from '@/stores'

export const useAuthStore = defineStore('auth', () => {
  const userInfo = ref<UserInfo | null>(
    JSON.parse(localStorage.getItem(localStorageKeys.userInfo) ?? '{}'),
  )
  const authToken = ref<string>(localStorage.getItem(localStorageKeys.authToken) ?? '')
  const isLogin = computed<Boolean>(
    () => !!(Object.keys((userInfo.value as Object) || {}).length && authToken.value),
  )
  const userControlMode = computed<ControlMode | undefined>(() => userInfo.value?.cf)
  const userControlType = computed<ControlType | undefined>(() => userInfo.value?.ct)
  const userControlGroup = computed<ControlUserGroup | undefined>(() => userInfo.value?.cg)

  // The url user was at before getting forced logout
  const returnUrl = ref('')

  const router = useRouter()
  const toast = useToast()
  const { t } = useI18n()
  const { initSocket } = useSocketStore()

  onMounted(() => {
    // 若本地已有 authToken 直接初始化 ws
    authToken.value && initSocket(authToken.value)
  })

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

        initSocket(authToken.value)
        router.push({ name: 'lobby' })
      }
    } catch (err) {
      router.push({ name: 'login' })
      toast.error(t('login.loginFailedToast'))
    }
  }
      toast.error(t('login.loginFailedToast'))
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
    userControlMode,
    userControlType,
    userControlGroup,
    returnUrl,
    login,
    logout,
  }
})
