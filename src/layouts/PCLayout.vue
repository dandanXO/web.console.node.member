<script setup lang="ts">
import TopNav from '@/components/TopNav'
import BaseFooter from '@/components/BaseFooter'
import LoadingBlock from '@/components/LoadingBlock'
import { useSocketStore } from '@/stores'
import WsReconnectModal from '@/components/WsReconnectModal'

const socketStore = useSocketStore()
</script>

<template>
  <TopNav v-show="!$route.meta.hideNavbar" />
  <!-- NOTE: Show LoadingBlock while ws not connected yet -->
  <template v-if="!$route.meta.hideNavbar && !socketStore.isConnected">
    <LoadingBlock />
  </template>
  <template v-else>
    <RouterView name="pc" />
  </template>
  <BaseFooter v-show="!$route.meta.hideFooter" />
  <WsReconnectModal />
</template>
