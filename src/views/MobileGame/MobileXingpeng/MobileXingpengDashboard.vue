<script setup lang="ts">
import { computed, ref } from 'vue'

import { useGameStore } from '@/stores'
import MobileExpressPicker from '../MobileExpressPicker.vue'
import MobileLianpengDashboard from './Lianpeng/MobileLianpengDashboard.vue'
import MobileZhupengLikeDashboard from './ZhupengLike/MobileZhupengLikeDashboard.vue'
import MobileXingpengNavbar from './MobileXingpengNavbar.vue'
import MobileXingpengSubPlayPickerModal from './MobileXingpengSubPlayPickerModal.vue'

const gameStore = useGameStore()

const subPlayPickerModalOpen = ref(false)

const expressPickerOpen = ref(false)

const expressPickerShow = computed(() => {
  return gameStore.isZhupengLike ? gameStore.hasCurrentPillar : true
})
</script>

<template>
  <MobileXingpengNavbar
    :express-picker-open="expressPickerOpen"
    @open-sub-play-picker-modal="subPlayPickerModalOpen = true"
    @toggle-express-picker="expressPickerOpen = !expressPickerOpen"
  />

  <div v-show="expressPickerShow">
    <MobileExpressPicker v-model="expressPickerOpen" />
  </div>

  <MobileXingpengSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <MobileLianpengDashboard v-if="gameStore.isLianpeng" />
  <MobileZhupengLikeDashboard v-else-if="gameStore.isZhupengLike" />
</template>
