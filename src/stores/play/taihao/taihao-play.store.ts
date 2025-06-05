import { computed, readonly, ref } from 'vue'
import { defineStore } from 'pinia'

import { useAuthStore, usePlayStore } from '@/stores'
import { type PlayControlRenderOption, type TaihaoStepPlayData } from '@/types'
import { useSelectedNumbers } from '@/composables'

export const useTaihaoPlayStore = defineStore('taihao-play', () => {
  const authStore = useAuthStore()
  const playStore = usePlayStore()

  const {
    sortedSelectedNumbers,
    selectedNumbersSet,
    toggleSelectedNumber,
    clearSelectedNumbers,
    addSelectedNumbers,
    hasSelectedNumbers,
    // isSameSelectedNumbers,
  } = useSelectedNumbers()

  const taihaoBetAmount = ref(0)

  const updateTaihaoBetAmount = (num: number) => {
    taihaoBetAmount.value = num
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
    taihaoBetAmount: readonly(taihaoBetAmount),
    updateTaihaoBetAmount,
    playStepMap,
    sortedSelectedNumbers,
    selectedNumbersSet,
    toggleSelectedNumber,
    clearSelectedNumbers,
    addSelectedNumbers,
    hasSelectedNumbers,
  }
})
