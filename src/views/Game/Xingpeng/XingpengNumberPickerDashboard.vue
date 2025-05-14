<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { watch, onBeforeUnmount, onBeforeMount } from 'vue'

import { useGameStore, usePlayStore, useXingpengPlayStore } from '@/stores'
import ExpressPickerLegacy from '../ExpressPickerLegacy.vue'
import XingpengNav from './XingpengNav.vue'
import LianpengLikeNumberPickers from './LianpengLikeNumberPickers.vue'
import ZhupengLikeNumberPickers from './ZhupengLikeNumberPickers.vue'

const gameStore = useGameStore()
const playStore = usePlayStore()
const selfPlayStore = useXingpengPlayStore()

const { currentGameId } = storeToRefs(gameStore)

watch(
  () => selfPlayStore.currentXingpengNavId,
  () => selfPlayStore.resetNumberPickers(),
)

onBeforeMount(() => {
  selfPlayStore.updateXingpengNavId('LIANPENG')
})

onBeforeUnmount(selfPlayStore.resetNumberPickers)
</script>
<template>
  <div class="max-w-[1140px] flex-1 font-noto-sans-tc text-txt-base">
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

      <XingpengNav />

      <div></div>
    </div>

    <div class="flex h-[640px]">
      <!-- 快選區 -->
      <ExpressPickerLegacy :feature-flags-override="{ addBets: false }" />

      <!-- 選號區 -->
      <LianpengLikeNumberPickers v-if="selfPlayStore.isLianpengLike" />
      <ZhupengLikeNumberPickers v-else-if="selfPlayStore.isZhupengLike" />
    </div>
  </div>
</template>
