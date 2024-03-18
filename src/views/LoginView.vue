<script setup lang="ts">
import { useForm } from 'vee-validate'
import { useToast } from 'vue-toastification'

import { useAuthStore } from '@/stores'

const { values, defineField } = useForm()
const [username, usernameAttrs] = defineField('username')
const [password, passwordAttrs] = defineField('password')

const { login } = useAuthStore()
const toast = useToast()

const handleLogin = () => {
  // TODO: Add form validation here, if failed show following toast
  // TODO: Text from i18n (SL-44)
  toast.error('登入失敗')

  login({
    username: values.username,
    password: values.password,
  })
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
      <h1
        class="text-main-900 mb-[40px] py-[7px] pb-[23px] pt-[11px] text-center text-[54px] font-[700] leading-normal"
      >
        <!-- TODO: Text from i18n (SL-44) -->
        Super Lottery
      </h1>

      <!-- TODO: placeholder from i18n (SL-44) -->
      <input
        className="input input-bordered w-full placeholder:text-txt-placeholder text-black mb-[20px] border-none focus:outline-1 focus:outline-offset-[1px] focus:outline-wave-blue"
        type="text"
        placeholder="帳號"
        v-model="username"
        v-bind="usernameAttrs"
      />

      <!-- TODO: placeholder from i18n (SL-44) -->
      <input
        className="input input-bordered w-full placeholder:text-txt-placeholder text-black mb-[40px] border-none focus:outline-1 focus:outline-offset-[1px] focus:outline-wave-blue"
        type="password"
        placeholder="密碼"
        v-model="password"
        v-bind="passwordAttrs"
      />

      <button
        class="hover:bg-main-700 hover:border-main-700 btn btn-primary text-[18px] font-[700] text-white"
        @click="handleLogin"
      >
        <!-- TODO: Text from i18n (SL-44) -->
        Login
      </button>
    </div>
  </div>
</template>
