import { computed, ref } from 'vue'
import { useUserStore } from '@/stores'
import { tiandipengPlays } from '@/utils/constants'
import type {
  PlayControlRetainOption,
  PlayControlRewardOption,
  TiandipengPlayType,
  TiandipengStepPlayData,
  TiandipengStepPlayDataMap,
} from '@/types'

export const useTiandipengStepPlayDataMap = () => {
  const userStore = useUserStore()

  const tiandipengStepPlayDataMap = ref<TiandipengStepPlayDataMap>()

  const tiandipengControlModeDataMap = computed(() => {
    const [mode, type, group] = [
      userStore.userControlMode,
      userStore.userControlType,
      userStore.userControlGroup,
    ]

    if (!mode || !type || !group) return undefined

    return tiandipengPlays.reduce<{
      [key in TiandipengPlayType]?: TiandipengStepPlayData[typeof mode][typeof type][typeof group]
    }>((acc, play) => {
      return { ...acc, [play]: tiandipengStepPlayDataMap.value?.[play]?.[mode][type][group] }
    }, {})
  })

  const setTiandipengStepPlayDataMap = (data: TiandipengStepPlayDataMap) => {
    tiandipengStepPlayDataMap.value = data
  }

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

  return {
    tiandipengStepPlayDataMap,
    tiandipengControlModeDataMap,
    setTiandipengStepPlayDataMap,
    getTiandipengNumberRewardOptionMap,
    getTiandipengNumberRetainOptionMap,
    isTiandipengNumberEnabled,
  }
}
