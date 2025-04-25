import { computed } from 'vue'
import { defineStore } from 'pinia'

import { usePlayStore, useAuthStore } from '@/stores'
import { type DuoxuanPlayType, type DuoxuanStepPlayData } from '@/types'

export const useDuoxuanPlayStore = defineStore('duoxuan-play', () => {
  const authStore = useAuthStore()
  const playStore = usePlayStore()

  /**
   * 目前只會一次取一個多選玩法盤面, 所以通常只會啟動一個多選玩法
   */
  const activeDuoxuanPlays = computed(() => {
    return Object.keys(playStore.currentStepData?.data.option.play ?? {}) as DuoxuanPlayType[]
  })

  const duoxuanControlModeDataMap = computed(() => {
    const [mode, type, group] = [
      authStore.userControlMode,
      authStore.userControlType,
      authStore.userControlGroup,
    ]

    if (!mode || !type || !group) return undefined

    return activeDuoxuanPlays.value.reduce<{
      [key in DuoxuanPlayType]?: DuoxuanStepPlayData[typeof mode][typeof type][typeof group]
    }>((acc, play) => {
      return {
        ...acc,
        [play]: playStore.currentStepData?.data.option.play?.[play]?.[mode][type][group],
      }
    }, {})
  })

  const getDuoxuanNumberRewardOptionMap = (play: DuoxuanPlayType, number: string) => {
    const numberData = duoxuanControlModeDataMap.value?.[play]?.number[number]
    const hasRewardRate = numberData && 'reward_rate' in numberData
    const rewardRate = hasRewardRate ? numberData.reward_rate : undefined
    return rewardRate
  }

  const getDuoxuanNumberRetainOptionMap = (play: DuoxuanPlayType, number: string) => {
    const numberData = duoxuanControlModeDataMap.value?.[play]?.number[number]
    const hasRetainRate = numberData && 'retain_rate' in numberData
    const retainRate = hasRetainRate ? numberData.retain_rate : undefined
    return retainRate
  }

  const isDuoxuanNumberEnabled = (play: DuoxuanPlayType, number: string) => {
    return duoxuanControlModeDataMap.value?.[play]?.number[number].enabled
  }

  return {
    getDuoxuanNumberRewardOptionMap,
    getDuoxuanNumberRetainOptionMap,
    isDuoxuanNumberEnabled,
  }
})
