import { computed, readonly, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import BigNumber from 'bignumber.js'

import {
  QiuseColors,
  QiuseTypes,
  QiusePickType,
  type QiuseStepPlayData,
  type QiuseIndex,
} from '@/types'
import { usePlayStore, useAuthStore, useGameStore } from '@/stores'
import { qiuseBetTypeToSymbolMap } from '@/utils/constants'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'
import { useSelectedSymbols } from '@/composables'
import { getValidRateChangeBn } from '@/utils/rate'

export const useQiusePlayStore = defineStore('qiuse-play', () => {
  const ballIndex = ref(0)

  const authStore = useAuthStore()
  const playStore = usePlayStore()
  const gameStore = useGameStore()

  const { selectedSymbolsSet, sortedSelectedSymbols, toggleSelectedSymbol, clearSelectedSymbols } =
    useSelectedSymbols()

  const currentModePlayStep = computed(() => {
    if (!authStore.userControlMode || !authStore.userControlType || !authStore.userControlGroup) {
      return
    }

    const currentPlayStep = playStore.currentStepData?.data.option.play[
      playStore.currentMainPlayId
    ] as QiuseStepPlayData

    return currentPlayStep?.[authStore.userControlMode][authStore.userControlType][
      authStore.userControlGroup
    ].serial
  })

  const updateBallIndex = (index: number) => {
    ballIndex.value = index
  }

  const getWsGeneralIndex = (serial: string | number): string => {
    const specialBallsCount = gameStore.specialBallsCount
    const serialNum = Number(serial)
    return specialBallsCount > 0 ? String(serialNum) : String(serialNum + 1)
  }

  const getGeneralRewardRateObject = (serial: string | number, symbol: string) => {
    const wsIndex = getWsGeneralIndex(serial)
    const generalIndex = `general_${wsIndex}` as QiuseIndex
    return currentModePlayStep.value?.[generalIndex]?.set?.[symbol]?.reward_rate
  }

  const getSpecialRewardRateObject = (symbol: string) => {
    return currentModePlayStep.value?.special_1?.set?.[symbol]?.reward_rate
  }

  const getGeneralRetainRateObject = (serial: string | number, symbol: string) => {
    const wsIndex = getWsGeneralIndex(serial)
    const generalIndex = `general_${wsIndex}` as QiuseIndex
    return currentModePlayStep.value?.[generalIndex]?.set?.[symbol]?.retain_rate
  }

  const getSpecialRetainRateObject = (symbol: string) => {
    return currentModePlayStep.value?.special_1?.set?.[symbol]?.retain_rate
  }

  const checkQiuseSymbolEnabled = ({
    color,
    betType,
    pickType,
    serial,
  }: {
    color: QiuseColors
    betType: QiuseTypes
    pickType: QiusePickType
    serial: string
  }) => {
    const baseSymbol = color.toUpperCase()[0]
    const suffix = qiuseBetTypeToSymbolMap[betType] || ''
    const fullSymbol = `${baseSymbol}${suffix}`
    const isSpecial = pickType === QiusePickType.special

    if (isSpecial) {
      return currentModePlayStep.value?.special_1?.set?.[fullSymbol]?.enabled || false
    } else {
      const wsIndex = getWsGeneralIndex(serial)
      const generalIndex = `general_${wsIndex}` as QiuseIndex
      return currentModePlayStep.value?.[generalIndex]?.set?.[fullSymbol]?.enabled || false
    }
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
    const validChangeBn = getValidRateChangeBn(rateObject)

    return {
      changeBn: validChangeBn, // for rate color
      odds: toFixedWithoutTrailingZero(new BigNumber(base).plus(changeBn).toString(), 2),
    }
  }

  watch(
    () => playStore.currentMainPlayId,
    () => {
      clearSelectedSymbols()
    },
  )

  watch(ballIndex, () => {
    if (playStore.currentMainPlayId === 'QIUSE') {
      clearSelectedSymbols()
    }
  })

  return {
    ballIndex: readonly(ballIndex),
    updateBallIndex,
    getGeneralRewardRateObject,
    getSpecialRewardRateObject,
    getGeneralRetainRateObject,
    getSpecialRetainRateObject,
    getQiuseOddsObject,
    checkQiuseSymbolEnabled,
    selectedSymbolsSet,
    sortedSelectedSymbols,
    toggleSelectedSymbol,
    clearSelectedSymbols,
  }
})
