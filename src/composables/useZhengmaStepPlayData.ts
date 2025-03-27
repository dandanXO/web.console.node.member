import { computed, ref } from 'vue'
import { useUserStore } from '@/stores'
import type { ZhengmaStepPlayData } from '@/types'

export const useZhengmaStepPlayData = () => {
  const userStore = useUserStore()

  const zhengmaStepPlayData = ref<ZhengmaStepPlayData>()

  const zhengmaControlModeData = computed(() => {
    const [data, mode, type, group] = [
      zhengmaStepPlayData.value,
      userStore.userControlMode,
      userStore.userControlType,
      userStore.userControlGroup,
    ]

    if (!data || !mode || !type || !group) return undefined
    return data[mode][type][group]
  })

  const setZhengmaStepPlayData = (data: ZhengmaStepPlayData) => {
    zhengmaStepPlayData.value = data
  }

  const isZhengmaNumberEnabled = (serial: string, number: string) => {
    return zhengmaControlModeData.value?.serial[serial].number[number].enabled
  }

  const getZhengmaNumberRewardRateObject = (serial: string, number: string) => {
    return zhengmaControlModeData.value?.serial[serial].number[number].reward_rate
  }

  const getZhengmaNumberRetainRateObject = (serial: string, number: string) => {
    return zhengmaControlModeData.value?.serial[serial].number[number].retain_rate
  }

  const getZhengmaShuangmianRewardRateObject = (serial: string, symbol: string) => {
    return zhengmaControlModeData.value?.play?.SHUANGMIAN.serial[serial].set[symbol].reward_rate
  }

  const getZhengmaShuangmianRetainRateObject = (serial: string, symbol: string) => {
    return zhengmaControlModeData.value?.play?.SHUANGMIAN.serial[serial].set[symbol].retain_rate
  }

  return {
    zhengmaStepPlayData,
    zhengmaControlModeData,
    setZhengmaStepPlayData,
    isZhengmaNumberEnabled,
    getZhengmaNumberRewardRateObject,
    getZhengmaNumberRetainRateObject,
    getZhengmaShuangmianRewardRateObject,
    getZhengmaShuangmianRetainRateObject,
  }
}
