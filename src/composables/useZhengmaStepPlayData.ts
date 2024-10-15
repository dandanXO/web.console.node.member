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

  const setZhengmaStepPlayData = (data: ZhengmaStepPlayData) => {
    zhengmaStepPlayData.value = data
  }

  const isZhengmaNumberEnabled = (serial: string, number: string) => {
    return zhengmaStepPlayData.value?.CF0.serial[serial].number[number].enabled
  }

  const getZhengmaNumberRewardRateObject = (serial: string, number: string) => {
    return zhengmaControlModeData.value?.serial[serial].number[number].reward_rate
  }

  const getZhengmaNumberRetainRateObject = (serial: string, number: string) => {
    return zhengmaControlModeData.value?.serial[serial].number[number].reward_rate
  }

  return {
    zhengmaStepPlayData,
    zhengmaControlModeData,
    setZhengmaStepPlayData,
    isZhengmaNumberEnabled,
    getZhengmaNumberRewardRateObject,
    getZhengmaNumberRetainRateObject,
  }
}
