<script setup lang="ts">
import { ref } from 'vue'

import { useGameStore } from '@/stores'
import MobileLianpengDashboard from './Lianpeng/MobileLianpengDashboard.vue'
import MobileZhupengDashboard from './Zhupeng/MobileZhupengDashboard.vue'
import MobileXingpengNavbar from './MobileXingpengNavbar.vue'
import MobileXingpengSubPlayPickerModal from './MobileXingpengSubPlayPickerModal.vue'

const gameStore = useGameStore()

const subPlayPickerModalOpen = ref(false)

const expressPickerPanelOpen = ref(false)
</script>

<template>
  <MobileXingpengNavbar
    @open-sub-play-picker-modal="subPlayPickerModalOpen = true"
    @open-express-picker-panel="expressPickerPanelOpen = true"
  />

  <MobileXingpengSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <MobileLianpengDashboard v-if="gameStore.isLianpeng" />
  <MobileZhupengDashboard v-else-if="gameStore.isZhupeng" />
</template>
