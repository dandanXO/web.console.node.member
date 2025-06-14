<script setup lang="ts">
import MobileTopNav from '@/components/MobileTopNav/MobileTopNav.vue'
import MobilePlayNavbar from '../MobileGame/MobilePlayNavbar.vue'
import MobileGameRulesDetail from './MobileGameRulesDetail.vue'
</script>
<template>
  <div
    class="flex h-screen flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <MobileTopNav />

    <div class="w-full flex-1 overflow-y-auto">
      <div class="py-1 text-center text-[17px] font-[600] text-[#ffec87]">
        {{ $t('gameNav.rules') }}
      </div>

      <MobilePlayNavbar />
      <MobileGameRulesDetail />
    </div>
  </div>
</template>
