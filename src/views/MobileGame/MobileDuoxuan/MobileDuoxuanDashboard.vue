<script setup lang="ts">
import { ref } from 'vue'

import { usePlayStore } from '@/stores'
import MobileDuoxuanFuxuanDashboard from './DuoxuanFuxuan/MobileDuoxuanFuxuanDashboard.vue'
import MobileDuoxuanNavbar from './MobileDuoxuanNavbar.vue'
import MobileDuoxuanSubPlayPickerModal from './MobileDuoxuanSubPlayPickerModal.vue'

const playStore = usePlayStore()

const subPlayPickerModalOpen = ref(false)
</script>

<template>
  <MobileDuoxuanNavbar @open-sub-play-picker-modal="subPlayPickerModalOpen = true" />

  <MobileDuoxuanSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <MobileDuoxuanFuxuanDashboard v-if="playStore.currentMainPlayId === 'DUOXUANBUZHONG_FUXUAN'" />
  <div v-else class="text-white">Coming Soon</div>
</template>
