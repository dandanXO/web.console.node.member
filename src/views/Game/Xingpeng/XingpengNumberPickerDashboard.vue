<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { watch, onBeforeUnmount, onBeforeMount, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { useGameStore, usePlayStore, useXingpengPlayStore } from '@/stores'
import ExpressPicker from '../ExpressPicker.vue'

import LianpengLikeNumberPickers from './LianpengLikeNumberPickers.vue'
import ZhupengLikeNumberPickers from './ZhupengLikeNumberPickers.vue'
import PlayTabs from '@/components/PlayTabs'
import { xingpengSubPlays } from '@/utils/constants'

const { t } = useI18n()
const gameStore = useGameStore()
const playStore = usePlayStore()
const selfPlayStore = useXingpengPlayStore()

const { currentGameId } = storeToRefs(gameStore)

const tabIndex = ref(0)

const xingpengTabs = xingpengSubPlays.map((play, index) => ({
  id: index,
  title: t(`xingpengSubPlay.${play}`),
  value: play,
}))

const handleTabClick = (index: number) => {
  tabIndex.value = index
  selfPlayStore.updateXingpengNavId(xingpengTabs[tabIndex.value].value)
}

const handleQuickSelect = (numbers: number[]) => {
  if (selfPlayStore.isLianpengLike) {
    if (selfPlayStore.isSameSelectedNumbers(numbers)) {
      selfPlayStore.clearSelectedNumbers()
    } else {
      selfPlayStore.clearSelectedNumbers()
      selfPlayStore.addSelectedNumbers(numbers)
    }
  } else if (selfPlayStore.isZhupengLike) {
    if (gameStore.isSamePillarNumbers(numbers)) {
      gameStore.clearPillarNumbers()
    } else {
      gameStore.clearPillarNumbers()
      gameStore.addPillarNumbers(numbers)
    }
  }
}

// TODO: move into self custody play store (SL-955)
watch(
  () => selfPlayStore.currentXingpengNavId,
  () => selfPlayStore.resetNumberPickers(),
)

onBeforeMount(() => {
  selfPlayStore.updateXingpengNavId(xingpengSubPlays[0])
})

// TODO: remove after all selected state self custody (SL-955)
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
          :tabList="xingpengTabs"
          @handleTabClick="handleTabClick"
        />
        <LianpengLikeNumberPickers v-if="selfPlayStore.isLianpengLike" class="flex-1" />
        <ZhupengLikeNumberPickers v-else-if="selfPlayStore.isZhupengLike" class="flex-1" />
      </div>
    </div>
  </div>
</template>
