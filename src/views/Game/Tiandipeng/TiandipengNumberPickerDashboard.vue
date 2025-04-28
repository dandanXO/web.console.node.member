<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { watch, onBeforeUnmount, onBeforeMount } from 'vue'

import { useGameStore, usePlayStore, useTiandipengPlayStore } from '@/stores'
import ExpressPicker from '../ExpressPicker.vue'
import TiandipengNav from './TiandipengNav.vue'
import LianpengLikeNumberPickers from './LianpengLikeNumberPickers.vue'
import ZhupengLikeNumberPickers from './ZhupengLikeNumberPickers.vue'

const selfPlayStore = useTiandipengPlayStore()
const gameStore = useGameStore()
const playStore = usePlayStore()
const { currentGameId } = storeToRefs(gameStore)

watch(
  () => selfPlayStore.currentTiandipengNavId,
  () => {
    gameStore.resetNumberPickers()
    gameStore.resetTiandipengBetAmounts()
  },
)

onBeforeMount(() => {
  selfPlayStore.updateTiandipengNavId('TIANLIANPENG')
  gameStore.currentPillarIndex = 0
})

onBeforeUnmount(gameStore.resetNumberPickers)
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
      <ExpressPicker :feature-flags-override="{ addBets: false }" />

      <!-- 選號區 -->
      <LianpengLikeNumberPickers v-if="selfPlayStore.isTianLianpengLike" />
      <ZhupengLikeNumberPickers v-if="selfPlayStore.isTianZhupengLike" />
    </div>
  </div>
</template>
