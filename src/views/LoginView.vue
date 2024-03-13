<script setup lang="ts">
import { useForm } from 'vee-validate'
import { useToast } from 'vue-toastification'

import { useAuthStore } from '@/stores'

const { values, defineField } = useForm()
const [account, accountAttrs] = defineField('account')
const [password, passwordAttrs] = defineField('password')

const { login } = useAuthStore()
const toast = useToast()

const handleLogin = () => {
  toast.error('Failed to login', {
    timeout: 2000,
  })
  login() // TODO: Pass auth params
}
</script>
<template>
  <div
    class="flex h-screen w-screen flex-col items-center justify-center gap-3 bg-[url('@/assets/images/bg-img.jpg')] bg-cover bg-center"
  >
    <h1 class="text-lg">Login Page</h1>

    <div class="flex min-w-[250px] justify-between">
      Account:
      <input class="text-black" v-model="account" v-bind="accountAttrs" type="text" />
    </div>
    <div class="flex min-w-[250px] justify-between">
      Password:
      <input class="text-black" v-model="password" v-bind="passwordAttrs" type="password" />
    </div>

    <button @click="handleLogin">Login</button>

    <pre>values: {{ values }}</pre>
  </div>
</template>
