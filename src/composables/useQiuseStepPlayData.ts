import { computed, ref } from 'vue'
import { useAuthStore } from '@/stores'
import type { QiuseStepPlayData } from '@/types'

export const useQiuseStepPlayData = () => {
  const authStore = useAuthStore()

  const qiuseStepPlayData = ref<QiuseStepPlayData>()

  const qiuseControlModeData = computed(() => {
    const [data, mode, type, group] = [
      qiuseStepPlayData.value,
      authStore.userControlMode,
      authStore.userControlType,
      authStore.userControlGroup,
    ]

    if (!data || !mode || !type || !group) return undefined
    return data[mode][type][group]
  })

  const setQiuseStepPlayData = (data: QiuseStepPlayData) => {
    qiuseStepPlayData.value = data
  }

  const getQiuseNumberGeneralRewardRateObject = (number: string, symbol: string) => {
    return qiuseControlModeData.value?.general.serial[number].set.find(
      (item) => item.symbol === symbol,
    )?.reward_rate
  }

  const getQiuseNumberSpecialRewardRateObject = (symbol: string) => {
    // special only has "1" set
    console.log('qiuseControlModeData', qiuseControlModeData.value)
    return qiuseControlModeData.value?.special.serial['1'].set.find(
      (item) => item.symbol === symbol,
    )?.reward_rate
  }

  const getQiuseNumberGeneralRetainRateObject = (number: string, symbol: string) => {
    return qiuseControlModeData.value?.general.serial[number].set.find(
      (item) => item.symbol === symbol,
    )?.retain_rate
  }

  const getQiuseNumberSpecialRetainRateObject = (symbol: string) => {
    return qiuseControlModeData.value?.special.serial['1'].set.find(
      (item) => item.symbol === symbol,
    )?.retain_rate
  }

  return {
    qiuseStepPlayData,
    qiuseControlModeData,
    setQiuseStepPlayData,
    getQiuseNumberGeneralRewardRateObject,
    getQiuseNumberSpecialRewardRateObject,
    getQiuseNumberGeneralRetainRateObject,
    getQiuseNumberSpecialRetainRateObject,
  }
}
