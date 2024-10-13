<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import dayjs from 'dayjs'

import { useAuthStore } from '@/stores'

const authStore = useAuthStore()
const currentTime = ref('')

const updateTime = () => {
  currentTime.value = dayjs().format('YYYY-MM-DD HH:mm:ss')
}

let timer: number

const handleLogout = () => {
  authStore.logout()
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <div class="drawer-side z-20">
    <label for="super-lottery-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
    <div class="menu min-h-full w-[70%] min-w-[250px] bg-[#494949] p-0 text-base-content">
      <div class="flex items-center justify-center py-[10px] text-[#D2D2D2]">
        <img src="@/assets/images/mobile-layout/clock.svg" class="mr-2 h-4 w-4" />
        <span class="text-[14px] text-[#D2D2D2]">{{ currentTime }}</span>
      </div>

      <div class="mb-4 flex flex-col items-center bg-bw-800 px-[15px] py-[10px]">
        <div class="avatar placeholder">
          <div class="bg-neutral-focus w-24 rounded-full text-neutral-content">
            <img src="@/assets/images/mobile-layout/avatar.svg" class="h-[60px] w-[60px]" />
          </div>
        </div>
        <div class="mt-2 text-xl font-bold text-main-400">testzzp01</div>
        <div class="text-sm text-[#D2D2D2]">[測試站台直屬會員01]</div>
        <div class="mt-2 flex w-full text-sm">
          <span class="text-[#D2D2D2]">遊戲額度</span>

          <div class="ml-auto">
            <span class="text-main-400">678344</span>
            <span class="mx-2 text-[#83B4FF]">/</span>
            <span class="mr-auto text-[#83B4FF]">1000000</span>
          </div>
        </div>
      </div>

      <ul class="menu-list space-y-2 text-[1rem] text-white">
        <li>開球結果</li>
        <li>報表</li>
        <li>總帳</li>
        <li>玩法規則</li>
        <li>平台公告</li>
        <li>個人資料</li>
        <li>
          <img src="@/assets/images/mobile-layout/switch-lang.svg" class="h-5 w-5" />
          語系切換
        </li>
        <li>
          <img src="@/assets/images/mobile-layout/switch-mobile.svg" class="h-5 w-5" />
          切換手機版
        </li>
        <li @click="handleLogout">
          <img src="@/assets/images/mobile-layout/mobile-logout.svg" class="h-5 w-5" />
          登出
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.menu-list {
  li {
    border-bottom: 1px solid #383838;
    padding: 8px 20px;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    font-weight: 600;
    margin-top: 0px !important;
    img {
      padding: 0;
      margin-right: 8px;
    }
  }
}
</style>
