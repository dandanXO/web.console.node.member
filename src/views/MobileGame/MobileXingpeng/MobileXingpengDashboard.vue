<script setup lang="ts">
import { onBeforeMount, ref } from 'vue'

import { useGameStore } from '@/stores'
import MobileLianpengDashboard from './Lianpeng/MobileLianpengDashboard.vue'
import MobileZhupengLikeDashboard from './ZhupengLike/MobileZhupengLikeDashboard.vue'
import MobileXingpengNavbar from './MobileXingpengNavbar.vue'
import MobileXingpengSubPlayPickerModal from './MobileXingpengSubPlayPickerModal.vue'

const gameStore = useGameStore()

const subPlayPickerModalOpen = ref(false)

onBeforeMount(() => {
  gameStore.currentXingpengNavId = 'LIANPENG'
})
</script>

<template>
  <MobileXingpengNavbar @open-sub-play-picker-modal="subPlayPickerModalOpen = true" />

  <MobileXingpengSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <MobileLianpengDashboard v-if="gameStore.isLianpeng" />
  <MobileZhupengLikeDashboard v-else-if="gameStore.isZhupengLike" />
</template>
