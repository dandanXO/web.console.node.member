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
    <div
      class="card rounded-[20px] bg-gradient-to-b from-white via-gray-300 to-gray-300 p-[50px] shadow-[0_4px_16px_0_rgba(0,0,0,0.5)]"
    >
      <!-- TODO: font family -->
      <!-- TODO: Add primary color to Tailwind config #E89900 -->
      <h1
        class="my-[7px] mb-[23px] mt-[11px] text-center text-[54px] text-lg font-[700] text-[#E89900]"
      >
        Super Lottery
      </h1>

      <div class="flex min-w-[250px] justify-between">
        Account:
        <input class="text-black" v-model="account" v-bind="accountAttrs" type="text" />
      </div>
      <div class="flex min-w-[250px] justify-between">
        Password:
        <input class="text-black" v-model="password" v-bind="passwordAttrs" type="password" />
      </div>

      <button class="btn" @click="handleLogin">Login</button>

      <pre>values: {{ values }}</pre>
    </div>
  </div>
</template>
