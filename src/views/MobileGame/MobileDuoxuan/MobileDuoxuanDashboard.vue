<script setup lang="ts">
import { ref } from 'vue'

import { useGameStore } from '@/stores'
import MobileDuoxuanFuxuanDashboard from './BuzhongFuxuan/MobileDuoxuanFuxuanDashboard.vue'
// import MobileDuoxuanDuozuDashboard from './BuzhongDuozu/MobileDuoxuanDuozuDashboard.vue'
import MobileDuoxuanNavbar from './MobileDuoxuanNavbar.vue'
import MobileDuoxuanSubPlayPickerModal from './MobileDuoxuanSubPlayPickerModal.vue'

const gameStore = useGameStore()

const subPlayPickerModalOpen = ref(false)
</script>

<template>
  <MobileDuoxuanNavbar @open-sub-play-picker-modal="subPlayPickerModalOpen = true" />

  <MobileDuoxuanSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <MobileDuoxuanFuxuanDashboard v-if="gameStore.currentPlayId === 'DUOXUAN_FUXUAN'" />
  <!-- <MobileDuoxuanDuozuDashboard v-else-if="gameStore.isDuoxuanDuozu" /> -->
</template>
