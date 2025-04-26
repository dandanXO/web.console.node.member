<script setup lang="ts">
import BetActions from '@/components/BetActions'
import { useGameStore } from '@/stores/game/game.store'
import ShengxiaoChipInput from './ShengxiaoChipInput.vue'

const gameStore = useGameStore()
const { clearShengxiaoBets } = gameStore

const handleClearShengxiaoBets = () => {
  clearShengxiaoBets()
}

type PlayType = 'NS_L' | 'NS_S' | 'NS_O' | 'NS_E'

const playTypes: PlayType[] = ['NS_L', 'NS_S', 'NS_O', 'NS_E']

interface PlayTypeConfig {
  label: string
  color: string
  condition: string
  showCondition: boolean
}

const playTypeConfigs: Record<PlayType, PlayTypeConfig> = {
  NS_L: {
    label: 'shengxiao.L',
    color: 'text-wave-red',
    condition: '≧176',
    showCondition: true,
  },
  NS_S: {
    label: 'shengxiao.S',
    color: 'text-wave-blue',
    condition: '≦174',
    showCondition: true,
  },
  NS_O: {
    label: 'shengxiao.O',
    color: 'text-wave-red',
    condition: '',
    showCondition: false,
  },
  NS_E: {
    label: 'shengxiao.E',
    color: 'text-wave-blue',
    condition: '',
    showCondition: false,
  },
}
</script>

<template>
  <div class="flex w-[250px] flex-col font-noto-sans-tc text-txt-base">
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t('shengxiao.expressBetTitle') }}
      </div>
      <img
        src="@/assets/images/info-icon.svg"
        alt="shengxiao-express-bet-board-info-icon"
        class="ml-auto min-h-[15px] min-w-[15px] rounded-full bg-main-300"
      />
    </div>

    <div class="flex flex-1 flex-col gap-5 bg-white px-4 py-[20px]">
      <div v-for="playType in playTypes" :key="playType" class="flex items-center justify-between">
        <div
          class="mr-2.5 flex w-[69px] items-center text-[15px] font-[500]"
          :class="playTypeConfigs[playType].color"
        >
          {{ $t(playTypeConfigs[playType].label) }}
          <span
            v-if="playTypeConfigs[playType].showCondition"
            class="ml-[5px] text-[12px] font-bold"
          >
            {{ playTypeConfigs[playType].condition }}
          </span>
        </div>
        <ShengxiaoChipInput class="mr-[5px] w-[80px]" :playType="playType" />
        <div
          class="text-card-base w-[56px] px-2.5 text-right font-montserrat text-[16px] font-bold"
        >
          11.8
        </div>
      </div>
    </div>

    <div
      class="flex items-center justify-center gap-[5px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <BetActions @clearAll="handleClearShengxiaoBets" @placeBet="() => {}" />
    </div>
  </div>
</template>
