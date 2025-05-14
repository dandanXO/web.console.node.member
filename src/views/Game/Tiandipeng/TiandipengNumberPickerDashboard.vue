<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { watch, onBeforeUnmount, onBeforeMount } from 'vue'

import { useBetStore, useGameStore, usePlayStore, useTiandipengPlayStore } from '@/stores'
import ExpressPickerLegacy from '../ExpressPickerLegacy.vue'
import TiandipengNav from './TiandipengNav.vue'
import ZhupengLikeNumberPickers from './ZhupengLikeNumberPickers.vue'

const selfPlayStore = useTiandipengPlayStore()
const gameStore = useGameStore()
const playStore = usePlayStore()
const betStore = useBetStore()
const { currentGameId } = storeToRefs(gameStore)

watch(
  () => selfPlayStore.currentTiandipengNavId,
  () => {
    selfPlayStore.resetNumberPickers()
    betStore.clearTiandipengBetsMap()
  },
)

onBeforeMount(() => {
  selfPlayStore.updateTiandipengNavId('TIANLIANPENG')
  gameStore.currentPillarIndex = 0
})

onBeforeUnmount(selfPlayStore.resetNumberPickers)
</script>
<template>
  <div class="flex-1 font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex h-10 items-center justify-between rounded-t-[20px] bg-[#363636] px-4">
      <div>
        <span class="text-[14px] font-[700] leading-[23px] text-white">
          {{ $t(`games.${currentGameId}`) }}
        </span>
        <span class="mx-1 text-[14px] font-[700] text-white">-</span>
        <span class="text-[14px] font-[700] text-main-700">
          {{ $t(`play.${playStore.currentMainPlayId}`) }}
        </span>
      </div>

      <TiandipengNav />

      <div></div>
    </div>

    <div class="flex h-[640px]">
      <!-- 快選區 -->
      <ExpressPickerLegacy :feature-flags-override="{ addBets: false }" />

      <!-- 選號區 -->
      <ZhupengLikeNumberPickers v-if="selfPlayStore.isTianZhupengLike" />
    </div>
  </div>
</template>
