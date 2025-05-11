<script setup lang="ts">
import { ref } from 'vue'

import { useTiandipengPlayStore } from '@/stores'
// import MobileLianpengDashboard from './Lianpeng/MobileLianpengDashboard.vue'
import MobileZhupengLikeDashboard from './ZhupengLike/MobileZhupengLikeDashboard.vue'
import MobileTiandipengNavbar from './MobileTiandipengNavbar.vue'
import MobileTiandipengSubPlayPickerModal from './MobileTiandipengSubPlayPickerModal.vue'

const selfPlayStore = useTiandipengPlayStore()

const subPlayPickerModalOpen = ref(false)
</script>

<template>
  <MobileTiandipengNavbar @open-sub-play-picker-modal="subPlayPickerModalOpen = true" />

  <MobileTiandipengSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <!-- <MobileLianpengDashboard v-if="selfPlayStore.isTianLianpeng" /> -->
  <MobileZhupengLikeDashboard v-if="selfPlayStore.isTianZhupengLike" />
</template>
