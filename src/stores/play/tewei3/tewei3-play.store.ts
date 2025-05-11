import { computed, ref, readonly } from 'vue'
import { defineStore } from 'pinia'

import { useAuthStore, usePlayStore } from '@/stores'
import { type PlayControlRenderOption, type TaihaoStepPlayData } from '@/types'

export const useTewei3PlayStore = defineStore('tewei3-play', () => {
  const authStore = useAuthStore()
  const playStore = usePlayStore()

  const tewei3BetAmount = ref(0)

  const updateTewei3BetAmount = (num: number) => {
    tewei3BetAmount.value = num
  }

  const playStepMap = computed(() => {
    if (!authStore.userControlMode || !authStore.userControlType || !authStore.userControlGroup) {
      return {}
    }

    const currentPlayStep = playStore.currentStepData?.data.option.play[
      playStore.currentMainPlayId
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
    tewei3BetAmount: readonly(tewei3BetAmount),
    updateTewei3BetAmount,
    playStepMap,
  }
})
