import BigNumber from 'bignumber.js'

import {
  QiuseTypes,
  type Slip,
  type MainPlayType,
  type Order,
  type TestBetError,
  type TestBetErrorItem,
  type DetailPlayType,
} from '@/types'
import { padLeadingZero } from '@/utils/numbers'
import { qiuseBetTypeToSymbolMap } from '@/utils/constants'

export const generateQuancheTemaZhengmaSlips = ({
  isOddsMode,
  playId,
  serial,
  betsMap,
}: {
  isOddsMode: boolean
  playId: MainPlayType
  serial: string
  betsMap: Map<string, number>
}): Slip[] => {
  const slips: Slip[] = []

  if (isOddsMode) {
    if (betsMap?.size === 0) return slips

    betsMap.forEach((unit, number) => {
      if (BigNumber(unit).gt(0)) {
        const slipBaseData = {
          number: padLeadingZero(number, 2),
          amount: String(unit),
        }

        let slipData
        if (playId === 'ZHENGMA') {
          slipData = {
            ...slipBaseData,
            serial,
          }
        } else {
          slipData = slipBaseData
        }

        slips.push({ data: slipData })
      }
    })
  } else {
    if (betsMap?.size === 0) return slips

    betsMap.forEach((unit, number) => {
      if (BigNumber(unit).gt(0)) {
        const slipBaseData = {
          number: padLeadingZero(number, 2),
          unit: String(unit),
        }

        const slipData =
          playId === 'ZHENGMA'
            ? {
                ...slipBaseData,
                serial,
              }
            : slipBaseData

        slips.push({ data: slipData })
      }
    })
  }

  return slips
}

export const generateQiuseSlips = ({
  isOddsMode,
  serial = 0,
  betsMap,
}: {
  isOddsMode: boolean
  serial: number
  betsMap: Map<string, number>
}) => {
  const slips: Slip[] = []

  if (isOddsMode) {
    if (betsMap.size === 0) return slips

    betsMap.forEach((unit, betTypeKey) => {
      if (!BigNumber(unit).gt(0)) return

      const [color, betType] = betTypeKey.split('-')
      const baseSymbol = color.toUpperCase()[0]
      const suffix = qiuseBetTypeToSymbolMap[betType as QiuseTypes] || ''
      const symbol = `${baseSymbol}${suffix}`

      slips.push({
        data: {
          serial: serial === 0 ? 'special_1' : `general_${serial}`,
          amount: unit.toString(),
          symbol,
        },
      })
    })
  } else {
    // TODO: 成本盤 slips
  }

  return slips
}

export const generateShuangmianSlips = ({
  isOddsMode,
  playId,
  serial,
  betsMap,
}: {
  isOddsMode: boolean
  playId: MainPlayType
  serial: string
  betsMap: Map<string, number>
}) => {
  const slips: Slip[] = []

  if (isOddsMode) {
    if (betsMap.size === 0) return slips

    betsMap.forEach((unit, symbol) => {
      if (BigNumber(unit).gt(0)) {
        const slipBaseData = {
          symbol,
          amount: String(unit),
        }

        const slipData =
          playId === 'ZHENGMA'
            ? {
                ...slipBaseData,
                serial,
              }
            : slipBaseData

        slips.push({
          data: slipData,
        })
      }
    })
  } else {
    // TODO: 成本盤 slips
  }

  return slips
}

export const generateTaihaoTewei3Slips = ({
  isOddsMode,
  betsMap,
}: {
  isOddsMode: boolean
  betsMap: Map<string, number>
}) => {
  const slips: Slip[] = []

  if (isOddsMode) {
    if (betsMap.size === 0) return slips

    betsMap.forEach((unit, number) => {
      if (BigNumber(unit).gt(0)) {
        slips.push({
          data: {
            amount: String(unit),
            symbol: padLeadingZero(number, 2),
          },
        })
      }
    })
  } else {
    // TODO: 成本盤 slips
  }

  return slips
}

export const generateDanmaTestBetErrors = (
  playId: MainPlayType,
  orders: Order[],
): TestBetError[] => {
  const numberErrorMap = new Map<number, TestBetErrorItem[]>()
  const symbolErrorMap = new Map<number, TestBetErrorItem[]>()

  orders.forEach((order) => {
    order.slips.forEach((slip) => {
      if (slip.error) {
        const errorCode = slip.error.code
        const existingNumbers = numberErrorMap.get(errorCode) || []
        const existingSymbols = symbolErrorMap.get(errorCode) || []
        slip.data?.data?.number &&
          numberErrorMap.set(errorCode, [
            ...existingNumbers,
            { number: slip.data.data.number, play_id: order.play_id as DetailPlayType },
          ])
        slip.data?.data?.symbol &&
          symbolErrorMap.set(errorCode, [
            ...existingSymbols,
            { symbol: slip.data.data.symbol, play_id: order.play_id as DetailPlayType },
          ])
      }
    })
  })

  if (numberErrorMap.size > 0) {
    return Array.from(numberErrorMap.entries()).map(([code, numbers]) => ({
      code,
      numbers: numbers.sort((a, b) => (a.number || '').localeCompare(b.number || '')),
      symbols: [],
      playId,
    }))
  }

  if (symbolErrorMap.size > 0) {
    return Array.from(symbolErrorMap.entries()).map(([code, symbols]) => ({
      code,
      numbers: [],
      symbols: symbols.sort((a, b) => (a.symbol?.length || 0) - (b.symbol?.length || 0)),
      playId,
    }))
  }

  return []
}

export const generateQiuseTestBetErrors = (
  playId: MainPlayType,
  orders: Order[],
): TestBetError[] => {
  const errorMap = new Map<number, TestBetErrorItem[]>()

  orders.forEach((order) => {
    order.slips.forEach((slip) => {
      if (slip.error) {
        const errorCode = slip.error.code
        const existingErrors = errorMap.get(errorCode) || []
        slip.data?.data?.symbol &&
          errorMap.set(errorCode, [
            ...existingErrors,
            {
              symbol: slip.data.data.symbol || '',
              play_id: order.play_id as DetailPlayType,
            },
          ])
      }
    })
  })

  return Array.from(errorMap.entries()).map(([code, errorInfo]) => ({
    code,
    symbols: errorInfo.sort(),
    numbers: [],
    playId,
  }))
}
