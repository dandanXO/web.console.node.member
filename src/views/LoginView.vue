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
    <!-- TODO: font family Montserrat -->
    <div
      class="card rounded-[20px] bg-gradient-to-b from-white via-gray-300 to-gray-300 p-[50px] shadow-[0_4px_16px_0_rgba(0,0,0,0.5)]"
    >
      <!-- TODO: Add primary color to Tailwind config #E89900 -->
      <h1
        class="mb-[40px] py-[7px] pb-[23px] pt-[11px] text-center text-[54px] text-lg font-[700] text-[#E89900]"
      >
        <!-- TODO: Text from i18n -->
        Super Lottery
      </h1>

      <div class="flex min-w-[250px] justify-between">
        Account:
        <input class="text-black" v-model="account" v-bind="accountAttrs" type="text" />
      </div>
      <div class="mb-[40px] flex min-w-[250px] justify-between">
        Password:
        <input class="text-black" v-model="password" v-bind="passwordAttrs" type="password" />
      </div>

      <!-- TODO: Add #E89900 as daisyui primary bg color -->
      <!-- TODO: Add #FFF as daisyui primary text color -->
      <button class="btn btn-primary text-[18px] font-[700] text-white" @click="handleLogin">
        <!-- TODO: Text from i18n -->
        Login
      </button>
    </div>
  </div>
</template>
