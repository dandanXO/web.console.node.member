<script setup lang="ts">
import { computed, ref } from 'vue'

import { useGameStore } from '@/stores'
// import MobileExpressPicker from '../MobileExpressPicker.vue'
import MobileBuzhongFuxuanDashboard from './BuzhongFuxuan/MobileBuzhongFuxuanDashboard.vue'
// import MobileBuzhongDuozuDashboard from './BuzhongDuozu/MobileBuzhongDuozuDashboard.vue'
// import MobileXingpengNavbar from './MobileXingpengNavbar.vue'
// import MobileXingpengSubPlayPickerModal from './MobileXingpengSubPlayPickerModal.vue'

const gameStore = useGameStore()

const subPlayPickerModalOpen = ref(false)

const expressPickerOpen = ref(false)

const expressPickerShow = computed(() => {
  return gameStore.isBuzhongDuozu ? gameStore.hasCurrentPillar : true
})
</script>

<template>
  <!-- <MobileXingpengNavbar
    v-model:express-picker-open="expressPickerOpen"
    @open-sub-play-picker-modal="subPlayPickerModalOpen = true"
  /> -->

  <!-- <div v-show="expressPickerShow">
    <MobileExpressPicker v-model="expressPickerOpen" />
  </div> -->

  <!-- <MobileXingpengSubPlayPickerModal v-model="subPlayPickerModalOpen" /> -->

  <MobileBuzhongFuxuanDashboard v-if="gameStore.currentPlayId === 'BUZHONG_FUXUAN'" />
  <!-- <MobileBuzhongDuozuDashboard v-else-if="gameStore.isBuzhongDuozu" /> -->
</template>
