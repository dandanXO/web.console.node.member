<script setup lang="ts">
import { ref } from 'vue'

import { useDuoxuanPlayStore } from '@/stores'
import MobileDuoxuanFuxuanDashboard from './DuoxuanFuxuan/MobileDuoxuanFuxuanDashboard.vue'
import MobileDuoxuanDuozuDashboard from './DuoxuanDuozu/MobileDuoxuanDuozuDashboard.vue'
import MobileDuoxuanNavbar from './MobileDuoxuanNavbar.vue'
import MobileDuoxuanSubPlayPickerModal from './MobileDuoxuanSubPlayPickerModal.vue'

const selfPlayStore = useDuoxuanPlayStore()

const subPlayPickerModalOpen = ref(false)
</script>

<template>
  <MobileDuoxuanNavbar @open-sub-play-picker-modal="subPlayPickerModalOpen = true" />

  <MobileDuoxuanSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <MobileDuoxuanFuxuanDashboard v-if="selfPlayStore.isDuoxuanFuxuan" />
  <MobileDuoxuanDuozuDashboard v-else-if="selfPlayStore.isDuoxuanDuozu" />
  <div v-else class="text-white">Coming Soon</div>
</template>
