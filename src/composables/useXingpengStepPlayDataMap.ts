import { computed, ref } from 'vue'
import { useAuthStore } from '@/stores'
import { xingpengPlays } from '@/utils/constants'
import type {
  PlayControlRetainOption,
  PlayControlRewardOption,
  XingpengPlayType,
  XingpengStepPlayData,
  XingpengStepPlayDataMap,
} from '@/types'

export const useXingpengStepPlayDataMap = () => {
  const authStore = useAuthStore()

  const xingpengStepPlayDataMap = ref<XingpengStepPlayDataMap>()

  const xingpengControlModeDataMap = computed(() => {
    const [mode, type, group] = [
      authStore.userControlMode,
      authStore.userControlType,
      authStore.userControlGroup,
    ]

    if (!mode || !type || !group) return undefined

    return xingpengPlays.reduce<{
      [key in XingpengPlayType]?: XingpengStepPlayData[typeof mode][typeof type][typeof group]
    }>((acc, play) => {
      return { ...acc, [play]: xingpengStepPlayDataMap.value?.[play]?.[mode][type][group] }
    }, {})
  })

  const setXingpengStepPlayDataMap = (data: XingpengStepPlayDataMap) => {
    xingpengStepPlayDataMap.value = data
  }

  const getXingpengNumberRewardRateObject = (number: string) => {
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

  const getXingpengNumberRetainRateObject = (number: string) => {
    return xingpengPlays.reduce<{ [key in XingpengPlayType]?: PlayControlRetainOption }>(
      (acc, play) => {
        const numberData = xingpengControlModeDataMap.value?.[play]?.number[number]
        const hasRewardRate = numberData && 'reward_rate' in numberData
        const rewardRate = hasRewardRate ? numberData.reward_rate : undefined
        return { ...acc, [play]: rewardRate }
      },
      {},
    )
  }

  const isXingpengNumberEnabled = (play: XingpengPlayType, number: string) => {
    return xingpengStepPlayDataMap.value?.[play]?.CF0.number[number]
  }

  return {
    xingpengStepPlayDataMap,
    xingpengControlModeDataMap,
    setXingpengStepPlayDataMap,
    getXingpengNumberRewardRateObject,
    getXingpengNumberRetainRateObject,
    isXingpengNumberEnabled,
  }
}
