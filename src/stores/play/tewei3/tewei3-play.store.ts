import { computed } from 'vue'
import { defineStore } from 'pinia'

import { useAuthStore, useGameStore, usePlayStore } from '@/stores'
import { type PlayControlRenderOption, type TaihaoStepPlayData } from '@/types'

export const useTewei3PlayStore = defineStore('tewei3-play', () => {
  const authStore = useAuthStore()
  const gameStore = useGameStore()
  const playStore = usePlayStore()

  const playStepMap = computed(() => {
    if (!authStore.userControlMode || !authStore.userControlType || !authStore.userControlGroup) {
      return {}
    }

    const currentPlayStep = playStore.currentStepData?.data.option.play[
      gameStore.currentPlayId
    ] as TaihaoStepPlayData
    const currentModePlayStep =
      currentPlayStep?.[authStore.userControlMode][authStore.userControlType][
        authStore.userControlGroup
      ]?.set

    if (!currentModePlayStep) return {}

    return Object.entries(currentModePlayStep).reduce(
      (acc: Record<string, PlayControlRenderOption>, [key, value]) => {
        acc[key] = {
          ...value,
          number: key,
        }
        return acc
      },
      {},
    )
  })

  return {
    playStepMap,
  }
})
