<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { QiuseNavId, QiuseColors } from '@/types'
import { useQiusePlayStore, useGameStore } from '@/stores'

const { t } = useI18n()
const selfPlayStore = useQiusePlayStore()
const gameStore = useGameStore()
const { specialBallsCount } = storeToRefs(gameStore)

const emit = defineEmits(['openBallPickerModal'])

const navId = defineModel<QiuseNavId>()

const tabIds = [QiuseNavId.ballPicker, QiuseNavId.red, QiuseNavId.blue, QiuseNavId.green]

const handleNavClick = (tabId: QiuseNavId) => {
  if (tabId === QiuseNavId.ballPicker) {
    emit('openBallPickerModal')
  } else {
    navId.value = tabId
  }
}

const getTabActiveBgColor = (currentNavId: QiuseNavId) => {
  const colorMap = {
    [QiuseColors.red]: 'bg-gradient-to-b from-[#D3302F] to-[#FF7171]',
    [QiuseColors.blue]: 'bg-gradient-to-b from-[#4773C7] to-[#5B89CE]',
    [QiuseColors.green]: 'bg-gradient-to-b from-[#0F9978] to-[#3EA887]',
  }

  return colorMap[currentNavId as keyof typeof QiuseColors] || ''
}

// 新增計算各顏色 bet types 數量的方法
const getBetTypeCountByColor = (color: QiuseNavId) => {
  const colorBetTypes = selfPlayStore.sortedSelectedSymbols.filter((symbol) => {
    if (color === QiuseNavId.red) return symbol.startsWith('red')
    if (color === QiuseNavId.blue) return symbol.startsWith('blue')
    if (color === QiuseNavId.green) return symbol.startsWith('green')
    return false
  })
  return colorBetTypes.length
}

const getBallLabel = computed(() => {
  const ballIndex = selfPlayStore.ballIndex

  // Check if current ball index is a special ball
  if (ballIndex < specialBallsCount.value) {
    return t('qiuse.tema')
  } else {
    // For general balls, calculate the correct number
    const generalBallNumber = ballIndex - specialBallsCount.value + 1
    return t('qiuse.nthBall', { number: generalBallNumber })
  }
})

const betTypeNumberLabelClass = (color: QiuseNavId, isActive: boolean) => {
  if (!isActive) return `bg-wave-${color} text-white`
  return `bg-white  text-txt-card-tit`
}
</script>

<template>
  <div role="tablist" class="mobile-quanche-nav tabs flex bg-[#494949] px-0 py-0">
    <a
      role="tab"
      class="tab h-[40px] w-1/4 px-0 font-noto-sans-tc text-[15px] font-medium text-bw-200"
      :class="[
        {
          'tab-active !text-white': navId === tabId,
          [getTabActiveBgColor(tabId)]: navId === tabId,
          'justify-between bg-black/25 pl-[12px] pr-[4px]': tabId === QiuseNavId.ballPicker,
        },
      ]"
      @click="handleNavClick(tabId)"
      v-for="tabId in tabIds"
      :key="tabId"
    >
      <template v-if="tabId === QiuseNavId.ballPicker">
        <span v-if="tabId === QiuseNavId.ballPicker">
          {{ getBallLabel }}
        </span>
        <span
          v-if="tabId === QiuseNavId.ballPicker"
          class="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#6E6E6E]"
        >
          <img class="mt-px h-[14px] w-[14px]" src="@/assets/images/expand-icon.svg" />
        </span>
      </template>
      <template v-else>
        <span class="mr-[3px]">{{ $t(`qiuse.${tabId}`) }}</span>
        <div
          class="flex h-[18px] w-[18px] items-center justify-center rounded-full font-arial text-[12px] font-[700]"
          :class="betTypeNumberLabelClass(tabId, navId === tabId)"
        >
          {{ getBetTypeCountByColor(tabId) }}
        </div>
      </template>
    </a>
  </div>
</template>
