<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

import QiusePickerDashboard from './QiusePickerDashboard.vue'
import QiuseCategoryBoard from './QiuseCategoryBoard.vue'
import { QiusePickType } from '@/types'

const { t } = useI18n()

const tabIndex = ref(0)

const tabs: {
  id: number
  title: string
  value: number
  pickType: QiusePickType
}[] = [
  { id: 1, title: t('qiuse.tema'), value: 0, pickType: QiusePickType.special },
  ...Array.from({ length: 6 }, (_, i) => ({
    id: i + 2,
    title: t('qiuse.nthBall', { number: i + 1 }),
    value: i + 1,
    pickType: QiusePickType.general,
  })),
]

const currentBallTab = computed(() => tabs[tabIndex.value])
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
    <!-- 選號模組 -->
    <QiusePickerDashboard :tabs="tabs" v-model:tabIndex="tabIndex" />

    <!-- 下注模組 -->
    <QiuseCategoryBoard :current-ball-tab="currentBallTab" />

    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px]"></div>
  </div>
</template>
