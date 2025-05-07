<script setup lang="ts">
import { onBeforeMount, ref } from 'vue'

import { useXingpengPlayStore } from '@/stores'
import MobileLianpengDashboard from './Lianpeng/MobileLianpengDashboard.vue'
import MobileZhupengLikeDashboard from './ZhupengLike/MobileZhupengLikeDashboard.vue'
import MobileXingpengNavbar from './MobileXingpengNavbar.vue'
import MobileXingpengSubPlayPickerModal from './MobileXingpengSubPlayPickerModal.vue'

const selfPlayStore = useXingpengPlayStore()

const subPlayPickerModalOpen = ref(false)

onBeforeMount(() => {
  selfPlayStore.currentXingpengNavId = 'LIANPENG'
})
</script>

<template>
  <MobileXingpengNavbar @open-sub-play-picker-modal="subPlayPickerModalOpen = true" />

  <MobileXingpengSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <MobileLianpengDashboard v-if="selfPlayStore.isLianpeng" />
  <MobileZhupengLikeDashboard v-else-if="selfPlayStore.isZhupengLike" />
</template>
