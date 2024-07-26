<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { object, string } from 'yup'
import { toTypedSchema } from '@vee-validate/yup'

import { useAuthStore } from '@/stores'

const validationSchema = toTypedSchema(
  object({
    username: string().required(),
    password: string().required(),
  }),
)
const { defineField, handleSubmit } = useForm({
  validationSchema,
})
const [username, usernameAttrs] = defineField('username')
const [password, passwordAttrs] = defineField('password')

const router = useRouter()
const authStore = useAuthStore()

// Redirect to lobby if already login
onMounted(() => {
  if (authStore.isLogin) {
    router.push({ name: 'lobby' })
  }
})

// handleSubmit automatically prevent the default submission of the form
const handleLogin = handleSubmit(
  (values) => {
    authStore.login({
      username: values.username,
      password: values.password,
    })
  },
  ({ errors }) => {
    // TODO: Form errors handling
  },
)
</script>
<template>
  <div
    class="flex h-screen w-full flex-col items-center justify-center gap-3 bg-[url('/src/assets/images/login-bg.jpg')] bg-cover bg-center"
  >
    <form
      class="card rounded-[20px] bg-gradient-to-b from-white via-gray-300 to-gray-300 p-[50px] shadow-[0_4px_16px_0_rgba(0,0,0,0.5)]"
      autocomplete="on"
      @submit="handleLogin"
    >
      <h1
        class="mb-[40px] py-[7px] pb-[23px] pt-[11px] text-center text-[54px] font-[700] leading-normal text-main-900"
      >
        {{ $t('login.title') }}
      </h1>

      <input
        className="input input-bordered w-full placeholder:text-txt-placeholder text-black mb-[20px] border-none focus:outline-1 focus:outline-offset-[1px] focus:outline-wave-blue"
        type="text"
        :placeholder="$t('login.account')"
        v-model="username"
        v-bind="usernameAttrs"
        autocomplete="username"
        id="login_account"
      />

      <input
        className="input input-bordered w-full placeholder:text-txt-placeholder text-black mb-[40px] border-none focus:outline-1 focus:outline-offset-[1px] focus:outline-wave-blue"
        type="password"
        :placeholder="$t('login.password')"
        v-model="password"
        v-bind="passwordAttrs"
        autocomplete="current-password"
        id="login_password"
        required
      />

      <button
        class="btn btn-primary text-[18px] font-[700] text-white hover:border-main-700 hover:bg-main-700"
        type="submit"
      >
        {{ $t('login.loginBtn') }}
      </button>
    </form>
  </div>
</template>
