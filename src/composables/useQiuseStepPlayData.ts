import { computed, ref } from 'vue'
import BigNumber from 'bignumber.js'
import { useAuthStore } from '@/stores'
import {
  QiuseColors,
  QiuseTypes,
  QiusePickType,
  type QiuseStepPlayData,
  type QiuseIndex,
} from '@/types'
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
    return data[mode][type][group].serial
  })

  const getQiuseNumberGeneralRewardRateObject = (number: string, symbol: string) => {
    const index = `general_${number}` as QiuseIndex
    return qiuseControlModeData.value?.[index].set[symbol].reward_rate
  }

  const getQiuseNumberSpecialRewardRateObject = (symbol: string) => {
    return qiuseControlModeData.value?.special_1.set[symbol].reward_rate
  }

  const getQiuseNumberGeneralRetainRateObject = (number: string, symbol: string) => {
    const index = `general_${number}` as QiuseIndex
    return qiuseControlModeData.value?.[index].set[symbol].retain_rate
  }

  const getQiuseNumberSpecialRetainRateObject = (symbol: string) => {
    return qiuseControlModeData.value?.special_1.set[symbol].retain_rate
  }

  const getQiuseOddsObject = (params: {
    color: QiuseColors
    betType: QiuseTypes
    tabIndex: string | number
    pickType: QiusePickType
    isOddsMode: boolean
  }): { changeBn: BigNumber; odds: string } => {
    const { color, betType, tabIndex, pickType, isOddsMode } = params

    if (!qiuseControlModeData.value)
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
        ? getQiuseNumberSpecialRewardRateObject(fullSymbol)
        : getQiuseNumberSpecialRetainRateObject(fullSymbol)
      : isOddsMode
        ? getQiuseNumberGeneralRewardRateObject(tabIndex.toString(), fullSymbol)
        : getQiuseNumberGeneralRetainRateObject(tabIndex.toString(), fullSymbol)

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
    getQiuseOddsObject,
  }
}
