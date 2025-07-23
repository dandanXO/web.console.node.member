import BigNumber from 'bignumber.js'

import {
  QiuseTypes,
  type Slip,
  type MainPlayType,
  type Order,
  type TestBetError,
  type TestBetErrorItem,
  type DetailPlayType,
  type TestBetConfirmSlip,
  type TestBetConfirmSlipInfo,
  type XingpengReqOrder,
  type DuoxuanReqOrder,
  type DuoxuanReqSlip,
  type DuoxuanPlayType,
} from '@/types'
import { padLeadingZero } from '@/utils/numbers'
import { qiuseBetTypeToSymbolMap, DUOXUAN_DUOZU_NUMS } from '@/utils/constants'
import { isPlayTypeWithSymbol, isTaihaoTewei3 } from '@/utils/play'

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
  specialBallsCount = 0,
}: {
  isOddsMode: boolean
  serial: number
  betsMap: Map<string, number>
  specialBallsCount?: number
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

      // Dynamic serial mapping based on special balls count
      let serialKey: string
      if (specialBallsCount > 0) {
        // When there are special balls: serial 0 = special_1, serial 1+ = general_1+
        serialKey = serial === 0 ? 'special_1' : `general_${serial}`
      } else {
        // When no special balls: serial 0+ = general_1+
        serialKey = `general_${serial + 1}`
      }

      slips.push({
        data: {
          serial: serialKey,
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

export const generateTaihaoSlips = ({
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

export const generateTewei3Slips = ({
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
            symbol: padLeadingZero(number, 3),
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
      playId,
    }))
  }

  if (symbolErrorMap.size > 0) {
    return Array.from(symbolErrorMap.entries()).map(([code, symbols]) => ({
      code,
      symbols: symbols.sort((a, b) => (a.symbol?.length || 0) - (b.symbol?.length || 0)),
      playId,
    }))
  }

  return []
}

const generateXingpengSlips = (params: { sets: string[][]; amount: number }) => {
  return [
    {
      data: {
        sets: params.sets,
        amount: String(params.amount),
      },
    },
  ]
}

const generateLianpengOrders = (params: {
  gameId: string
  spanId: string
  amountBetsMap: Map<string, number>
  lianpengPlayIdMap: Record<string, string>
  numbers: number[]
}) => {
  const orders: XingpengReqOrder[] = []

  params.amountBetsMap.forEach((amount, betType) => {
    if (BigNumber(amount).gt(0)) {
      const sets = [params.numbers.map((n) => padLeadingZero(n, 2))]
      orders.push({
        game_id: params.gameId,
        play_id: params.lianpengPlayIdMap[betType],
        span_id: params.spanId,
        slips: generateXingpengSlips({ sets, amount }),
      })
    }
  })

  return orders
}

const generateZhupengOrders = (params: {
  gameId: string
  spanId: string
  amountBetsMap: Map<string, number>
  zhupengPlayIdMap: Record<string, string>
  pillarNumbersMap: Record<number, string[]>
}) => {
  const orders: XingpengReqOrder[] = []

  params.amountBetsMap.forEach((amount, betType) => {
    if (BigNumber(amount).gt(0)) {
      const sets = Object.values(params.pillarNumbersMap).map((n) =>
        n.map((n) => padLeadingZero(n, 2)),
      )
      orders.push({
        game_id: params.gameId,
        play_id: params.zhupengPlayIdMap[betType],
        span_id: params.spanId,
        slips: generateXingpengSlips({ sets, amount }),
      })
    }
  })

  return orders
}

const generateShuangxingLianzhupengOrders = (params: {
  gameId: string
  spanId: string
  amountBetsMap: Map<string, number>
  pillarNumbersMap: Record<number, string[]>
}) => {
  const orders: XingpengReqOrder[] = []
  const amount = params.amountBetsMap.get('XINGPENG3')

  if (amount && BigNumber(amount).gt(0)) {
    const sets = [
      params.pillarNumbersMap[0].map((n) => padLeadingZero(n, 2)),
      params.pillarNumbersMap[1].map((n) => padLeadingZero(n, 2)),
    ]
    orders.push({
      game_id: params.gameId,
      play_id: 'XINGPENG3_LIANZHUPENG',
      span_id: params.spanId,
      slips: generateXingpengSlips({ sets, amount }),
    })
  }

  return orders
}

const generateShuanglianpengOrders = (params: {
  gameId: string
  spanId: string
  amountBetsMap: Map<string, number>
  pillarNumbersMap: Record<number, string[]>
}) => {
  const orders: XingpengReqOrder[] = []

  const amount = params.amountBetsMap.get('XINGPENG4')
  if (amount && BigNumber(amount).gt(0)) {
    if (BigNumber(amount).gt(0)) {
      const sets = [
        params.pillarNumbersMap[0].map((n) => padLeadingZero(n, 2)),
        params.pillarNumbersMap[1].map((n) => padLeadingZero(n, 2)),
      ]
      orders.push({
        game_id: params.gameId,
        play_id: 'XINGPENG4_SHUANGLIANPENG',
        span_id: params.spanId,
        slips: generateXingpengSlips({ sets, amount }),
      })
    }
  }

  return orders
}

export const generateXingpengOrders = (params: {
  gameId: string
  spanId: string
  numbers: number[]
  pillarNumbersMap: Record<number, string[]>
  amountBetsMap: Map<string, number>
  lianpengPlayIdMap: Record<string, string>
  zhupengPlayIdMap: Record<string, string>
  isLianpeng: boolean
  isZhupeng: boolean
  isShuangxingLianzhupeng: boolean
  isShuanglianpeng: boolean
}) => {
  if (params.isLianpeng) return generateLianpengOrders(params)
  if (params.isZhupeng) return generateZhupengOrders(params)
  if (params.isShuangxingLianzhupeng) return generateShuangxingLianzhupengOrders(params)
  if (params.isShuanglianpeng) return generateShuanglianpengOrders(params)
  return []
}

export const generateTiandipengOrders = (params: {
  gameId: string
  spanId: string
  amountBetsMap: Map<string, number>
  pillarNumbersMap: Record<number, string[]>
  playType: 'ZHUPENG' | 'LIANPENG'
}) => {
  const orders: XingpengReqOrder[] = [] // 星碰與天地碰有同樣的結構

  params.amountBetsMap.forEach((amount, betType) => {
    if (BigNumber(amount).gt(0)) {
      const sets = Object.values(params.pillarNumbersMap).map((n) =>
        n.map((n) => padLeadingZero(n, 2)),
      )
      orders.push({
        game_id: params.gameId,
        play_id: `${betType}_${params.playType}`,
        span_id: params.spanId,
        slips: generateXingpengSlips({ sets, amount }),
      })
    }
  })

  return orders
}

const generateDuoxuanSlip = (params: { set: string[]; amount: number }): DuoxuanReqSlip => {
  return {
    data: {
      set: params.set,
      amount: String(params.amount),
    },
  }
}

export const generateDuoxuanFuxuanOrders = (params: {
  gameId: string
  spanId: string
  amountBetsMap: Map<string, number>
  numbers: number[]
}) => {
  const orders: DuoxuanReqOrder[] = []

  if (params.amountBetsMap.size === 0) return orders

  params.amountBetsMap.forEach((amount, betType) => {
    if (BigNumber(amount).gt(0)) {
      const set = params.numbers.map((n) => padLeadingZero(n, 2))
      orders.push({
        game_id: params.gameId,
        play_id: betType,
        span_id: params.spanId,
        slips: [generateDuoxuanSlip({ set, amount })],
      })
    }
  })

  return orders
}

export const generateDuoxuanDuozuOrders = (params: {
  gameId: string
  spanId: string
  amountBetsMap: Map<string, number>
  numbers: number[][]
}) => {
  const orders: DuoxuanReqOrder[] = []

  if (params.amountBetsMap.size === 0) return orders

  params.amountBetsMap.forEach((amount, betType) => {
    if (BigNumber(amount).gt(0)) {
      const sets = params.numbers
        .filter((n) => n.length === DUOXUAN_DUOZU_NUMS[betType as DuoxuanPlayType])
        .map((n) => n.map((n) => padLeadingZero(n, 2)))

      const duozuSlips = sets.map((set) => generateDuoxuanSlip({ set, amount }))

      orders.push({
        game_id: params.gameId,
        play_id: betType,
        span_id: params.spanId,
        slips: duozuSlips,
      })
    }
  })

  return orders
}

export const generateTestBetConfirmSlips = (orders: Order[]): TestBetConfirmSlip[] => {
  const confirmMap = new Map<string, TestBetConfirmSlipInfo[]>()

  orders.forEach((order) => {
    const isOrderWithSymbol = isPlayTypeWithSymbol(order.play_id as DetailPlayType)

    order.slips.forEach((slip) => {
      if (!isOrderWithSymbol) {
        if (
          (!slip.data?.data?.number && !slip.data?.data?.symbol) ||
          !slip.reward_rate ||
          !slip.amount
        ) {
          return
        }

        const existingSlips = confirmMap.get(order.play_id || '') || []
        confirmMap.set(order.play_id || '', [
          ...existingSlips,
          {
            number: slip.data.data.number,
            reward_rate: slip.reward_rate,
            amount: slip.amount,
            serial: slip.data.data.serial,
            symbol: slip.data.data.symbol,
            play_id: order.play_id,
          },
        ])
      } else {
        if (!slip.data?.data?.symbol || !slip.reward_rate || !slip.amount) return

        const existingSlips = confirmMap.get(order.play_id || '') || []
        confirmMap.set(order.play_id || '', [
          ...existingSlips,
          {
            reward_rate: slip.reward_rate,
            amount: slip.amount,
            serial: slip.data.data.serial,
            symbol: slip.data.data.symbol,
            play_id: order.play_id,
          },
        ])
      }
    })
  })

  return Array.from(confirmMap.entries()).map(([play_id, slipInfo]) => {
    const isSlipWithSymbol = isPlayTypeWithSymbol(play_id as DetailPlayType)
    return {
      play_id,
      slipInfo: slipInfo.sort((a, b) => {
        if (!isSlipWithSymbol) {
          return a.number!.localeCompare(b.number!)
        } else {
          return isTaihaoTewei3(play_id)
            ? a.symbol!.localeCompare(b.symbol!)
            : (a.symbol?.length || 0) - (b.symbol?.length || 0)
        }
      }),
    }
  })
}

export const getTestBetConfirmTotalAmount = (orders: Order[]): string => {
  return orders.reduce(
    (total, order) => new BigNumber(total).plus(order.amount || 0).toString(),
    '0',
  )
}

export const getTestBetConfirmTotalSlips = (orders: Order[]): number => {
  return orders.reduce((total, order) => total + order.slips.length, 0)
}

export const needsTestBetAccumulation = (playId: string): boolean => {
  const multiOrderPlayTypes = ['XINGPENG', 'TIANDIPENG', 'DUOXUAN']
  return multiOrderPlayTypes.some((keyword) => playId.includes(keyword))
}

export const calculateAccumulatedTestBetConfirmState = (
  currentState: { slips: TestBetConfirmSlip[]; totalAmount: string; totalSlips: number },
  newOrders: Order[],
  playId: string,
) => {
  if (needsTestBetAccumulation(playId)) {
    const newSlips = generateTestBetConfirmSlips(newOrders)
    const newTotalAmount = new BigNumber(currentState.totalAmount)
      .plus(getTestBetConfirmTotalAmount(newOrders))
      .toString()
    const newTotalSlips = currentState.totalSlips + getTestBetConfirmTotalSlips(newOrders)

    return {
      slips: [...currentState.slips, ...newSlips],
      totalAmount: newTotalAmount,
      totalSlips: newTotalSlips,
    }
  } else {
    return {
      slips: generateTestBetConfirmSlips(newOrders),
      totalAmount: getTestBetConfirmTotalAmount(newOrders),
      totalSlips: getTestBetConfirmTotalSlips(newOrders),
    }
  }
}
