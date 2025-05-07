<script setup lang="ts">
import { useXingpengPlayStore } from '@/stores'
import type { XingpengSubPlayType } from '@/types'
import { MobileModal } from '@/components/MobileModal'

const selfPlayStore = useXingpengPlayStore()

const open = defineModel<boolean>()

const XINGPENG_SUB_PLAYS: XingpengSubPlayType[] = [
  'LIANPENG',
  'ZHUPENG',
  'SHUANGXINGLIANZHUPENG',
  'SHUANGLIANPENG',
  'THREE_ZHONG_TWO',
  'TWO_ZHONG_TE',
]

const handleClickSubPlay = (subPlay: XingpengSubPlayType) => {
  selfPlayStore.currentXingpengNavId = subPlay
  open.value = false
}
</script>

<template>
  <MobileModal v-model="open">
    <template #title>{{ $t('play.XINGPENG') }}</template>

    <div class="mt-[-36px] grid grid-cols-2 gap-[10px] bg-white p-4">
      <div
        v-for="(subPlay, index) in XINGPENG_SUB_PLAYS"
        :key="index"
        class="text-card-title flex cursor-pointer items-center justify-center rounded-[8px] border border-bw-200 bg-[#EDEDED] p-[10px]"
        :class="{
          'border border-[#F8AF3E] bg-[#FFFFDC]': selfPlayStore.currentXingpengNavId === subPlay,
        }"
        @click="handleClickSubPlay(subPlay)"
      >
        <span class="font-noto-sans-tc text-[15px] text-gray-600">
          {{ $t(`xingpengSubPlay.${subPlay}`) }}
        </span>
      </div>
    </div>

    <template #footer>
      <!-- 空模板，避免 footer 佔位 -->
      <div />
    </template>
  </MobileModal>
</template>
