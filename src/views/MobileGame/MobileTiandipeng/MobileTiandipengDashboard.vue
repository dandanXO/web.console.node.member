<script setup lang="ts">
import { ref } from 'vue'

import { useGameStore } from '@/stores'
// import MobileLianpengDashboard from './Lianpeng/MobileLianpengDashboard.vue'
import MobileZhupengLikeDashboard from './ZhupengLike/MobileZhupengLikeDashboard.vue'
import MobileTiandipengNavbar from './MobileTiandipengNavbar.vue'
import MobileTiandipengSubPlayPickerModal from './MobileTiandipengSubPlayPickerModal.vue'

const gameStore = useGameStore()

const subPlayPickerModalOpen = ref(false)
</script>

<template>
  <MobileTiandipengNavbar @open-sub-play-picker-modal="subPlayPickerModalOpen = true" />

  <MobileTiandipengSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <!-- <MobileLianpengDashboard v-if="gameStore.isLianpeng" /> -->
  <MobileZhupengLikeDashboard v-if="gameStore.isTianZhupengLike" />
</template>
