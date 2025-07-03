<script setup lang="ts">
import MobileDrawer from '@/components/MobileDrawer'
import LoadingBlock from '@/components/LoadingBlock'
import { useSocketStore } from '@/stores'
import MobileWsReconnectModal from '@/components/MobileWsReconnectModal'

const socketStore = useSocketStore()
</script>

<template>
  <div class="mobile-layout drawer drawer-end flex w-[100vw] flex-col">
    <!-- NOTE: 這個Drawer Id是要控制Sidebar的開啟與關閉 -->
    <input id="super-lottery-drawer" type="checkbox" class="drawer-toggle" />

    <div class="drawer-content">
      <template v-if="!$route.meta.hideNavbar && !socketStore.isConnected">
        <LoadingBlock />
      </template>
      <template v-else>
        <RouterView name="mobile" />
      </template>
    </div>

    <MobileDrawer />
    <MobileWsReconnectModal />
  </div>
</template>
