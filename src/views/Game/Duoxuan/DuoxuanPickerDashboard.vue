<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { ref, onBeforeUnmount, watch } from 'vue'

import { useAuthStore, useDuoxuanPlayStore, useGameStore, usePlayStore } from '@/stores'
import { duoxuanBuzhongPlays, DUOXUAN_DUOZU_NUMS } from '@/utils/constants'
import PlayTabs from '@/components/PlayTabs'
import BetActions from '@/components/BetActions/'
import ExpressPicker from '../ExpressPicker.vue'
import DuoxuanNumberPickers from './DuoxuanNumberPickers.vue'

const { t } = useI18n()
const selfPlayStore = useDuoxuanPlayStore()
const playStore = usePlayStore()
const authStore = useAuthStore()
const gameStore = useGameStore()
const { currentGameId } = storeToRefs(gameStore)

const tabIndex = ref(0)

const handleClearNumberPickers = () => {
  selfPlayStore.resetNumberPickers()
}

// TODO: refactor tabs component
const duoxuanTabs = duoxuanBuzhongPlays.map((play, index) => ({
  id: index,
  title: t(`duoxuanPlay.${play}`),
  value: play,
}))

const handleTabClick = (index: number) => {
  tabIndex.value = index
  selfPlayStore.updateDuoxuanPlayId(duoxuanTabs[tabIndex.value].value)
}
// /**
//  * 檢查號碼是否可以選擇
//  * @param number - 要檢查的號碼
//  * @returns {boolean} - 如果號碼可以選擇則返回 true，否則返回 false
//  */
// const checkCanSelectNumber = (number: number) => {
//   const _numString = number < 10 ? `0${number}` : number.toString()
//   return !selfPlayStore.isNumberDisabled(_numString)
// }

const handleQuickSelect = (arr: number[]) => {
  const _arr = arr.filter((num) => {
    if (!selfPlayStore.checkCanSelectNumber(num)) {
      return false
    }
    return num
  })

  if (selfPlayStore.isDuoxuanDuozu) {
    selfPlayStore.addDuoxuanDuozuNumberSet(_arr)

    const duozuSetNum = DUOXUAN_DUOZU_NUMS[selfPlayStore.currentDuoxuanId]
    if (_arr.length === duozuSetNum) {
      selfPlayStore.currentDuozuNumberSetIndex++
      selfPlayStore.duozuSelectedSets.push([])
    }
  } else {
    if (selfPlayStore.isSameSelectedNumbers(_arr)) {
      selfPlayStore.clearSelectedNumbers()
    } else {
      selfPlayStore.clearSelectedNumbers()
      selfPlayStore.addSelectedNumbers(_arr)
    }
  }
}

watch(
  () => playStore.currentMainPlayId,
  () => {
    handleTabClick(0)
  },
)
onBeforeUnmount(() => {
  selfPlayStore.resetNumberPickers()
})
</script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex items-center justify-start rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t(`games.${currentGameId}`) }}
      </span>
      <span class="mx-1 text-[14px] font-[700] text-white">-</span>
      <span class="text-[14px] font-[700] text-main-700"
        >{{ $t(`play.${playStore.currentMainPlayId}`) }}
      </span>

      <template v-if="!authStore.isOddsMode">
        <button
          class="btn btn-ghost ml-auto mr-2 h-fit min-h-fit rounded-[100px] border border-main-400 px-[12px] py-[4px] text-[13px] font-[700] text-white hover:border-main-400"
        >
          {{ $t('numberPickerDashboard.regularBet') }}
        </button>
        <button
          class="btn btn-ghost h-fit min-h-fit rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
        >
          {{ $t('numberPickerDashboard.expressBet') }}
        </button>
      </template>
    </div>

    <div class="flex h-[640px]">
      <!-- 快選區 -->
      <ExpressPicker
        @quick-select="handleQuickSelect"
        :feature-flags-override="{
          quickSelectHr: false,
          sumSelect: false,
          addBets: false,
        }"
      />

      <!-- 選號區 -->
      <div class="flex flex-col">
        <!-- 正碼 tabs -->

        <PlayTabs
          :activeTabIndex="tabIndex"
          :tabList="duoxuanTabs"
          @handleTabClick="handleTabClick"
        />

        <div class="flex-1 bg-white">
          <!-- 選號器組件 -->
          <DuoxuanNumberPickers />
        </div>

        <!-- Buttons -->
        <div class="flex justify-end rounded-br-[20px] bg-bw-100 px-[15px] py-[8px]">
          <BetActions @clearAll="handleClearNumberPickers" hidePlaceBet />
        </div>
      </div>
    </div>
  </div>
</template>
