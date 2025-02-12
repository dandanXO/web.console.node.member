<script setup lang="ts">
import { computed, ref, type StyleValue } from 'vue'

import { useAppStore, useGameStore } from '@/stores'
import { qiuseSets } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'
import { type GameInfo } from '@/types'

const appStore = useAppStore()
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

  if (qiuseSets.red.has(number)) {
    backgroundColor = '#FE314D'
    borderColor = '#FF7171'
  } else if (qiuseSets.blue.has(number)) {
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

const getPlayButtonClass = (id: string, currentId: string) => {
  if (id === currentId) {
    return 'border-main-400'
  } else {
    return 'border-transparent hover:bg-[#5E5E5E] hover:text-white'
  }
}
</script>

<template>
  <div class="w-full p-[20px]">
    <div class="flex items-center justify-between gap-3 self-stretch">
      <!-- Game Tabs -->
      <div class="min-w-[850px] flex-1">
        <div class="game-tabs-gradient mx-auto flex w-fit text-[15px] font-normal text-white">
          <button
            v-for="tab in appStore.playNavTabs"
            :key="tab.id"
            :class="[
              'border-b-4 px-6 pb-3 pt-2',
              getPlayButtonClass(appStore.currentGameTab, tab.id),
            ]"
            @click="appStore.setCurrentGameTab(tab.id)"
          >
            {{ tab.title }}
          </button>
        </div>
        <div class="flex items-center justify-center gap-[15px] rounded-[100px] bg-bw-800 p-[8px]">
          <div
            v-for="playType in appStore.playNavList"
            :key="playType.id"
            :class="[
              'cursor-pointer rounded-[20px] border px-[12px] py-[4px] text-txt-base-dark',
              getPlayButtonClass(gameStore.currentPlayId, playType.id),
            ]"
            @click="gameStore.currentPlayId = playType.id"
          >
            {{ playType.title }}
          </div>
        </div>
      </div>

      <!-- Game Result -->
      <div
        class="w-[370px] rounded-[8px] border-[1px] border-[#494949] bg-[#282828] font-[arial] text-white"
      >
        <!-- Span Info -->
        <div
          class="span-info-gradient flex h-6 items-center justify-between px-3 py-1 text-[12px] font-semibold"
        >
          <!-- TODO: 等待新增判斷條件 -->
          <!-- <img
            v-if="currentIndex > 0"
            @click="handleClickLeft"
            src="@/assets/images/mobile/arrow-left-active-icon.svg"
          /> -->
          <img src="@/assets/images/mobile/arrow-left-icon.svg" />

          <div class="flex flex-row font-[700]">
            {{ gameTypeShort }}
            <div class="mx-0.5 font-[700] text-[#FDFFAB]">
              {{ gameInfo?.span?.code }}
            </div>
            {{ $t('playNav.span') }}
          </div>

          <!-- TODO: 等待新增判斷條件 -->
          <!-- <img
            v-if="currentIndex < dataSource.length - 1"
            @click="handleClickRight"
            src="@/assets/images/mobile/arrow-right-active-icon.svg"
          /> -->
          <img src="@/assets/images/mobile/arrow-right-icon.svg" />
        </div>
        <div class="flex items-center gap-[10px] px-4 py-3 font-noto-sans-tc">
          <div v-for="(number, index) in ballNumbers" :key="number" class="flex items-center">
            <div
              class="flex h-6 w-6 items-center justify-center rounded-full border px-[1px] py-[3px] text-[16px] font-[900]"
              :style="getBallStyles(number)"
            >
              {{ padLeadingZero(number, 2) }}
            </div>
            <div class="] ml-1 text-[11px]">
              {{ zodiacAnimals[index] }}
            </div>
          </div>
          <div class="h-6 self-stretch border-l border-[#E8E8E8] opacity-30"></div>
          <!-- Special Ball -->
          <div class="flex items-center">
            <div
              class="flex h-6 w-6 items-center justify-center rounded-full border px-[1px] py-[3px] text-[16px] font-[900]"
              :style="getBallStyles(specialBallNumber)"
            >
              {{ padLeadingZero(specialBallNumber, 2) }}
            </div>
            <div class="ml-1 text-[11px]">
              {{ specialZodiacAnimal }}
            </div>
          </div>
        </div>

        <div class="mb-1 text-center text-[12px]">
          <span class="inline-flex gap-1">
            <b>總和</b>
            <span>135</span>
            <span class="text-[#707070]">/</span>
            <span class="text-[#83B4FF]">小</span>
            <span class="text-[#707070]">/</span>
            <span class="text-[#FF999E]">單</span>
          </span>

          <span class="mx-3 h-[18px] self-stretch border-l border-[#E8E8E8] opacity-30"></span>

          <span>
            <b>台號</b>
            <span class="text-[#FF999E]">01,02,04,06</span>
          </span>

          <span class="mx-3 h-[18px] self-stretch border-l border-[#E8E8E8] opacity-30"></span>

          <span>
            <b>特三</b>
            <span class="text-[#FF999E]">718</span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.game-tabs-gradient {
  background: linear-gradient(180deg, rgba(255, 220, 102, 0) 45%, rgba(255, 220, 102, 0.3) 100%);
}

.span-info-gradient {
  background: linear-gradient(180deg, #282828 0%, #191919 100%);
}
</style>
