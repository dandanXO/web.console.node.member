<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores'
import type { XingpengSubPlayType } from '@/types'

const { t } = useI18n()

const gameStore = useGameStore()

const XINGPENG_PENG_LIST: { id: XingpengSubPlayType; title: string }[] = [
  { title: t('xingpengNav.lianpeng'), id: 'LIANPENG' },
  { title: t('xingpengNav.zhupeng'), id: 'ZHUPENG' },
  { title: t('xingpengNav.shuangxinglianzhupeng'), id: 'SHUANGXINGLIANZHUPENG' },
  { title: t('xingpengNav.shuanglianpeng'), id: 'SHUANGLIANPENG' },
  { title: t('xingpengNav.threeZhongTwo'), id: 'THREE_ZHONG_TWO' },
  { title: t('xingpengNav.twoZhongTe'), id: 'TWO_ZHONG_TE' },
]
</script>

<template>
  <div role="tablist" class="tabs gap-[10px]">
    <button
      role="tab"
      class="tab h-6 px-2 text-[13px] font-bold text-white"
      :class="{
        'border-b-2 border-main-400': gameStore.currentXingpengNavId === item.id,
      }"
      @click="gameStore.currentXingpengNavId = item.id"
      v-for="item in XINGPENG_PENG_LIST"
      :key="item.id"
    >
      {{ item.title }}
    </button>
  </div>
</template>
