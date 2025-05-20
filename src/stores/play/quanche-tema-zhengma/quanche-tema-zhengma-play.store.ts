import { computed, readonly, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import BigNumber from 'bignumber.js'

import {
  type QuancheTemaPlayData,
  type PlayControlRenderOption,
  type ZhengmaStepPlayData,
} from '@/types'
import { useAuthStore, usePlayStore } from '@/stores'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'
import { useSelectedNumbers, useSelectedSymbols } from '@/composables'

export const useQuancheTemaZhengmaPlayStore = defineStore('quanche-tema-zhengma-play', () => {
  const zhengmaBallIndex = ref<string>('1')

  const authStore = useAuthStore()
  const playStore = usePlayStore()

  const {
    selectedNumbersSet,
    sortedSelectedNumbers,
    toggleSelectedNumber,
    isSameSelectedNumbers,
    clearSelectedNumbers,
    addSelectedNumbers,
  } = useSelectedNumbers()

  const { selectedSymbolsSet, sortedSelectedSymbols, toggleSelectedSymbol, clearSelectedSymbols } =
    useSelectedSymbols()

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

    if (playStore.currentMainPlayId === 'QUANCHE' || playStore.currentMainPlayId === 'TEMA') {
      const currentPlayStep = playStore.currentStepData?.data.option.play[
        playStore.currentMainPlayId
      ] as QuancheTemaPlayData

      const currentModePlayStep =
        currentPlayStep?.[authStore.userControlMode][authStore.userControlType][
          authStore.userControlGroup
        ].number

      if (!currentModePlayStep) return {}

      return createPlayControlMap(currentModePlayStep)
    } else if (playStore.currentMainPlayId === 'ZHENGMA') {
      const currentPlayStep = playStore.currentStepData?.data.option.play[
        playStore.currentMainPlayId
      ] as ZhengmaStepPlayData

      const currentModePlayStep =
        currentPlayStep?.[authStore.userControlMode][authStore.userControlType][
          authStore.userControlGroup
        ].serial[zhengmaBallIndex.value].number

      if (!currentModePlayStep) return {}

      const res = createPlayControlMap(currentModePlayStep)

      return res
    }

    return {}
  })

  const shuangMianPlayStepMap = computed<Record<string, PlayControlRenderOption | undefined>>(
    () => {
      if (!authStore.userControlMode || !authStore.userControlType || !authStore.userControlGroup) {
        return {}
      }

      if (playStore.currentMainPlayId === 'QUANCHE' || playStore.currentMainPlayId === 'TEMA') {
        const currentPlayStep = playStore.currentStepData?.data.option.play[
          playStore.currentMainPlayId
        ] as QuancheTemaPlayData

        const currentModePlayStep =
          currentPlayStep?.[authStore.userControlMode][authStore.userControlType][
            authStore.userControlGroup
          ].play?.SHUANGMIAN.set

        if (!currentModePlayStep) return {}

        return createPlayControlMap(currentModePlayStep)
      } else if (playStore.currentMainPlayId === 'ZHENGMA') {
        const currentPlayStep = playStore.currentStepData?.data.option.play[
          playStore.currentMainPlayId
        ] as ZhengmaStepPlayData

        const currentModePlayStep =
          currentPlayStep?.[authStore.userControlMode][authStore.userControlType][
            authStore.userControlGroup
          ].serial[zhengmaBallIndex.value].play?.SHUANGMIAN.set

        if (!currentModePlayStep) return {}

        const res = createPlayControlMap(currentModePlayStep)

        return res
      }

      return {}
    },
  )

  const getShuangmianRewardRateObj = (symbol: string) => {
    return shuangMianPlayStepMap.value?.[symbol]?.reward_rate
  }

  const getShuangmianRetainRateObj = (symbol: string) => {
    return shuangMianPlayStepMap.value?.[symbol]?.retain_rate
  }

  const calculateRate = (
    rateObj: { base: string; change0: string; change1: string } | undefined,
  ) => {
    if (!rateObj) return ''

    const { base, change0, change1 } = rateObj
    const baseBn = new BigNumber(base)
    const changeBn0 = new BigNumber(change0)
    const changeBn1 = new BigNumber(change1)

    return baseBn.plus(changeBn0).plus(changeBn1).toString()
  }

  const getShuangmianChangeRate = (symbol: string): BigNumber => {
    const rate = authStore.isOddsMode
      ? getShuangmianRewardRateObj(symbol)
      : getShuangmianRetainRateObj(symbol)

    if (!rate) return new BigNumber(0)

    const { change0, change1 } = rate

    const changeBn0 = new BigNumber(change0)
    const changeBn1 = new BigNumber(change1)
    const changeBn = changeBn0.plus(changeBn1)

    return changeBn
  }

  const getShuangmianRate = (symbol: string) => {
    return authStore.isOddsMode
      ? calculateRate(getShuangmianRewardRateObj(symbol))
      : calculateRate(getShuangmianRetainRateObj(symbol))
  }

  const getShuangmianRateDisplay = (symbol: string) => {
    const rate = getShuangmianRate(symbol)
    return toFixedWithoutTrailingZero(rate, 2) || '-'
  }

  const updateZhengmaBallIndex = (index: string) => {
    zhengmaBallIndex.value = index
  }

  watch(
    () => playStore.currentMainPlayId,
    () => {
      updateZhengmaBallIndex('1')
      clearSelectedNumbers()
      clearSelectedSymbols()
    },
  )

  watch(zhengmaBallIndex, () => {
    if (playStore.currentMainPlayId === 'ZHENGMA') {
      clearSelectedNumbers()
      clearSelectedSymbols()
    }
  })

  return {
    zhengmaBallIndex: readonly(zhengmaBallIndex),
    playStepMap,
    shuangMianPlayStepMap,
    getShuangmianRewardRateObj,
    getShuangmianRetainRateObj,
    getShuangmianRateDisplay,
    getShuangmianChangeRate,
    updateZhengmaBallIndex,
    selectedNumbersSet,
    sortedSelectedNumbers,
    toggleSelectedNumber,
    isSameSelectedNumbers,
    clearSelectedNumbers,
    addSelectedNumbers,
    selectedSymbolsSet,
    sortedSelectedSymbols,
    toggleSelectedSymbol,
    clearSelectedSymbols,
  }
})
