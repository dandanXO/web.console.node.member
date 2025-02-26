<script setup lang="ts">
import GameNav from '@/components/GameNav'
import ScrollArea from '@/components/ScrollArea'
import GameOrders from './GameOrders.vue'
</script>
<template>
  <div
    class="flex flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <GameNav />
    <ScrollArea class="w-full">
      <div
        class="flex w-full min-w-[1200px] flex-1 items-center justify-center px-[20px] pb-[20px]"
      >
        <GameOrders />
      </div>
    </ScrollArea>
  </div>
</template>
