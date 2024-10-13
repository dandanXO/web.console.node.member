<script setup lang="ts">
import TopNav from '@/components/TopNav'
import BaseFooter from '@/components/BaseFooter'
import LoadingBlock from '@/components/LoadingBlock'
import { useSocketStore } from '@/stores'
import { MobileTopBar, MobileSideBar } from '@/components/MobileLayout'

const socketStore = useSocketStore()
</script>

<template>
  <div class="drawer drawer-end">
    <!-- NOTE: 這個Drawer Id是要控制Sidebar的開啟與關閉 -->
    <input id="super-lottery-drawer" type="checkbox" class="drawer-toggle" />
    <div class="drawer-content">
      <MobileTopBar v-show="!$route.meta.hideNavbar" />
      <RouterView name="mobile" />
    </div>
    <MobileSideBar />
  </div>
</template>
