import { computed, ref } from 'vue'
import BigNumber from 'bignumber.js'
import { useAuthStore } from '@/stores'
import { QiuseColors, QiuseTypes, QiusePickType, type QiuseStepPlayData } from '@/types'
import { qiuseBetTypeToSymbolMap } from '@/utils/constants'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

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

  const getQiuseNumberGeneralRewardRateObject = (number: string, symbol: string) => {
    return qiuseControlModeData.value?.general[number].set.find((item) => item.symbol === symbol)
      ?.reward_rate
  }

  const getQiuseNumberSpecialRewardRateObject = (symbol: string) => {
    // special only has "1" set
    return qiuseControlModeData.value?.special['1'].set.find((item) => item.symbol === symbol)
      ?.reward_rate
  }

  const getQiuseNumberGeneralRetainRateObject = (number: string, symbol: string) => {
    return qiuseControlModeData.value?.general[number].set.find((item) => item.symbol === symbol)
      ?.retain_rate
  }

  const getQiuseNumberSpecialRetainRateObject = (symbol: string) => {
    return qiuseControlModeData.value?.special['1'].set.find((item) => item.symbol === symbol)
      ?.retain_rate
  }

  const getQiuseOdds = (params: {
    color: QiuseColors
    betType: QiuseTypes
    tabIndex: string | number
    pickType: QiusePickType
    isOddsGame: boolean
  }) => {
    const { color, betType, tabIndex, pickType, isOddsGame } = params

    if (!qiuseControlModeData.value) return ''

    const baseSymbol = color.toUpperCase()[0]
    const suffix = qiuseBetTypeToSymbolMap[betType] || ''
    const fullSymbol = `${baseSymbol}${suffix}`

    const isSpecial = pickType === QiusePickType.special

    const rateObject = isSpecial
      ? isOddsGame
        ? getQiuseNumberSpecialRewardRateObject(fullSymbol)
        : getQiuseNumberSpecialRetainRateObject(fullSymbol)
      : isOddsGame
        ? getQiuseNumberGeneralRewardRateObject(tabIndex.toString(), fullSymbol)
        : getQiuseNumberGeneralRetainRateObject(tabIndex.toString(), fullSymbol)

    if (!rateObject) return ''

    const { base, change0, change1 } = rateObject
    return toFixedWithoutTrailingZero(new BigNumber(base).plus(change0).plus(change1).toString(), 2)
  }

  const setQiuseStepPlayData = (data: QiuseStepPlayData) => {
    qiuseStepPlayData.value = data
  }

  return {
    qiuseStepPlayData,
    qiuseControlModeData,
    setQiuseStepPlayData,
    getQiuseNumberGeneralRewardRateObject,
    getQiuseNumberSpecialRewardRateObject,
    getQiuseNumberGeneralRetainRateObject,
    getQiuseNumberSpecialRetainRateObject,
    getQiuseOdds,
  }
}
