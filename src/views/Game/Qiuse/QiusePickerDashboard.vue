<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'

import { useBetStore, useGameStore, usePlayStore } from '@/stores'
import { QiuseColors, QiusePickType } from '@/types'
import PlayTabs from '@/components/PlayTabs'
import BetActions from '@/components/BetActions'
import QiuseGroupBox from './QiuseGroupBox.vue'

const { t } = useI18n()

const gameStore = useGameStore()
const betStore = useBetStore()

const tabIndex = defineModel<number>('tabIndex', { required: true })

const tabs = computed(() => {
  const specialBallsCount = gameStore.specialBallsCount
  const generalBallsCount = gameStore.generalBallsCount

  const tabsArray: {
    id: number
    title: string
    value: number
    pickType: QiusePickType
  }[] = []

  // Add special ball tabs (tema)
  for (let i = 0; i < specialBallsCount; i++) {
    tabsArray.push({
      id: i + 1,
      title: t('qiuse.tema'),
      value: i,
      pickType: QiusePickType.special,
    })
  }

  // Add general ball tabs
  for (let i = 0; i < generalBallsCount; i++) {
    tabsArray.push({
      id: specialBallsCount + i + 1,
      title: t('qiuse.nthBall', { number: i + 1 }),
      value: specialBallsCount + i,
      pickType: QiusePickType.general,
    })
  }

  return tabsArray
})

const playStore = usePlayStore()
const { currentGameId } = storeToRefs(gameStore)

const handleClearQiuseBets = () => {
  betStore.clearDanmaBetsMap()
}

const handleTestBet = () => {
  betStore.postBetsToWs({ isTest: true })
}

const handleTabClick = (index: number) => {
  tabIndex.value = index
}

const currentBallTab = computed(() => tabs.value[tabIndex.value])
</script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <div class="flex items-center justify-start rounded-t-[20px] bg-bw-800 px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t(`games.${currentGameId}`) }}
      </span>
      <span class="mx-1 text-[14px] font-[700] text-white">-</span>
      <span class="text-[14px] font-[700] text-main-700"
        >{{ $t(`play.${playStore.currentMainPlayId}`) }}
      </span>
    </div>
    <div class="flex">
      <div class="flex flex-col">
        <PlayTabs :activeTabIndex="tabIndex" :tabList="tabs" @handleTabClick="handleTabClick" />

        <div class="flex flex-col rounded-b-[20px] bg-white">
          <div class="flex gap-4 px-[20px] py-[22px]">
            <QiuseGroupBox
              :color="QiuseColors.blue"
              :tabIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
            <QiuseGroupBox
              :color="QiuseColors.red"
              :tabIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
            <QiuseGroupBox
              :color="QiuseColors.green"
              :tabIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
          </div>
          <div
            class="flex h-[40px] items-center justify-end rounded-b-[20px] bg-bw-100 px-[15px] py-[8px]"
          >
            <BetActions @clearAll="handleClearQiuseBets" @placeBet="handleTestBet" />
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
