<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { watch, onBeforeUnmount, onBeforeMount, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { useGameStore, usePlayStore, useTiandipengPlayStore } from '@/stores'
import ExpressPicker from '../ExpressPicker.vue'
import ZhupengLikeNumberPickers from './ZhupengLikeNumberPickers.vue'
import { tiandipengSubPlays } from '@/utils/constants'
import PlayTabs from '@/components/PlayTabs'

const { t } = useI18n()
const selfPlayStore = useTiandipengPlayStore()
const gameStore = useGameStore()
const playStore = usePlayStore()
const { currentGameId } = storeToRefs(gameStore)

watch(
  () => selfPlayStore.currentTiandipengNavId,
  () => {
    selfPlayStore.resetNumberPickers()
  },
)

const tabIndex = ref(0)

const tiandipengTabs = tiandipengSubPlays.map((play, index) => ({
  id: index,
  title: t(`tiandipengSubPlay.${play}`),
  value: play,
}))

const handleTabClick = (index: number) => {
  tabIndex.value = index
  selfPlayStore.updateTiandipengNavId(tiandipengTabs[tabIndex.value].value)
}

const handleQuickSelect = (numbers: number[]) => {
  if (selfPlayStore.isTianZhupengLike) {
    if (selfPlayStore.isSamePillarNumbers(numbers)) {
      selfPlayStore.clearPillarNumbers()
    } else {
      selfPlayStore.clearPillarNumbers()
      selfPlayStore.addPillarNumbers(numbers)
    }
  } else {
    if (selfPlayStore.isSameSelectedNumbers(numbers)) {
      selfPlayStore.clearSelectedNumbers()
    } else {
      selfPlayStore.clearSelectedNumbers()
      selfPlayStore.addSelectedNumbers(numbers)
    }
  }
}

onBeforeMount(() => {
  selfPlayStore.updateTiandipengNavId('TIANLIANPENG')
  selfPlayStore.setCurrentPillarIndex(0)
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

      <div></div>
    </div>

    <div class="flex h-[640px]">
      <!-- 快選區 -->
      <ExpressPicker
        :feature-flags-override="{ addBets: false }"
        @quick-select="handleQuickSelect"
      />

      <!-- 選號區 -->
      <div class="flex flex-1 flex-col">
        <PlayTabs
          :activeTabIndex="tabIndex"
          :tabList="tiandipengTabs"
          @handleTabClick="handleTabClick"
        />
        <ZhupengLikeNumberPickers v-if="selfPlayStore.isTianZhupengLike" class="flex-1" />
      </div>
    </div>
  </div>
</template>
