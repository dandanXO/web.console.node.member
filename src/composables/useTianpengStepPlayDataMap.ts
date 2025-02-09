import { computed, ref } from 'vue'
import { useAuthStore } from '@/stores'
import { tianpengPlays } from '@/utils/constants'
import type {
  PlayControlRetainOption,
  PlayControlRewardOption,
  TianpengPlayType,
  TianpengStepPlayData,
  TianpengStepPlayDataMap,
} from '@/types'

export const useTianpengStepPlayDataMap = () => {
  const authStore = useAuthStore()

  const tianpengStepPlayDataMap = ref<TianpengStepPlayDataMap>()

  const tianpengControlModeDataMap = computed(() => {
    const [mode, type, group] = [
      authStore.userControlMode,
      authStore.userControlType,
      authStore.userControlGroup,
    ]

    if (!mode || !type || !group) return undefined

    return tianpengPlays.reduce<{
      [key in TianpengPlayType]?: TianpengStepPlayData[typeof mode][typeof type][typeof group]
    }>((acc, play) => {
      return { ...acc, [play]: tianpengStepPlayDataMap.value?.[play]?.[mode][type][group] }
    }, {})
  })

  const setTianpengStepPlayDataMap = (data: TianpengStepPlayDataMap) => {
    tianpengStepPlayDataMap.value = data
  }

  const getTianpengNumberRewardOptionMap = (number: string) => {
    return tianpengPlays.reduce<{ [key in TianpengPlayType]?: PlayControlRewardOption }>(
      (acc, play) => {
        const numberData = tianpengControlModeDataMap.value?.[play]?.number[number]
        const hasRewardRate = numberData && 'reward_rate' in numberData
        const rewardRate = hasRewardRate ? numberData.reward_rate : undefined
        return { ...acc, [play]: rewardRate }
      },
      {},
    )
  }

  const getTianpengNumberRetainOptionMap = (number: string) => {
    return tianpengPlays.reduce<{ [key in TianpengPlayType]?: PlayControlRetainOption }>(
      (acc, play) => {
        const numberData = tianpengControlModeDataMap.value?.[play]?.number[number]
        const hasRewardRate = numberData && 'reward_rate' in numberData
        const rewardRate = hasRewardRate ? numberData.reward_rate : undefined
        return { ...acc, [play]: rewardRate }
      },
      {},
    )
  }

  const isTianpengNumberEnabled = (play: TianpengPlayType, number: string) => {
    return tianpengStepPlayDataMap.value?.[play]?.CF0.number[number]
  }

  return {
    tianpengStepPlayDataMap,
    tianpengControlModeDataMap,
    setTianpengStepPlayDataMap,
    getTianpengNumberRewardOptionMap,
    getTianpengNumberRetainOptionMap,
    isTianpengNumberEnabled,
  }
}
