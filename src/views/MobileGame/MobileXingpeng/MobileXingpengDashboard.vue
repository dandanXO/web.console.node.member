<script setup lang="ts">
import { computed, ref } from 'vue'

import { useGameStore } from '@/stores'
import MobileExpressPicker from '../MobileExpressPicker.vue'
import MobileLianpengDashboard from './Lianpeng/MobileLianpengDashboard.vue'
import MobileZhupengDashboard from './Zhupeng/MobileZhupengDashboard.vue'
import MobileShuangxingLianzhupengDashboard from './ShuangxingLianzhupeng/MobileShuangxingLianzhupengDashboard.vue'
import MobileShuanglianpengDashboard from './Shuanglianpeng/MobileShuanglianpengDashboard.vue'
import MobileXingpengNavbar from './MobileXingpengNavbar.vue'
import MobileXingpengSubPlayPickerModal from './MobileXingpengSubPlayPickerModal.vue'

const gameStore = useGameStore()

const subPlayPickerModalOpen = ref(false)

const expressPickerOpen = ref(false)

const expressPickerShow = computed(() => {
  return gameStore.isZhupeng ? gameStore.hasCurrentPillar : true
})
</script>

<template>
  <MobileXingpengNavbar
    @open-sub-play-picker-modal="subPlayPickerModalOpen = true"
    @toggle-express-picker="expressPickerOpen = !expressPickerOpen"
  />

  <div v-show="expressPickerShow">
    <MobileExpressPicker
      :model-value="expressPickerOpen"
      @update:model-value="expressPickerOpen = $event"
    />
  </div>

  <MobileXingpengSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <MobileLianpengDashboard v-if="gameStore.isLianpeng" />
  <MobileZhupengDashboard v-else-if="gameStore.isZhupeng" />
  <MobileShuangxingLianzhupengDashboard v-else-if="gameStore.isShuangxingLianzhupeng" />
  <MobileShuanglianpengDashboard v-else-if="gameStore.isShuanglianpeng" />
</template>
