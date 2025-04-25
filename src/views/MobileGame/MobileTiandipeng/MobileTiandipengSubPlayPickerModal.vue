<script setup lang="ts">
import { useGameStore, useTiandipengPlayStore } from '@/stores'
import type { TiandipengSubPlayType } from '@/types'
import { MobileModal } from '@/components/MobileModal'

const selfPlayStore = useTiandipengPlayStore()
const gameStore = useGameStore()

const open = defineModel<boolean>()

const TIANDIPENG_SUB_PLAYS: TiandipengSubPlayType[] = ['TIANLIANPENG', 'TIANZHUPENG']

const handleClickSubPlay = (subPlay: TiandipengSubPlayType) => {
  selfPlayStore.currentTiandipengNavId = subPlay
  open.value = false
}
</script>

<template>
  <MobileModal v-model="open">
    <template #title>{{ $t('play.TIANDIPENG') }}</template>

    <div class="mt-[-36px] grid grid-cols-2 gap-[10px] bg-white p-4">
      <div
        v-for="(subPlay, index) in TIANDIPENG_SUB_PLAYS"
        :key="index"
        class="text-card-title flex cursor-pointer items-center justify-center rounded-[8px] border border-bw-200 bg-[#EDEDED] p-[10px]"
        :class="{
          'border border-[#F8AF3E] bg-[#FFFFDC]': selfPlayStore.currentTiandipengNavId === subPlay,
        }"
        @click="handleClickSubPlay(subPlay)"
      >
        <span class="font-noto-sans-tc text-[15px] text-gray-600">
          {{ $t(`tiandipengSubPlay.${subPlay}`) }}
        </span>
      </div>
    </div>

    <template #footer>
      <!-- 空模板，避免 footer 佔位 -->
      <div />
    </template>
  </MobileModal>
</template>
