<script setup lang="ts">
import { ref } from 'vue'

import { useGameStore } from '@/stores'
import MobileBuzhongFuxuanDashboard from './BuzhongFuxuan/MobileBuzhongFuxuanDashboard.vue'
// import MobileBuzhongDuozuDashboard from './BuzhongDuozu/MobileBuzhongDuozuDashboard.vue'
import MobileBuzhongNavbar from './MobileBuzhongNavbar.vue'
import MobileBuzhongSubPlayPickerModal from './MobileBuzhongSubPlayPickerModal.vue'

const gameStore = useGameStore()

const subPlayPickerModalOpen = ref(false)
</script>

<template>
  <MobileBuzhongNavbar @open-sub-play-picker-modal="subPlayPickerModalOpen = true" />

  <MobileBuzhongSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <MobileBuzhongFuxuanDashboard v-if="gameStore.currentPlayId === 'BUZHONG_FUXUAN'" />
  <!-- <MobileBuzhongDuozuDashboard v-else-if="gameStore.isBuzhongDuozu" /> -->
</template>
