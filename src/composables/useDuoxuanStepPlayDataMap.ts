import { computed, ref } from 'vue'
import { useUserStore } from '@/stores'
import type {
  PlayControlRetainOption,
  PlayControlRewardOption,
  DuoxuanPlayType,
  DuoxuanStepPlayData,
  DuoxuanStepPlayDataMap,
} from '@/types'

export const useDuoxuanStepPlayDataMap = () => {
  const userStore = useUserStore()

  const duoxuanStepPlayDataMap = ref<DuoxuanStepPlayDataMap>()

  // 目前只會一次取一個多選玩法盤面
  // 所以通常只會啟動一個多選玩法
  const activeDuoxuanPlays = computed(() => {
    return Object.keys(duoxuanStepPlayDataMap.value ?? {}) as DuoxuanPlayType[]
  })

  const duoxuanControlModeDataMap = computed(() => {
    const [mode, type, group] = [
      userStore.userControlMode,
      userStore.userControlType,
      userStore.userControlGroup,
    ]

    if (!mode || !type || !group) return undefined

    return activeDuoxuanPlays.value.reduce<{
      [key in DuoxuanPlayType]?: DuoxuanStepPlayData[typeof mode][typeof type][typeof group]
    }>((acc, play) => {
      return { ...acc, [play]: duoxuanStepPlayDataMap.value?.[play]?.[mode][type][group] }
    }, {})
  })

  const setDuoxuanStepPlayDataMap = (data: DuoxuanStepPlayDataMap) => {
    duoxuanStepPlayDataMap.value = data
  }

  const getDuoxuanNumberRewardOptionMap = (number: string) => {
    return activeDuoxuanPlays.value.reduce<{ [key in DuoxuanPlayType]?: PlayControlRewardOption }>(
      (acc, play) => {
        const numberData = duoxuanControlModeDataMap.value?.[play]?.number[number]
        const hasRewardRate = numberData && 'reward_rate' in numberData
        const rewardRate = hasRewardRate ? numberData.reward_rate : undefined
        return { ...acc, [play]: rewardRate }
      },
      {},
    )
  }

  const getDuoxuanNumberRetainOptionMap = (number: string) => {
    return activeDuoxuanPlays.value.reduce<{ [key in DuoxuanPlayType]?: PlayControlRetainOption }>(
      (acc, play) => {
        const numberData = duoxuanControlModeDataMap.value?.[play]?.number[number]
        const hasRewardRate = numberData && 'reward_rate' in numberData
        const rewardRate = hasRewardRate ? numberData.reward_rate : undefined
        return { ...acc, [play]: rewardRate }
      },
      {},
    )
  }

  const isDuoxuanNumberEnabled = (play: DuoxuanPlayType, number: string) => {
    return duoxuanControlModeDataMap.value?.[play]?.number[number].enabled
  }

  return {
    duoxuanStepPlayDataMap,
    duoxuanControlModeDataMap,
    setDuoxuanStepPlayDataMap,
    getDuoxuanNumberRewardOptionMap,
    getDuoxuanNumberRetainOptionMap,
    isDuoxuanNumberEnabled,
  }
}
