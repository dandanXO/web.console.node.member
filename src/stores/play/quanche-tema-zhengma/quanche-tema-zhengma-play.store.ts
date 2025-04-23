import { computed } from 'vue'
import { defineStore } from 'pinia'

import {
  type QuancheTemaPlayData,
  type PlayControlRenderOption,
  type ZhengmaStepPlayData,
} from '@/types'
import { useAuthStore, useGameStore, usePlayStore } from '@/stores'

export const useQuancheTemaZhengmaPlayStore = defineStore('quanche-tema-zhengma-play', () => {
  const authStore = useAuthStore()
  const gameStore = useGameStore()
  const playStore = usePlayStore()

  const createPlayControlMap = (data: Record<string, any>) => {
    if (!data) return {}

    return Object.entries(data).reduce(
      (acc: Record<string, PlayControlRenderOption>, [key, value]) => {
        acc[key] = {
          ...value,
          number: key,
        }
        return acc
      },
      {},
    )
  }

  const playStepMap = computed<Record<string, PlayControlRenderOption | undefined>>(() => {
    if (!authStore.userControlMode || !authStore.userControlType || !authStore.userControlGroup) {
      return {}
    }

    if (gameStore.currentPlayId === 'QUANCHE' || gameStore.currentPlayId === 'TEMA') {
      const currentPlayStep = playStore.currentStepData?.data.option.play[
        gameStore.currentPlayId
      ] as QuancheTemaPlayData

      const currentModePlayStep =
        currentPlayStep?.[authStore.userControlMode][authStore.userControlType][
          authStore.userControlGroup
        ].number

      if (!currentModePlayStep) return {}

      return createPlayControlMap(currentModePlayStep)
    } else if (gameStore.currentPlayId === 'ZHENGMA') {
      const currentPlayStep = playStore.currentStepData?.data.option.play[
        gameStore.currentPlayId
      ] as ZhengmaStepPlayData

      const currentModePlayStep =
        currentPlayStep?.[authStore.userControlMode][authStore.userControlType][
          authStore.userControlGroup
        ].serial[gameStore.zhengmaBallIndex].number

      if (!currentModePlayStep) return {}

      const res = createPlayControlMap(currentModePlayStep)

      return res
    }

    return {}
  })

  return { playStepMap }
})
