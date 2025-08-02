import { computed, readonly } from 'vue'
import { defineStore } from 'pinia'

import { usePlayStore, useAuthStore, useBetStore } from '@/stores'
import {
  type PlayControlRetainOption,
  type PlayControlRewardOption,
  type TiandipengPlayType,
  type TiandipengStepPlayData,
  type TiandipengSubPlayType,
} from '@/types'
import { tiandipengPlays } from '@/utils/constants'
import { useSelectedNumbers, useTiandipengZhupengPicker } from '@/composables'
import { useTiandipengNavId } from './useTiandipengNavId'

export const useTiandipengPlayStore = defineStore('tiandipeng-play', () => {
  const authStore = useAuthStore()
  const playStore = usePlayStore()
  const betStore = useBetStore()

  const {
    currentTiandipengNavId,
    isTianLianpeng,
    isTianLianpengLike,
    isTianZhupeng,
    isTianZhupengLike,
  } = useTiandipengNavId()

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
    specialPillarNumbers,
    generalPillarMap,
    pillarNumbersMap,
    pillarNumbersSets,
    selectedGeneralPillarNumbers,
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
  } = useTiandipengZhupengPicker()

  const tiandipengControlModeDataMap = computed(() => {
    const [mode, type, group] = [
      authStore.userControlMode,
      authStore.userControlType,
      authStore.userControlGroup,
    ]

    if (!mode || !type || !group) return undefined

    return tiandipengPlays.reduce<{
      [key in TiandipengPlayType]?: TiandipengStepPlayData[typeof mode][typeof type][typeof group]
    }>((acc, play) => {
      return {
        ...acc,
        [play]: playStore.currentStepData?.data.option.play?.[play]?.[mode][type][group],
      }
    }, {})
  })

  const getTiandipengNumberRewardOptionMap = (number: string, pengType: 'general' | 'special') => {
    return tiandipengPlays.reduce<{ [key in TiandipengPlayType]?: PlayControlRewardOption }>(
      (acc, play) => {
        const target = `${pengType}_${number}`
        const numberData = tiandipengControlModeDataMap.value?.[play]?.number[target]
        const hasRewardRate = numberData && 'reward_rate' in numberData
        const rewardRate = hasRewardRate ? numberData.reward_rate : undefined
        return { ...acc, [play]: rewardRate }
      },
      {},
    )
  }

  const getTiandipengNumberRetainOptionMap = (number: string, pengType: 'general' | 'special') => {
    return tiandipengPlays.reduce<{ [key in TiandipengPlayType]?: PlayControlRetainOption }>(
      (acc, play) => {
        const target = `${pengType}_${number}`
        const numberData = tiandipengControlModeDataMap.value?.[play]?.number[target]
        const hasRetainRate = numberData && 'retain_rate' in numberData
        const retainRate = hasRetainRate ? numberData.retain_rate : undefined
        return { ...acc, [play]: retainRate }
      },
      {},
    )
  }

  const isTiandipengNumberEnabled = (play: TiandipengPlayType, number: string) => {
    // 需判斷當前柱是否為特碼
    const isSpecial = currentPillarIndex.value === 0
    const numberName = isSpecial ? `special_${number}` : `general_${number}`
    return tiandipengControlModeDataMap.value?.[play]?.number[numberName].enabled
  }

  const isTiandipengNumberAllDisabled = (number: string) => {
    const plays = Object.keys(tiandipengControlModeDataMap.value ?? {}) as TiandipengPlayType[]
    return plays.every((play) => !isTiandipengNumberEnabled(play, number))
  }

  /**
   * 若該正碼球號已被選中則不能再選
   */
  const isNumberSelectedByOtherPillar = (number: number) => {
    if (isTianZhupengLike.value) {
      if (currentPillarIndex.value === 0) return false
      const hasPillarIndex = generalPillarMap.value[number] !== undefined
      const notCurrentPillar = generalPillarMap.value[number] !== currentPillarIndex.value
      return hasPillarIndex && notCurrentPillar
    }

    return false
  }

  const updateTiandipengNavId = (id: TiandipengSubPlayType) => {
    currentTiandipengNavId.value = id
  }

  const resetNumberPickers = ({ isMobile = false } = {}) => {
    clearSelectedNumbers()
    clearAllPillarsNumbers()
    isMobile ? resetCurrentPillarIndex() : setCurrentPillarIndex(0)
    betStore.clearTiandipengBetsMap()
  }

  return {
    currentTiandipengNavId: readonly(currentTiandipengNavId),
    isTianLianpeng,
    isTianLianpengLike,
    isTianZhupeng,
    isTianZhupengLike,
    getTiandipengNumberRewardOptionMap,
    getTiandipengNumberRetainOptionMap,
    isTiandipengNumberEnabled,
    isTiandipengNumberAllDisabled,
    isNumberSelectedByOtherPillar,
    updateTiandipengNavId,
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
    specialPillarNumbers,
    generalPillarMap,
    togglePillarNumber,
    findEmptyPillarInRange,
    getPillarNumbers,
    addPillarNumbers,
    clearPillarNumbers,
    pillarNumbersMap,
    pillarNumbersSets,
    selectedGeneralPillarNumbers,
    isPillarsContinuous,
    isSamePillarNumbers,
    setCurrentPillarIndex,
    clearAllPillarsNumbers,
    getFirstEmptyPillarIndex,
    resetCurrentPillarIndex,
  }
})
