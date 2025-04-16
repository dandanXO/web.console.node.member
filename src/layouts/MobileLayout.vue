<script setup lang="ts">
import { ref } from 'vue'
import MobileDrawer from '@/components/MobileDrawer'
import LoadingBlock from '@/components/LoadingBlock'
import { useSocketStore } from '@/stores'
import MobileWsReconnectModal from '@/components/MobileWsReconnectModal'
const socketStore = useSocketStore()
const open = ref(false)
</script>

<template>
  <div class="mobile-layout drawer drawer-end flex w-[100vw] flex-col">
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
    <MobileWsReconnectModal :open="open" @update:open="open = $event" />
  </div>
</template>
