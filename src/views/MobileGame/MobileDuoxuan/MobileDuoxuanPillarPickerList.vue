<script setup lang="ts">
import { useToast } from 'vue-toastification'
import { useI18n } from 'vue-i18n'

import { useDuoxuanPlayStore } from '@/stores'
import MobileDuoxuanPillarPicker from './MobileDuoxuanPillarPicker.vue'
import { DUOXUAN_DUOZU_NUMS } from '@/utils/constants'

const PILLAR_COUNT = 8

const { t } = useI18n()
const toast = useToast()

const selfPlayStore = useDuoxuanPlayStore()

const pillarPickers = Array.from({ length: PILLAR_COUNT }, (_, index) => index)

const handleClick = (pillarIndex: number) => {
  const currentDuozuNumberSet = selfPlayStore.getCurrentDuozuNumberSet()
  const duozuSetNum = DUOXUAN_DUOZU_NUMS[selfPlayStore.currentDuoxuanId]

  if (
    currentDuozuNumberSet?.length !== duozuSetNum &&
    pillarIndex > selfPlayStore.currentDuozuNumberSetIndex
  ) {
    toast.error(
      t('duoxuanPlay.notEnoughNumberSelected', {
        index: selfPlayStore.currentDuozuNumberSetIndex + 1,
      }),
    )
    return
  }

  selfPlayStore.currentDuozuNumberSetIndex = pillarIndex
  emit('pillar-picked')
}

const emit = defineEmits<{
  (e: 'pillar-picked'): void
}>()
</script>

<template>
  <div class="flex flex-col gap-2 p-2.5">
    <MobileDuoxuanPillarPicker
      v-for="index in pillarPickers"
      :key="index"
      :index="index"
      :title="`${t('duoxuanPlay.zu', { count: index + 1 })}`"
      @click="handleClick(index)"
      clearable
    />
  </div>
</template>
