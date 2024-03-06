import { ref } from 'vue'
import { defineStore } from 'pinia'

/**
 * NOTE:
 * Dev phase mock store, implement actual auth related functions later
 */
export const useAuthStore = defineStore('auth_store', () => {
  const isLogin = ref(false)

  const login = () => {
    console.log('Try login') // FIXME: Remove comment
    isLogin.value = true
  }

  const logout = () => {
    console.log('Try logout') // FIXME: Remove comment
    isLogin.value = false
  }

  return { isLogin, login, logout }
})
