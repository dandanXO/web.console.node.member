import { ref, readonly } from 'vue'
import { defineStore } from 'pinia'
import BigNumber from 'bignumber.js'

import {
  ErrorCode,
  type Order,
  type Slip,
  type MainPlayType,
  type DetailPlayType,
  type SocketResponseData,
  type TestBetError,
  type TestBetErrorItem,
  type TestBetConfirmSlip,
  type TestBetConfirmSlipInfo,
} from '@/types'
import {
  useAuthStore,
  useGameStore,
  usePlayStore,
  useQiusePlayStore,
  useQuancheTemaZhengmaPlayStore,
  useSocketStore,
} from '@/stores'
import {
  generateQuancheTemaZhengmaSlips,
  generateQiuseSlips,
  generateShuangmianSlips,
  generateTaihaoTewei3Slips,
} from '@/utils/bet'
import { isErrorCodeWithinSeries } from '@/utils/error'
import {
  isShengxiaoPlayType,
  isPlayTypeWithSymbol,
  isTaihaoTewei3,
  isShuangmianPlayType,
} from '@/utils/play'

import { useDanmaBets } from './useDanmaBets'
import { useShuangmianBets } from './useShuangmianBets'

export const useBetStore = defineStore('bet', () => {
  const authStore = useAuthStore()
  const playStore = usePlayStore()
  const gameStore = useGameStore()
  const socketStore = useSocketStore()
  const quancheTemaZhengmaPlayStore = useQuancheTemaZhengmaPlayStore()
  const qiusePlayStore = useQiusePlayStore()

  const isConfirmBetLoading = ref(false)

  // 當 03.99 回傳測試注單成功時, 用以記錄成功注單以展示 user preview
  const testBetConfirmSlips = ref<TestBetConfirmSlip[]>([])
  const testBetConfirmTotalAmount = ref<string>()
  const testBetConfirmTotalSlips = ref<number>()

  // TODO: 三個整合在一起成為單碼 error
  // 當 03.99 回傳測試注單錯誤時, 用以記錄錯誤的注單, key值為錯誤代碼, value為錯誤注單的號碼array
  const testBetErrors = ref<TestBetError[]>([])
  const qiuseTestBetErrors = ref<{ code: number; errorInfo: { symbol: string }[] }[]>([])
  const shengxiaoTestBetErrors = ref<{ code: number; errorInfo: { symbol: string }[] }[]>([])

  // 單碼玩法下注狀態
  const { danmaBetsMap, totalDanmaBetsUnits, updateDanmaBetsMap, clearDanmaBetsMap } =
    useDanmaBets()

  // 雙面玩法下注狀態
  const {
    shuangmianBetsMap,
    totalShuangmianBetsUnits,
    updateShuangmianBetsMap,
    clearShuangmianBetsMap,
  } = useShuangmianBets()

  const postBetsToWs = ({
    isTest = false,
    isShuangmian = false,
  }: {
    isTest?: boolean
    isShuangmian?: boolean
  } = {}) => {
    const generateDanmaOrder = (slips: Slip[]): Order => ({
      game_id: gameStore.currentGameId,
      play_id: playStore.currentMainPlayId,
      span_id: gameStore.currentGameSetting?.span?.id!,
      slips,
    })

    if (!isTest) {
      isConfirmBetLoading.value = true
    }

    let slips: Slip[] = []
    const orders: Order[] = []

    switch (playStore.currentDetailPlayId) {
      case 'QUANCHE':
      case 'TEMA':
      case 'ZHENGMA': {
        slips = isShuangmian
          ? generateShuangmianSlips({
              isOddsMode: authStore.isOddsMode,
              playId: playStore.currentMainPlayId,
              serial: quancheTemaZhengmaPlayStore.zhengmaBallIndex,
              betsMap: shuangmianBetsMap.value,
            })
          : generateQuancheTemaZhengmaSlips({
              isOddsMode: authStore.isOddsMode,
              playId: playStore.currentMainPlayId,
              serial: quancheTemaZhengmaPlayStore.zhengmaBallIndex,
              betsMap: danmaBetsMap.value,
            })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push({
          game_id: gameStore.currentGameId,
          play_id: isShuangmian
            ? `${playStore.currentMainPlayId}_SHUANGMIAN`
            : playStore.currentMainPlayId,
          span_id: gameStore.currentGameSetting.span.id,
          slips,
        })

        break
      }

      case 'QIUSE': {
        slips = generateQiuseSlips({
          isOddsMode: authStore.isOddsMode,
          serial: qiusePlayStore.ballIndex,
          betsMap: danmaBetsMap.value,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push(generateDanmaOrder(slips))

        break
      }

      case 'TAIHAO': {
        slips = generateTaihaoTewei3Slips({
          isOddsMode: authStore.isOddsMode,
          betsMap: danmaBetsMap.value,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push(generateDanmaOrder(slips))

        break
      }

      case 'TEWEI3': {
        slips = generateTaihaoTewei3Slips({
          isOddsMode: authStore.isOddsMode,
          betsMap: danmaBetsMap.value,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push(generateDanmaOrder(slips))

        break
      }

      // TODO: 星碰子玩法

      // TODO: 天地碰子玩法

      // TODO: 多選子玩法
    }

    if (orders.length > 0) {
      const reqMsg = {
        action: 'REQ.POST.bet',
        data: {
          test: isTest,
          orders,
        },
      }
      socketStore.emit(reqMsg)

      // FIXME: 最終目的是不要透過 return 來傳值, 而是透過 bet.store 中的 ref 進行動態渲染
      return reqMsg
    }
  }

  const updateConfirmBetLoading = (isLoading: boolean) => {
    isConfirmBetLoading.value = isLoading
  }

  // TODO: Rename danma
  // TODO: Make functional, put into util
  const getTestBetErrors = (orders: Order[]): TestBetError[] => {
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
        playId: playStore.currentMainPlayId,
      }))
    }

    if (symbolErrorMap.size > 0) {
      return Array.from(symbolErrorMap.entries()).map(([code, symbols]) => ({
        code,
        numbers: [],
        symbols: symbols.sort((a, b) => (a.symbol?.length || 0) - (b.symbol?.length || 0)),
        playId: playStore.currentMainPlayId,
      }))
    }

    return []
  }

  const getTestBetConfirmSlips = (orders: Order[]): TestBetConfirmSlip[] => {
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

  const getTestBetConfirmTotalAmount = (orders: Order[]): string => {
    return orders.reduce(
      (total, order) => new BigNumber(total).plus(order.amount || 0).toString(),
      '0',
    )
  }

  const getTestBetConfirmTotalSlips = (orders: Order[]): number => {
    return orders.reduce((total, order) => total + order.slips.length, 0)
  }

  // TODO: Make functional, put into util
  const getShengxiaoTestBetErrors = (orders: Order[]) => {
    const errorMap = new Map<number, { symbol: string }[]>()

    orders.forEach((order) => {
      order.slips.forEach((slip) => {
        if (slip.error) {
          const errorCode = slip.error.code
          const existingErrors = errorMap.get(errorCode) || []
          slip.data?.data?.symbol &&
            errorMap.set(errorCode, [...existingErrors, { symbol: slip.data.data.symbol || '' }])
        }
      })
    })

    return Array.from(errorMap.entries()).map(([code, errorInfo]) => ({
      code,
      errorInfo: errorInfo.sort(),
    }))
  }

  // TODO: Make functional, put into util
  const getQiuseTestBetErrors = (orders: Order[]) => {
    const errorMap = new Map<number, { symbol: string }[]>()

    orders.forEach((order) => {
      order.slips.forEach((slip) => {
        if (slip.error) {
          const errorCode = slip.error.code
          const existingErrors = errorMap.get(errorCode) || []
          slip.data?.data?.symbol &&
            errorMap.set(errorCode, [...existingErrors, { symbol: slip.data.data.symbol || '' }])
        }
      })
    })

    return Array.from(errorMap.entries()).map(([code, errorInfo]) => ({
      code,
      errorInfo: errorInfo.sort(),
    }))
  }

  const handleTestBetResponse = (
    playId: DetailPlayType,
    data: SocketResponseData<{ test: boolean; orders: Order[] }>,
  ) => {
    if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
      if (playId === 'QIUSE') {
        qiuseTestBetErrors.value = getQiuseTestBetErrors(data.msg.orders)
      } else if (isShengxiaoPlayType(playId)) {
        shengxiaoTestBetErrors.value = getShengxiaoTestBetErrors(data.msg.orders)
      } else {
        testBetErrors.value = getTestBetErrors(data.msg.orders)
      }
      return
    }

    if (data.err === ErrorCode.success) {
      testBetConfirmSlips.value = getTestBetConfirmSlips(data.msg.orders)
      testBetConfirmTotalAmount.value = getTestBetConfirmTotalAmount(data.msg.orders)
      testBetConfirmTotalSlips.value = getTestBetConfirmTotalSlips(data.msg.orders)
      return
    }
  }

  // TODO: rename handleConfirmBetResponse
  const handleRealBetResponse = (
    playId: MainPlayType,
    data: SocketResponseData<{ test: boolean; orders: Order[] }>,
  ) => {
    if (data.err === ErrorCode.success) {
      switch (playId) {
        case 'QUANCHE':
        case 'TEMA':
        case 'ZHENGMA': {
          const isRspFromShuangmian = data.msg.orders.every((order) =>
            isShuangmianPlayType(order.play_id as DetailPlayType),
          )
          if (isRspFromShuangmian) {
            clearShuangmianBetsMap()
          } else {
            clearDanmaBetsMap()
          }

          break
        }
        case 'QIUSE': {
          clearDanmaBetsMap()
          break
        }
        default: {
          // TODO: 這邊應該根據玩法來做對應的 clearing
          gameStore.resetNumberPickers()
          break
        }
      }
    }
  }

  const bindEvents = () => {
    // WS: 03.99
    socketStore.on(
      'RSP.POST.bet',
      (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
        if (data.msg.test) {
          handleTestBetResponse(playStore.currentMainPlayId, data)
        } else {
          handleRealBetResponse(playStore.currentMainPlayId, data)
        }
      },
    )
  }

  return {
    isConfirmBetLoading: readonly(isConfirmBetLoading),
    danmaBetsMap,
    totalDanmaBetsUnits,
    updateDanmaBetsMap,
    clearDanmaBetsMap,
    shuangmianBetsMap,
    totalShuangmianBetsUnits,
    updateShuangmianBetsMap,
    clearShuangmianBetsMap,
    postBetsToWs,
    updateConfirmBetLoading,
    bindEvents,
    testBetConfirmSlips: readonly(testBetConfirmSlips),
    testBetConfirmTotalAmount: readonly(testBetConfirmTotalAmount),
    testBetConfirmTotalSlips: readonly(testBetConfirmTotalSlips),
    testBetErrors: readonly(testBetErrors),
    qiuseTestBetErrors: readonly(qiuseTestBetErrors),
    shengxiaoTestBetErrors: readonly(shengxiaoTestBetErrors),
  }
})
