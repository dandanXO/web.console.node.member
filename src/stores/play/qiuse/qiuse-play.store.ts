import { computed } from 'vue'
import { defineStore } from 'pinia'
import BigNumber from 'bignumber.js'

import {
  QiuseColors,
  QiuseTypes,
  QiusePickType,
  type QiuseStepPlayData,
  type QiuseIndex,
} from '@/types'
import { usePlayStore, useGameStore, useAuthStore } from '@/stores'
import { qiuseBetTypeToSymbolMap } from '@/utils/constants'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

export const useQiusePlayStore = defineStore('qiuse-play', () => {
  const authStore = useAuthStore()
  const gameStore = useGameStore()
  const playStore = usePlayStore()

  const currentModePlayStep = computed(() => {
    if (!authStore.userControlMode || !authStore.userControlType || !authStore.userControlGroup) {
      return
    }

    const currentPlayStep = playStore.currentStepData?.data.option.play[
      gameStore.currentPlayId
    ] as QiuseStepPlayData

    return currentPlayStep?.[authStore.userControlMode][authStore.userControlType][
      authStore.userControlGroup
    ].serial
  })

  const getGeneralRewardRateObject = (serial: string, symbol: string) => {
    const index = `general_${serial}` as QiuseIndex
    return currentModePlayStep.value?.[index].set[symbol].reward_rate
  }

  const getSpecialRewardRateObject = (symbol: string) => {
    return currentModePlayStep.value?.special_1.set[symbol].reward_rate
  }

  const getGeneralRetainRateObject = (serial: string, symbol: string) => {
    const index = `general_${serial}` as QiuseIndex
    return currentModePlayStep.value?.[index].set[symbol].retain_rate
  }

  const getSpecialRetainRateObject = (symbol: string) => {
    return currentModePlayStep.value?.special_1.set[symbol].retain_rate
  }

  const getQiuseOddsObject = (params: {
    color: QiuseColors
    betType: QiuseTypes
    tabIndex: string | number
    pickType: QiusePickType
    isOddsMode: boolean
  }): { changeBn: BigNumber; odds: string } => {
    const { color, betType, tabIndex, pickType, isOddsMode } = params

    if (!currentModePlayStep.value)
      return {
        changeBn: new BigNumber(0),
        odds: '',
      }

    const baseSymbol = color.toUpperCase()[0]
    const suffix = qiuseBetTypeToSymbolMap[betType] || ''
    const fullSymbol = `${baseSymbol}${suffix}`

    const isSpecial = pickType === QiusePickType.special

    const rateObject = isSpecial
      ? isOddsMode
        ? getSpecialRewardRateObject(fullSymbol)
        : getSpecialRetainRateObject(fullSymbol)
      : isOddsMode
        ? getGeneralRewardRateObject(tabIndex.toString(), fullSymbol)
        : getGeneralRetainRateObject(tabIndex.toString(), fullSymbol)

    if (!rateObject)
      return {
        changeBn: new BigNumber(0),
        odds: '',
      }

    const { base, change0, change1 } = rateObject
    const changeBn0 = new BigNumber(change0 || '0')
    const changeBn1 = new BigNumber(change1 || '0')
    const changeBn = changeBn0.plus(changeBn1)

    return {
      changeBn,
      odds: toFixedWithoutTrailingZero(new BigNumber(base).plus(changeBn).toString(), 2),
    }
  }

  return {
    getGeneralRewardRateObject,
    getSpecialRewardRateObject,
    getGeneralRetainRateObject,
    getSpecialRetainRateObject,
    getQiuseOddsObject,
  }
})
