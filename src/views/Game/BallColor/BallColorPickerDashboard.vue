<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'

import { useGameStore } from '@/stores'
import { BallColorType, BallColorPickType } from '@/types'
import BallColorGroupBox from './BallColorGroupBox.vue'
import NumberPickerTabs from '@/components/NumberPickerTabs'
import BetActions from '@/components/BetActions'

const { t } = useI18n()

const tabs: {
  id: number
  title: string
  value: number
  pickType: BallColorPickType
}[] = [
  { id: 1, title: t('ballColor.tema'), value: 0, pickType: BallColorPickType.special },
  {
    id: 2,
    title: t('ballColor.nthBall', { number: 1 }),
    value: 1,
    pickType: BallColorPickType.general,
  },
  {
    id: 3,
    title: t('ballColor.nthBall', { number: 2 }),
    value: 2,
    pickType: BallColorPickType.general,
  },
  {
    id: 4,
    title: t('ballColor.nthBall', { number: 3 }),
    value: 3,
    pickType: BallColorPickType.general,
  },
  {
    id: 5,
    title: t('ballColor.nthBall', { number: 4 }),
    value: 4,
    pickType: BallColorPickType.general,
  },
  {
    id: 6,
    title: t('ballColor.nthBall', { number: 5 }),
    value: 5,
    pickType: BallColorPickType.general,
  },
  {
    id: 7,
    title: t('ballColor.nthBall', { number: 6 }),
    value: 6,
    pickType: BallColorPickType.general,
  },
]

// TODO: Reference zhengmaBallIndex implementation of updating WS formatting back to ball color store
const tabIndex = ref(0)

const gameStore = useGameStore()
const { currentGameId, currentPlayId } = storeToRefs(gameStore)
const { clearBallColorBets } = gameStore

const handleClearBallColorBets = () => {
  clearBallColorBets()
}

const handleTestConfirmBet = () => {
  console.log('handleTestConfirmBet')
}

const currentBallTab = computed(() => tabs[tabIndex.value])

onBeforeUnmount(() => {
  clearBallColorBets()
})
</script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <div class="flex items-center justify-start rounded-t-[20px] bg-bw-800 px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t(`games.${currentGameId}`) }}
      </span>
      <span class="mx-1 text-[14px] font-[700] text-white">-</span>
      <span class="text-[14px] font-[700] text-main-700">{{ $t(`play.${currentPlayId}`) }} </span>
    </div>
    <div class="flex">
      <div class="flex flex-col">
        <NumberPickerTabs v-model="tabIndex" :tabList="tabs" />

        <div class="flex flex-col rounded-b-[20px] bg-white">
          <div class="flex gap-4 px-[20px] py-[22px]">
            <BallColorGroupBox
              :ballColor="BallColorType.blue"
              :ballIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
            <BallColorGroupBox
              :ballColor="BallColorType.red"
              :ballIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
            <BallColorGroupBox
              :ballColor="BallColorType.green"
              :ballIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
          </div>
          <div
            class="flex h-[40px] items-center justify-end rounded-b-[20px] bg-bw-100 px-[15px] py-[8px]"
          >
            <BetActions @clearAll="handleClearBallColorBets" @placeBet="handleTestConfirmBet" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.tab {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  border-bottom: 2px solid theme('colors.bw-100') !important;
}

.tab-active {
  border-bottom: 4px solid theme('colors.main-700') !important;
}
</style>
