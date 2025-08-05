<script setup lang="ts">
import { useDuoxuanPlayStore, usePlayStore } from '@/stores'
import type { DuoxuanBuzhongPlayType } from '@/types'
import { MobileModal } from '@/components/MobileModal'

const selfPlayStore = useDuoxuanPlayStore()
const playStore = usePlayStore()

const open = defineModel<boolean>()

const DUOXUANBUZHONG_SUB_PLAYS: DuoxuanBuzhongPlayType[] = [
  'DUOXUANBUZHONG05',
  'DUOXUANBUZHONG06',
  'DUOXUANBUZHONG07',
  'DUOXUANBUZHONG08',
  'DUOXUANBUZHONG09',
  'DUOXUANBUZHONG10',
  'DUOXUANBUZHONG11',
  'DUOXUANBUZHONG12',
]

const handleClickSubPlay = (subPlay: DuoxuanBuzhongPlayType) => {
  selfPlayStore.updateDuoxuanPlayId(subPlay)
  open.value = false
}
</script>

<template>
  <MobileModal v-model="open">
    <template #title>{{ $t(`play.${playStore.currentMainPlayId}`) }}</template>

    <div class="mt-[-36px] grid grid-cols-2 gap-[10px] bg-white p-4">
      <div
        v-for="(subPlay, index) in DUOXUANBUZHONG_SUB_PLAYS"
        :key="index"
        class="text-card-title flex cursor-pointer items-center justify-center rounded-[8px] border border-bw-200 bg-[#EDEDED] p-[10px]"
        :class="{
          'border border-[#F8AF3E] bg-[#FFFFDC]': selfPlayStore.currentDuoxuanId === subPlay,
        }"
        @click="handleClickSubPlay(subPlay)"
      >
        <span class="font-noto-sans-tc text-[15px] text-gray-600">
          {{ $t(`duoxuanPlay.${subPlay}`) }}
        </span>
      </div>
    </div>

    <template #footer>
      <!-- 空模板，避免 footer 佔位 -->
      <div />
    </template>
  </MobileModal>
</template>
