import { ref } from 'vue'
import type { ZhengmaStepPlayData } from '@/types'

export const useZhengmaStepPlayData = () => {
  const zhengmaStepPlayData = ref<ZhengmaStepPlayData>()

  const isZhengmaNumberEnabled = (serial: string, number: string) => {
    return zhengmaStepPlayData.value?.CF0.serial[serial].number[number].enabled
  }

  return {
    zhengmaStepPlayData,
    isZhengmaNumberEnabled,
  }
}
