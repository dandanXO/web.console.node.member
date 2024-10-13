<script setup lang="ts">
import { MobileTopBar, MobileSideBar } from '@/components/MobileLayout'
import LoadingBlock from '@/components/LoadingBlock'
import { useSocketStore } from '@/stores'

const socketStore = useSocketStore()
</script>

<template>
  <div class="drawer drawer-end flex w-[100vw] flex-col">
    <MobileTopBar v-show="!$route.meta.hideNavbar" />

    <div class="drawer-content">
      <!-- NOTE: 這個Drawer Id是要控制Sidebar的開啟與關閉 -->
      <input id="super-lottery-drawer" type="checkbox" class="drawer-toggle" />
      <template v-if="!$route.meta.hideNavbar && !socketStore.isConnected">
        <LoadingBlock />
      </template>
      <template v-else>
        <RouterView name="mobile" />
        <MobileSideBar />
      </template>
    </div>
  </div>
</template>
