<script setup lang="ts">
import MobileTopNav from '@/components/MobileTopNav'
import MobileDrawer from '@/components/MobileDrawer'
import LoadingBlock from '@/components/LoadingBlock'
import { useSocketStore } from '@/stores'

const socketStore = useSocketStore()
</script>

<template>
  <div class="drawer drawer-end flex w-[100vw] flex-col">
    <MobileTopNav v-show="!$route.meta.hideNavbar" />

    <div class="drawer-content">
      <!-- NOTE: 這個Drawer Id是要控制Sidebar的開啟與關閉 -->
      <input id="super-lottery-drawer" type="checkbox" class="drawer-toggle" />
      <template v-if="!$route.meta.hideNavbar && !socketStore.isConnected">
        <LoadingBlock />
      </template>
      <template v-else>
        <RouterView name="mobile" />
        <MobileDrawer />
      </template>
    </div>
  </div>
</template>
