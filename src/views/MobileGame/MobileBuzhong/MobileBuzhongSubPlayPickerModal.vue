<script setup lang="ts">
import { useGameStore } from '@/stores'
import type { DuoXuanBuZhongPlayType } from '@/types'
import { MobileModal } from '@/components/MobileModal'

const gameStore = useGameStore()

const open = defineModel<boolean>()

const BUZHONG_SUB_PLAYS: DuoXuanBuZhongPlayType[] = [
  'DUOXUANBUZHONG05',
  'DUOXUANBUZHONG06',
  'DUOXUANBUZHONG07',
  'DUOXUANBUZHONG08',
  'DUOXUANBUZHONG09',
  'DUOXUANBUZHONG10',
]

const handleClickSubPlay = (subPlay: DuoXuanBuZhongPlayType) => {
  gameStore.currentBuzhongId = subPlay
  open.value = false
}
</script>

<template>
  <MobileModal v-model="open">
    <template #title>{{ $t('play.BUZHONG') }}</template>

    <div class="mt-[-36px] grid grid-cols-2 gap-[10px] bg-white p-4">
      <div
        v-for="(subPlay, index) in BUZHONG_SUB_PLAYS"
        :key="index"
        class="text-card-title flex cursor-pointer items-center justify-center rounded-[8px] border border-bw-200 bg-[#EDEDED] p-[10px]"
        :class="{
          'border border-[#F8AF3E] bg-[#FFFFDC]': gameStore.currentBuzhongId === subPlay,
        }"
        @click="handleClickSubPlay(subPlay)"
      >
        <span class="font-noto-sans-tc text-[15px] text-gray-600">
          {{ $t(`buzhongSubPlay.${subPlay}`) }}
        </span>
      </div>
    </div>

    <template #footer>
      <!-- 空模板，避免 footer 佔位 -->
      <div />
    </template>
  </MobileModal>
</template>
