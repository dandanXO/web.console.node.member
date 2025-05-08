import { computed, readonly } from 'vue'
import { defineStore } from 'pinia'

import { usePlayStore, useAuthStore, useGameStore, useBetStore } from '@/stores'
import {
  type PlayControlRetainOption,
  type PlayControlRewardOption,
  type TiandipengPlayType,
  type TiandipengStepPlayData,
  type TiandipengSubPlayType,
} from '@/types'
import { tiandipengPlays } from '@/utils/constants'
import { useTiandipengNavId } from './useTiandipengNavId'

export const useTiandipengPlayStore = defineStore('tiandipeng-play', () => {
  const authStore = useAuthStore()
  const gameStore = useGameStore()
  const playStore = usePlayStore()

  const {
    currentTiandipengNavId,
    isTianLianpeng,
    isTianLianpengLike,
    isTianZhupeng,
    isTianZhupengLike,
  } = useTiandipengNavId()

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
    return tiandipengControlModeDataMap.value?.[play]?.number[number].enabled
  }

  const updateTiandipengNavId = (id: TiandipengSubPlayType) => {
    currentTiandipengNavId.value = id
  }

  const resetNumberPickers = ({ isMobile = false } = {}) => {
    gameStore.clearSelectedNumbers()
    gameStore.clearAllPillarsNumbers()
    isMobile ? gameStore.resetCurrentPillarIndex() : gameStore.setCurrentPillarIndex(0)
    const betStore = useBetStore() // prevent circular dependency
    betStore.resetTiandipengBetsMap()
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
    updateTiandipengNavId,
    resetNumberPickers,
  }
})
