<script setup lang="ts">
import { useAuthStore } from '@/stores'

const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
}
</script>

<template>
  <div
    class="flex w-screen justify-end gap-4 bg-blue-600 bg-main-900 px-6 py-1 text-[14px] text-white"
  >
    <!-- TODO: Fetch marquee content from API -->
    <div class="mr-auto">最新公告跑馬燈</div>

    <!-- TODO: Fetch host UTC and transfer from local Date -->
    <div>站台時間</div>

    <!-- TODO: Need locale API, use user-settings store for local storage base info -->
    <div>多國語系 Button</div>

    <!-- TODO: Mobile mode -->
    <div>Mobile Switch Button</div>

    <!-- TODO: Button CSS -->
    <button @click="handleLogout">
      {{ $t('navbar.logout') }}
    </button>
  </div>
</template>
