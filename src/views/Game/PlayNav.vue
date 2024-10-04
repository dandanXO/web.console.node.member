<script setup lang="ts">
import { computed, ref, type StyleValue } from 'vue'

import { useGameStore } from '@/stores'
import { ballColorSets } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'
import { type GameInfo, type MainPlayType } from '@/types'

const PLAY_NAV_LIST: { id: MainPlayType; title: string }[] = [
  {
    id: 'QUANCHE',
    title: '全車',
  },
  {
    id: 'TEMA',
    title: '特碼',
  },
  {
    id: 'ZHENGMA',
    title: '正碼',
  },
  {
    id: 'XINGPENG',
    title: '二三四五星',
  },
  {
    id: 'BALLCOLOR',
    title: '球色',
  },
  {
    id: 'TAIHAO',
    title: '台號',
  },
  {
    id: 'TIANPENG',
    title: '天地碰',
  },
  {
    id: 'TEWEI3',
    title: '特尾三',
  },
  {
    id: 'BUZHONG',
    title: '多選不中',
  },
  // TODO: 多選中一
]

const gameStore = useGameStore()
const gameInfo = computed<GameInfo | undefined>(() => {
  return gameStore.gameInfoList.find((game) => game.id === gameStore.currentGameId)
})
const ballNumbers = ref<Array<number>>([28, 21, 1, 7, 3, 30])
const zodiacAnimals = ref<Array<string>>(['虎', '兔', '牛', '羊', '龍', '鼠'])
const specialBallNumber = ref(45)
const specialZodiacAnimal = ref('豬')
const gameTypeShort = ref('六和')

const getBallStyles = (number: number): StyleValue => {
  let borderColor, backgroundColor

  if (ballColorSets.red.has(number)) {
    backgroundColor = '#FE314D'
    borderColor = '#FF7171'
  } else if (ballColorSets.blue.has(number)) {
    backgroundColor = '#3F78CE'
    borderColor = '#4A9BF9'
  } else {
    backgroundColor = '#3EA887'
    borderColor = '#60B39F'
  }

  return {
    borderColor,
    backgroundColor,
  }
}

const getPlayButtonClass = (id: MainPlayType, currentId: MainPlayType) => {
  if (id === currentId) {
    return 'border-main-400'
  } else {
    return 'border-transparent'
  }
}
</script>

<template>
  <div class="w-full p-[20px]">
    <div class="flex items-center justify-between self-stretch rounded-[100px] bg-[#363636]">
      <div class="flex items-center gap-[15px] p-[8px]">
        <div
          v-for="playType in PLAY_NAV_LIST"
          :key="playType.id"
          class="cursor-pointer rounded-[20px] border px-[12px] py-[4px] text-txt-base-dark hover:bg-[#5E5E5E] hover:text-white"
          :class="getPlayButtonClass(playType.id, gameStore.currentPlayId)"
          @click="gameStore.currentPlayId = playType.id"
        >
          {{ playType.title }}
        </div>
      </div>
      <!-- Game Result -->
      <div
        class="flex items-center justify-center gap-[15px] self-stretch rounded-r-[100px] border-b border-[#494949] bg-[#282828] py-[3px] pl-[15px] pr-[35px] text-white"
      >
        <!-- Span Info -->
        <div
          class="flex flex-col items-start justify-center gap-[2px] font-[Arial] text-[10px] font-[700]"
        >
          {{ $t('playNav.gameResults') }}
          <div class="flex flex-row font-[700]">
            {{ gameTypeShort }}
            <div class="mx-0.5 font-[700] text-[#FDFFAB]">
              {{ gameInfo?.span?.code }}
            </div>
            {{ $t('playNav.span') }}
          </div>
        </div>
        <div class="flex items-center gap-[10px] font-noto-sans-tc text-[12px]">
          <div v-for="(number, index) in ballNumbers" :key="number" class="flex flex-row">
            <div
              class="flex h-[18px] w-[19px] items-center justify-center rounded-full border px-[1px] py-[3px] font-[900]"
              :style="getBallStyles(number)"
            >
              {{ padLeadingZero(number, 2) }}
            </div>
            <div class="ml-1 mt-1 font-[900]">
              {{ zodiacAnimals[index] }}
            </div>
          </div>
          <div class="h-[38px] self-stretch border-l border-[#E8E8E8] opacity-30"></div>
          <!-- Special Ball -->
          <div class="flex flex-row">
            <div
              class="flex h-[18px] w-[19px] items-center justify-center rounded-full border px-[1px] py-[3px] font-[900]"
              :style="getBallStyles(specialBallNumber)"
            >
              {{ padLeadingZero(specialBallNumber, 2) }}
            </div>
            <div class="ml-1 mt-1 font-[900]">
              {{ specialZodiacAnimal }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
