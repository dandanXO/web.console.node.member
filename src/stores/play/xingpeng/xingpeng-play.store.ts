import { computed, readonly, watch } from 'vue'
import { defineStore } from 'pinia'

import { usePlayStore, useAuthStore, useBetStore } from '@/stores'
import type {
  PlayControlRetainOption,
  PlayControlRewardOption,
  XingpengPlayType,
  XingpengStepPlayData,
  XingpengSubPlayType,
} from '@/types'
import { xingpengPlays } from '@/utils/constants'
import { useXingpengNavId } from './useXingpengNavId'
import { useSelectedNumbers, useZhupengPicker } from '@/composables'

export const useXingpengPlayStore = defineStore('xingpeng-play', () => {
  const authStore = useAuthStore()
  const playStore = usePlayStore()
  const betStore = useBetStore()

  const {
    currentXingpengNavId,
    isLianpeng,
    isThreeZhongTwo,
    isTwoZhongTe,
    isLianpengLike,
    isZhupeng,
    isShuangxingLianzhupeng,
    isShuanglianpeng,
    isZhupengLike,
  } = useXingpengNavId()

  const {
    sortedSelectedNumbers,
    selectedNumbersSet,
    toggleSelectedNumber,
    clearSelectedNumbers,
    addSelectedNumbers,
    // hasSelectedNumbers,
    isSameSelectedNumbers,
  } = useSelectedNumbers()

  const {
    currentPillarIndex,
    hasCurrentPillar,
    numberPillarMap,
    pillarNumbersMap,
    selectedPillarNumbers,
    isPillarsContinuous,
    getPillarNumbers,
    getFirstEmptyPillarIndex,
    hasEmptyPillarInRange,
    resetCurrentPillarIndex,
    setCurrentPillarIndex,
    isSamePillarNumbers,
    togglePillarNumber,
    addPillarNumbers,
    clearPillarNumbers,
    clearAllPillarsNumbers,
  } = useZhupengPicker()

  const xingpengControlModeDataMap = computed(() => {
    if (!authStore.userControlMode || !authStore.userControlType || !authStore.userControlGroup) {
      return
    }

    const [mode, type, group] = [
      authStore.userControlMode,
      authStore.userControlType,
      authStore.userControlGroup,
    ]

    if (!mode || !type || !group) return

    return xingpengPlays.reduce<{
      [key in XingpengPlayType]?: XingpengStepPlayData[typeof mode][typeof type][typeof group]
    }>((acc, play) => {
      return {
        ...acc,
        [play]: playStore.currentStepData?.data.option.play?.[play]?.[mode][type][group],
      }
    }, {})
  })

  const getXingpengNumberRewardOptionMap = (number: string) => {
    return xingpengPlays.reduce<{ [key in XingpengPlayType]?: PlayControlRewardOption }>(
      (acc, play) => {
        const numberData = xingpengControlModeDataMap.value?.[play]?.number[number]
        const hasRewardRate = numberData && 'reward_rate' in numberData
        const rewardRate = hasRewardRate ? numberData.reward_rate : undefined
        return { ...acc, [play]: rewardRate }
      },
      {},
    )
  }

  const getXingpengNumberRetainOptionMap = (number: string) => {
    return xingpengPlays.reduce<{ [key in XingpengPlayType]?: PlayControlRetainOption }>(
      (acc, play) => {
        const numberData = xingpengControlModeDataMap.value?.[play]?.number[number]
        const hasRetainRate = numberData && 'retain_rate' in numberData
        const retainRate = hasRetainRate ? numberData.retain_rate : undefined
        return { ...acc, [play]: retainRate }
      },
      {},
    )
  }

  const isXingpengNumberEnabled = (play: XingpengPlayType, number: string) => {
    return xingpengControlModeDataMap.value?.[play]?.number[number].enabled
  }

  const isXingpengNumberAllDisabled = (number: string) => {
    if (currentXingpengNavId.value === 'SHUANGXINGLIANZHUPENG')
      return !isXingpengNumberEnabled('XINGPENG3', number)

    if (currentXingpengNavId.value === 'SHUANGLIANPENG')
      return !isXingpengNumberEnabled('XINGPENG4', number)

    const plays = Object.keys(xingpengControlModeDataMap.value ?? {}) as XingpengPlayType[]
    return plays.every((play) => !isXingpengNumberEnabled(play, number))
  }

  const updateXingpengNavId = (id: XingpengSubPlayType) => {
    currentXingpengNavId.value = id
  }

  const resetNumberPickers = ({ isMobile = false } = {}) => {
    clearSelectedNumbers()
    clearAllPillarsNumbers()
    isMobile ? resetCurrentPillarIndex() : setCurrentPillarIndex(0)
    betStore.clearXingpengBetsMap()
  }

  watch([currentXingpengNavId, () => playStore.currentMainPlayId], () => {
    resetNumberPickers()
  })

  return {
    currentXingpengNavId: readonly(currentXingpengNavId),
    isLianpeng,
    isThreeZhongTwo,
    isTwoZhongTe,
    isLianpengLike,
    isZhupeng,
    isShuangxingLianzhupeng,
    isShuanglianpeng,
    isZhupengLike,
    getXingpengNumberRewardOptionMap,
    getXingpengNumberRetainOptionMap,
    isXingpengNumberEnabled,
    isXingpengNumberAllDisabled,
    updateXingpengNavId,
    resetNumberPickers,
    sortedSelectedNumbers,
    selectedNumbersSet,
    toggleSelectedNumber,
    clearSelectedNumbers,
    addSelectedNumbers,
    isSameSelectedNumbers,
    hasCurrentPillar,
    currentPillarIndex,
    numberPillarMap,
    togglePillarNumber,
    hasEmptyPillarInRange,
    getPillarNumbers,
    addPillarNumbers,
    clearPillarNumbers,
    pillarNumbersMap,
    selectedPillarNumbers,
    isPillarsContinuous,
    isSamePillarNumbers,
    setCurrentPillarIndex,
    clearAllPillarsNumbers,
    getFirstEmptyPillarIndex,
    resetCurrentPillarIndex,
  }
})
