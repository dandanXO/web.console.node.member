import { computed, ref } from 'vue'
import { useAuthStore } from '@/stores'
import type { ZhengmaStepPlayData } from '@/types'

export const useZhengmaStepPlayData = () => {
  const authStore = useAuthStore()

  const zhengmaStepPlayData = ref<ZhengmaStepPlayData>()

  const zhengmaControlModeData = computed(() => {
    const [data, mode, type, group] = [
      zhengmaStepPlayData.value,
      authStore.userControlMode,
      authStore.userControlType,
      authStore.userControlGroup,
    ]

    if (!data || !mode || !type || !group) return undefined
    return data[mode][type][group]
  })

  const getZhengmaShuangmianRewardRateObject = (serial: string, symbol: string) => {
    return zhengmaControlModeData.value?.play?.SHUANGMIAN.serial[serial].set[symbol].reward_rate
  }

  const getZhengmaShuangmianRetainRateObject = (serial: string, symbol: string) => {
    return zhengmaControlModeData.value?.play?.SHUANGMIAN.serial[serial].set[symbol].retain_rate
  }

  return {
    zhengmaStepPlayData,
    zhengmaControlModeData,
    getZhengmaShuangmianRewardRateObject,
    getZhengmaShuangmianRetainRateObject,
  }
}
