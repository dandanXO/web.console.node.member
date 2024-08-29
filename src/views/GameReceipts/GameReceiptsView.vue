<script setup lang="ts">
import GameNav from '@/components/GameNav'
import ReceiptList from './ReceiptList.vue'

// TODO: import receipts store, and trigger init progress onMounted
</script>
<template>
  <div
    class="flex flex-1 flex-col items-center bg-[url('/src/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <GameNav />
    <ReceiptList />

    <!-- TODO: Pagination -->
  </div>
</template>
