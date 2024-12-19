<script setup lang="ts">
import { ref } from 'vue'

import { useGameStore } from '@/stores'
import MobileExpressPicker from '../MobileExpressPicker.vue'
import MobileLianpengDashboard from './Lianpeng/MobileLianpengDashboard.vue'
import MobileZhupengDashboard from './Zhupeng/MobileZhupengDashboard.vue'
import MobileXingpengNavbar from './MobileXingpengNavbar.vue'
import MobileXingpengSubPlayPickerModal from './MobileXingpengSubPlayPickerModal.vue'

const gameStore = useGameStore()

const subPlayPickerModalOpen = ref(false)

const expressPickerOpen = ref(false)
</script>

<template>
  <MobileXingpengNavbar
    @open-sub-play-picker-modal="subPlayPickerModalOpen = true"
    @toggle-express-picker="expressPickerOpen = !expressPickerOpen"
  />

  <MobileExpressPicker v-model="expressPickerOpen" />

  <MobileXingpengSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <MobileLianpengDashboard v-if="gameStore.isLianpeng" />
  <MobileZhupengDashboard v-else-if="gameStore.isZhupeng" />
</template>
