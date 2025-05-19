<script setup lang="ts">
import DuoxuanPickerDashboard from './DuoxuanPickerDashboard.vue'
import DuoxuanFuxuanBetDashboard from './DuoxuanFuxuanBetDashboard.vue'
import DuoxuanDuozuBetDashboard from './DuoxuanDuozuBetDashboard.vue'
import { useDuoxuanPlayStore } from '@/stores'

const selfPlayStore = useDuoxuanPlayStore()
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 xl:justify-center">
    <DuoxuanPickerDashboard />

    <DuoxuanFuxuanBetDashboard v-if="selfPlayStore.isDuoxuanFuxuan" />
    <DuoxuanDuozuBetDashboard v-else-if="selfPlayStore.isDuoxuanDuozu" />
    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px] xl:hidden"></div>
  </div>
</template>
