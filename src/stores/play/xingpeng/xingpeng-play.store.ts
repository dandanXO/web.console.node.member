import { computed, readonly } from 'vue'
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
import { getXingpengFormattedOdds } from '@/utils/play'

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
    pillarCount,
    currentPillarIndex,
    hasCurrentPillar,
    numberPillarMap,
    pillarNumbersMap,
    selectedPillarNumbers,
    isPillarsContinuous,
    getPillarNumbers,
    getFirstEmptyPillarIndex,
    findEmptyPillarInRange,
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
        const formattedRewardRate = {
          base: getXingpengFormattedOdds(rewardRate?.base ?? '0'),
          change0: getXingpengFormattedOdds(rewardRate?.change0 ?? '0'),
          change1: getXingpengFormattedOdds(rewardRate?.change1 ?? '0'),
        }
        return {
          ...acc,
          [play]: formattedRewardRate,
        }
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

        const formattedRetainRate = {
          base: getXingpengFormattedOdds(retainRate?.base ?? '0'),
          change0: getXingpengFormattedOdds(retainRate?.change0 ?? '0'),
          change1: getXingpengFormattedOdds(retainRate?.change1 ?? '0'),
        }
        return { ...acc, [play]: formattedRetainRate }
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
    pillarCount,
    currentPillarIndex,
    numberPillarMap,
    togglePillarNumber,
    findEmptyPillarInRange,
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
