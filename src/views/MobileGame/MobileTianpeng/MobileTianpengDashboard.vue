<script setup lang="ts">
import { computed, ref } from 'vue'

import { useGameStore } from '@/stores'
import MobileExpressPicker from '../MobileExpressPicker.vue'
// import MobileLianpengDashboard from './Lianpeng/MobileLianpengDashboard.vue'
import MobileZhupengLikeDashboard from './ZhupengLike/MobileZhupengLikeDashboard.vue'
import MobileTianpengNavbar from './MobileTianpengNavbar.vue'
import MobileTianpengSubPlayPickerModal from './MobileTianpengSubPlayPickerModal.vue'

const gameStore = useGameStore()

const subPlayPickerModalOpen = ref(false)

const expressPickerOpen = ref(false)

const expressPickerShow = computed(() => {
  return gameStore.isTianZhupengLike ? gameStore.hasCurrentPillar : true
})
</script>

<template>
  <MobileTianpengNavbar
    v-model:express-picker-open="expressPickerOpen"
    @open-sub-play-picker-modal="subPlayPickerModalOpen = true"
  />

  <div v-show="expressPickerShow">
    <MobileExpressPicker v-model="expressPickerOpen" />
  </div>

  <MobileTianpengSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <!-- <MobileLianpengDashboard v-if="gameStore.isLianpeng" /> -->
  <MobileZhupengLikeDashboard v-if="gameStore.isTianZhupengLike" />
</template>
