<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import MobileDuoxuanPillarPicker from './MobileDuoxuanPillarPicker.vue'

const PILLAR_COUNT = 8

const { t } = useI18n()

const currentPillarIndex = defineModel<number | null>('current-pillar-index', { required: true })
const pillarPickers = Array.from({ length: PILLAR_COUNT }, (_, index) => index)

const handleClick = (index: number) => {
  currentPillarIndex.value = index
}
</script>

<template>
  <div class="flex flex-col gap-2 p-2.5">
    <MobileDuoxuanPillarPicker
      v-for="index in pillarPickers"
      :key="index"
      :index="index"
      :title="`${t('duoxuanPlay.zu', { count: index + 1 })}`"
      @click="handleClick(index)"
    />
  </div>
</template>
