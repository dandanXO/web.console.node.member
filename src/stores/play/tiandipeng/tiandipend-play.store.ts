import { computed, readonly, ref } from 'vue'
import { defineStore } from 'pinia'

import { usePlayStore, useAuthStore } from '@/stores'
import {
  type PlayControlRetainOption,
  type PlayControlRewardOption,
  type TiandipengPlayType,
  type TiandipengStepPlayData,
  type TiandipengSubPlayType,
} from '@/types'
import { tiandipengPlays } from '@/utils/constants'

export const useTiandipengPlayStore = defineStore('tiandipeng-play', () => {
  const currentTiandipengNavId = ref<TiandipengSubPlayType>('TIANLIANPENG')

  const authStore = useAuthStore()
  const playStore = usePlayStore()

  const isTianLianpeng = computed(() => currentTiandipengNavId.value === 'TIANLIANPENG')

  // 如同連碰一樣需要只選球的類型
  const isTianLianpengLike = computed(() => false) // TODO: 天碰只有特串連碰屬於 LianpengLike UI

  const isTianZhupeng = computed(() => currentTiandipengNavId.value === 'TIANZHUPENG')

  // 如同柱碰一樣需要選柱的類型
  const isTianZhupengLike = computed(() => isTianLianpeng.value || isTianZhupeng.value)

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

  return {
    currentTiandipengNavId: readonly(currentTiandipengNavId),
    isTianLianpeng,
    isTianZhupeng,
    isTianLianpengLike,
    isTianZhupengLike,
    getTiandipengNumberRewardOptionMap,
    getTiandipengNumberRetainOptionMap,
    isTiandipengNumberEnabled,
    updateTiandipengNavId,
  }
})
