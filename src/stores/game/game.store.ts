import { defineStore } from 'pinia'
import BigNumber from 'bignumber.js'
import { ref, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import {
  ErrorCode,
  QiuseTypes,
  type GameSetting,
  type SocketResponseData,
  type MainPlayType,
  type GameTypeId,
  type Slip,
  type Order,
  type OrderDataType,
  type GameOrderTotalSummary,
  type SpanStatus,
  type QiuseColors,
  type SpanInfo,
  type XingpengBetCountType,
  type DetailPlayType,
  type XingpengReqOrder,
  type XingpengBetReqMsg,
  type GameResult,
  type DuoxuanReqOrder,
  type DuoxuanReqSlip,
  type DuoxuanBetReqMsg,
  type TiandipengBetCountType,
  type PageInfo,
  type ShengxiaoShuangmianPlayType,
  type ShengxiaoTemaPlayType,
  type ZodiacType,
  type ShuangmianSymbol,
} from '@/types'
import {
  useSocketStore,
  useAuthStore,
  useDuoxuanPlayStore,
  useTiandipengPlayStore,
  usePlayStore,
  useBetStore,
} from '@/stores'
import {
  DEFAULT_NUMBERS_COUNT,
  DUOXUAN_MIN_NUMS,
  DEFAULT_GAME_RESULT,
  gameTypeIdTitleMap,
  lianpengPlayIdMap,
  zhupengPlayIdMap,
} from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'
import { isTaihaoTewei3 } from '@/utils/game'
import { isErrorCodeWithinSeries } from '@/utils/error'
import {
  isPlayTypeWithSymbol,
  isShengxiaoPlayType,
  isShuangmianPlayType,
  getQiuseFullBetType,
} from '@/utils/play'
import {
  useSelectedNumbers,
  useZhupengPicker,
  useXingpengNavId,
  useXingpengBetAmounts,
  useTiandipengBetAmounts,
  useDuoxuanBetAmounts,
} from '@/composables'
import {
  getLianpengCount,
  getShuangLianpengCount,
  getShuangxingLianzhupengCount,
  getZhupengCount,
  getTiandiZhupengCount,
} from '@/utils/peng'

interface TestBetConfirmSlipInfo {
  number?: string
  reward_rate: string
  amount: string
  serial?: string // 對應 Qiuse 的 serial
  symbol?: string // 對應 Qiuse 的 symbol
  play_id?: string
}

interface TestBetConfirmSlip {
  play_id: string
  slipInfo: TestBetConfirmSlipInfo[]
}

interface TestBetErrorItem {
  number?: string
  symbol?: string
  play_id: DetailPlayType
}

interface TestBetError {
  code: number
  numbers: TestBetErrorItem[]
  symbols: TestBetErrorItem[]
}

export const useGameStore = defineStore('game', () => {
  const route = useRoute()
  const router = useRouter()
  const playStore = usePlayStore()
  const betStore = useBetStore()
  const authStore = useAuthStore()
  const socketStore = useSocketStore()
  const duoxuanPlayStore = useDuoxuanPlayStore()
  const tiandipengPlayStore = useTiandipengPlayStore()

  // TODO: move to bet store
  // 生肖下注明細: 用以呼叫"送出注單 API" 的 raw data object
  const shengxiaoBetsMap = ref(new Map<string, number>())

  const currentGameId = ref()
  const currentGameSetting = ref<GameSetting | undefined>()
  const currentGameNumbersCount = computed<number>(() => {
    return currentGameSetting.value?.data?.numbers.length ?? DEFAULT_NUMBERS_COUNT
  })
  const availableGames = ref<GameSetting[]>([])

  /**
   * TODO: 下列資料要從 game settings 中動態獲取
   */
  const warningNumbersSet = ref(new Set<number>())
  const maxBetCap = ref<number>(2400000)
  const maxBetUnits = ref<number>(10)
  const minBetUnits = ref<number>(0.01)

  // 監聽路由參數中的 gameId，確保其為有效的遊戲類型，否則重定向到大廳
  watch(
    () => route.params.gameId,
    (newGameId) => {
      if (Object.keys(gameTypeIdTitleMap).includes(newGameId as GameTypeId)) {
        currentGameId.value = newGameId as GameTypeId
      } else {
        router.push({ name: 'lobby' })
      }
    },
  )

  const updateAvailableGames = (games: GameSetting[]) => {
    availableGames.value = games
  }

  /**
   * TODO: BET RELATED (move to src/stores/bet/bet.store.ts)
   */
  // 當 03.99 回傳測試注單錯誤時, 用以記錄錯誤的注單, key值為錯誤代碼, value為錯誤注單的號碼array
  const testBetErrors = ref<TestBetError[]>([])
  const qiuseTestBetErrors = ref<{ code: number; errorInfo: { symbol: string }[] }[]>([])
  const shengxiaoTestBetErrors = ref<{ code: number; errorInfo: { symbol: string }[] }[]>([])

  /**
   * TODO: BET RELATED (move to src/stores/bet/bet.store.ts)
   */
  // 當 03.99 回傳測試注單成功時, 用以記錄成功注單以展示 user preview
  const testBetConfirmSlips = ref<TestBetConfirmSlip[]>([])
  const testBetConfirmTotalAmount = ref<string>()
  const testBetConfirmTotalSlips = ref<number>()

  // TODO: put to bet store
  const shengxiaoPickerTotalBetUnits = computed(() => {
    return Array.from(shengxiaoBetsMap.value.values()).reduce(
      (total, betUnits) => new BigNumber(total).plus(betUnits || 0).toString(),
      '0',
    )
  })

  /**
   * TODO: ORDER RELATED (SL-881)
   */
  // 遊戲下注明細
  const gameOrders = ref<Order<OrderDataType>[]>()
  const gameOrderTotalSummary = ref<GameOrderTotalSummary>()
  const gameOrderPageInfo = ref<PageInfo>()

  /**
   * TODO: RESULT RELATED (SL-882)
   */
  // 遊戲開獎結果
  const gameResults = ref<GameResult[]>([])
  const gameResultPageInfo = ref<PageInfo>()

  /**
   * TODO: SELECTION RELATED, put to self custody play store
   */
  const qiuseSelectedBetTypesSet = ref(new Set<string>())

  // TODO: put into self custody play store
  const currentShengxiaoShuangmianId = ref<ShengxiaoShuangmianPlayType>('TEMA')

  // TODO: put into self custody play store
  const currentShengxiaoTemaId = ref<ShengxiaoTemaPlayType>('ERXIAO')

  /**
   * TODO: SPAN RELATED (SL-883)
   */
  const currentSpanInfo = computed<SpanInfo | undefined>(() => currentGameSetting.value?.span)

  /**
   * TODO:
   * 1. Move to self custody play store to return
   * 2. Move composable file to src/stores/play/xingpeng
   */
  const {
    currentXingpengNavId,
    isLianpeng,
    isThreeZhongTwo,
    isTwoZhongTe,
    isLianpengLike,
    isZhupeng,
    isShuangxingLianzhupeng,
    isShuanglianpeng,
    isZhupengLike,
  } = useXingpengNavId()

  // TODO: Move to self custody play stores
  const {
    selectedNumbersSet,
    selectedSymbolsSet,
    sortedSelectedNumbers,
    sortedSelectedSymbols,
    hasSelectedNumbers,
    isSameSelectedNumbers,
    clearSelectedNumbers,
    clearSelectedSymbols,
    toggleSelectedNumber,
    toggleSelectedSymbol,
    addSelectedNumbers,
  } = useSelectedNumbers()

  /**
   * TODO: 放進 src/stores/bet/useXingpengBets.ts, 並且在 bet store return (SL-880)
   */
  const {
    xingpengAmountBetsMap,
    updateXingpengBetAmount,
    incrementXingpengBetAmount,
    resetXingpengBetAmounts,
  } = useXingpengBetAmounts()

  /**
   * TODO: 放進 src/stores/bet/useTiandipengBets.ts, 並且在 bet store return (SL-880)
   */
  const {
    tiandipengAmountBetsMap,
    updateTiandipengBetAmount,
    incrementTiandipengBetAmount,
    resetTiandipengBetAmounts,
  } = useTiandipengBetAmounts()

  /**
   * TODO: 放進 src/stores/bet/useDuoxuanBets.ts, 並且在 bet store return (SL-880)
   */
  const {
    duoxuanAmountBetsMap,
    updateDuoxuanBetAmount,
    incrementDuoxuanBetAmount,
    resetDuoxuanBetAmounts,
  } = useDuoxuanBetAmounts()

  // TODO: Move to self custody play stores
  const {
    currentPillarIndex,
    hasCurrentPillar,
    numberPillarMap,
    pillarNumbersMap,
    selectedPillarNumbers,
    isPillarsContinuous,
    getPillarNumbers,
    getFirstEmptyPillarIndex,
    hasEmptyPillarInRange,
    resetCurrentPillarIndex,
    setCurrentPillarIndex,
    isSamePillarNumbers,
    togglePillarNumber,
    addPillarNumbers,
    clearPillarNumbers,
    clearAllPillarsNumbers,
  } = useZhupengPicker()

  /**
   * TODO: 放進 src/stores/bet/useXingpengBets.ts, 並且在 bet store return (SL-880)
   */
  // 星碰下注碰數
  const activeXingpengBetCounts = computed<Partial<Record<XingpengBetCountType, number>>>(() => {
    if (isLianpeng.value)
      return {
        XINGPENG2: getLianpengCount(selectedNumbersSet.value.size, 2),
        XINGPENG3: getLianpengCount(selectedNumbersSet.value.size, 3),
        XINGPENG4: getLianpengCount(selectedNumbersSet.value.size, 4),
        XINGPENG5: getLianpengCount(selectedNumbersSet.value.size, 5),
      }

    if (isZhupeng.value) {
      const pillarNumberCounts = Object.values(pillarNumbersMap.value).map((nums) => nums.length)

      return {
        XINGPENG2: getZhupengCount(pillarNumberCounts, 2),
        XINGPENG3: getZhupengCount(pillarNumberCounts, 3),
        XINGPENG4: getZhupengCount(pillarNumberCounts, 4),
        XINGPENG5: getZhupengCount(pillarNumberCounts, 5),
      }
    }

    if (isShuangxingLianzhupeng.value) {
      const lianCount = getPillarNumbers(0).length
      const zhuCount = getPillarNumbers(1).length
      const invalid = !lianCount || !zhuCount
      return {
        XINGPENG3: invalid ? 0 : getShuangxingLianzhupengCount(lianCount, zhuCount),
      }
    }

    if (isShuanglianpeng.value) {
      const firstPillarCount = getPillarNumbers(0).length
      const secondPillarCount = getPillarNumbers(1).length
      const invalid = !firstPillarCount || !secondPillarCount
      return {
        XINGPENG4: invalid ? 0 : getShuangLianpengCount(firstPillarCount, secondPillarCount),
      }
    }

    return {}
  })

  /**
   * TODO: 放進 src/stores/bet/useTiandipengBets.ts, 並且在 bet store return (SL-880)
   */
  const activeTiandipengBetCounts = computed<Partial<Record<TiandipengBetCountType, number>>>(
    () => {
      const pillarNumberCounts = Object.values(pillarNumbersMap.value).map((nums) => nums.length)

      if (tiandipengPlayStore.isTianLianpeng) {
        return {
          TIANDIPENG2: getZhupengCount(pillarNumberCounts, 2),
          TIANDIPENG3:
            pillarNumberCounts.length === 2
              ? pillarNumberCounts[0] * getLianpengCount(pillarNumberCounts[1], 2)
              : 0,
        }
      }

      if (tiandipengPlayStore.isTianZhupeng) {
        return {
          TIANDIPENG3: getTiandiZhupengCount(pillarNumberCounts),
        }
      }
      return {}
    },
  )

  /**
   * TODO: 放進 src/stores/bet/useXingpengBets.ts (SL-880)
   */
  // 當任一碰數為0時，將對應下注金額重置
  watch(activeXingpengBetCounts, (counts) => {
    const plays = Object.keys(counts) as XingpengBetCountType[]
    for (const play of plays) {
      !counts[play] && xingpengAmountBetsMap.value.delete(play)
    }
  })

  /**
   * TODO: 放進 src/stores/bet/useTiandipengBets.ts (SL-880)
   */
  watch(activeTiandipengBetCounts, (counts) => {
    const plays = Object.keys(counts) as TiandipengBetCountType[]
    for (const play of plays) {
      !counts[play] && tiandipengAmountBetsMap.value.delete(play)
    }
  })

  // TODO: put to self custody play store
  watch(
    () => selectedNumbersSet.value.size,
    (size) => {
      if (size < DUOXUAN_MIN_NUMS[duoxuanPlayStore.currentDuoxuanId]) {
        duoxuanAmountBetsMap.value.clear()
      }
    },
  )

  // 監聽路由參數中的 gameId，確保其為有效的遊戲類型，否則重定向到大廳
  watch(
    () => route.params.gameId,
    (newGameId) => {
      if (Object.keys(gameTypeIdTitleMap).includes(newGameId as GameTypeId)) {
        currentGameId.value = newGameId as GameTypeId
      } else {
        router.push({ name: 'lobby' })
      }
    },
  )

  watch(
    () => playStore.currentMainPlayId,
    () => {
      // TODO: put into self custody play store
      currentShengxiaoShuangmianId.value = 'TEMA'

      // TODO: put into self custody play store
      currentShengxiaoTemaId.value = 'ERXIAO'
      resetSymbolPickers()
    },
  )

  /**
   * TODO: ORDER RELATED (SL-881)
   */
  const updateGameOrders = ({
    orders,
    summary,
    pageInfo,
  }: {
    orders: Order<OrderDataType>[]
    summary: GameOrderTotalSummary
    pageInfo: PageInfo
  }) => {
    gameOrders.value = orders
    gameOrderTotalSummary.value = summary
    gameOrderPageInfo.value = pageInfo
  }

  /**
   * TODO: RESULT RELATED (SL-882)
   */
  const updateGameResults = ({
    results,
    pageInfo,
  }: {
    results: GameResult[]
    pageInfo: PageInfo
  }) => {
    gameResults.value = results.map((data) => {
      return {
        ...data,
        result: {
          ...DEFAULT_GAME_RESULT,
          ...data.result,
        },
      }
    })

    gameResultPageInfo.value = pageInfo
  }

  /**
   * TODO: BET RELATED, move to bet store
   */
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

  /**
   * TODO: BET RELATED, move to bet store
   */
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

  // TODO: Bet related move to bet store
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

  /**
   * TODO: BET RELATED, move to bet store
   */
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

  /**
   * TODO: BET RELATED, move to bet store
   */
  const getTestBetConfirmTotalAmount = (orders: Order[]): string => {
    return orders.reduce(
      (total, order) => new BigNumber(total).plus(order.amount || 0).toString(),
      '0',
    )
  }

  /**
   * TODO: BET RELATED, move to bet store
   */
  const getTestBetConfirmTotalSlips = (orders: Order[]): number => {
    return orders.reduce((total, order) => total + order.slips.length, 0)
  }

  const updateCurrentGameSetting = (game: GameSetting) => {
    currentGameSetting.value = game
  }

  /**
   * TODO: BET RELATED, move to bet store
   */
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

  /**
   * TODO: BET RELATED, move to bet store
   * TODO: rename handleConfirmBetResponse
   */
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
            betStore.clearShuangmianBetsMap()
          } else {
            betStore.clearDanmaBetsMap()
          }

          break
        }
        case 'QIUSE': {
          betStore.clearDanmaBetsMap()
          break
        }
        default: {
          // TODO: 這邊應該根據玩法來做對應的 clearing
          clearBets()
          break
        }
      }
    }
  }

  const bindEvents = () => {
    /**
     * TODO: ORDER RELATED (SL-881)
     */
    // WS: 01.03
    socketStore.on(
      'RSP.GET.user.orders',
      (
        data: SocketResponseData<{
          orders: Order<{
            game_id: string
            play_id: string
            span_id: string
            slips: { data: Slip[] }
          }>[]
          total: GameOrderTotalSummary
          page: PageInfo
        }>,
      ) => {
        if (data.err === ErrorCode.success) {
          updateGameOrders({
            orders: data.msg.orders,
            summary: data.msg.total,
            pageInfo: data.msg.page,
          })
        }
      },
    )

    // WS: 02.03
    socketStore.on('RSP.GET.games', (data: SocketResponseData<{ games: GameSetting[] }>) => {
      if (data.err === ErrorCode.success) {
        updateAvailableGames(data.msg.games)
      }
    })

    // WS: 02.03
    socketStore.on('PUSH.games', (data: SocketResponseData<{ games: GameSetting[] }>) => {
      if (data.err === ErrorCode.success) {
        updateAvailableGames(data.msg.games)
      }
    })

    // WS: 02.04
    socketStore.on('RSP.GET.game', (data: SocketResponseData<{ game: GameSetting }>) => {
      if (data.err === ErrorCode.success) {
        updateCurrentGameSetting(data.msg.game)
      }
    })

    // WS: 02.04
    socketStore.on('PUSH.game', (data: SocketResponseData<{ game: GameSetting }>) => {
      if (data.err === ErrorCode.success) {
        updateCurrentGameSetting(data.msg.game)
      }
    })

    /**
     * TODO: SPAN RELATED (SL-883)
     * TODO: handle 03.01 PUSH after backend's ready
     */
    // WS: 03.01
    socketStore.on(
      'RSP.GET.game.spans',
      (data: SocketResponseData<{ spans: GameResult[]; page: PageInfo }>) => {
        if (data.err === ErrorCode.success) {
          updateGameResults({
            results: data.msg.spans,
            pageInfo: data.msg.page,
          })
        }
      },
    )

    /**
     * TODO: BET RELATED, move to bet store
     */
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

  const getGamesFromWs = () => {
    // WS: 02.03
    socketStore.emit({
      action: 'REQ.GET.games',
      data: {
        query: {
          fields: 'span', // 需要 span 資訊以展示遊戲細節數據 (e.g., 開關盤狀態 & 時間...etc.)
        },
      },
    })
  }

  const getGameFromWs = (gameId: GameTypeId) => {
    // WS: 02.04
    socketStore.emit({
      action: 'REQ.GET.game',
      data: {
        route: {
          game_id: gameId,
        },
      },
    })
  }

  watch(
    currentGameId,
    (newGameId) => {
      if (!newGameId) return
      getGameFromWs(newGameId)
    },
    {
      immediate: true,
    },
  )

  /**
   * TODO: BET RELATED, move to bet store
   */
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

  /**
   * TODO: BET RELATED, make functional, move to src/utils/bet.ts
   */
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

  /**
   * TODO: BET RELATED, make functional, move to src/utils/bet.ts
   */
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

  /**
   * TODO: BET RELATED, make functional, move to src/utils/bet.ts
   */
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

  /**
   * TODO: BET RELATED, make functional, move to src/utils/bet.ts
   */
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

  /**
   * TODO: BET RELATED, make functional, move to src/utils/bet.ts
   */
  const generateXingpengOrders = (params: {
    gameId: string
    spanId: string
    numbers: number[]
    pillarNumbersMap: Record<number, string[]>
    amountBetsMap: Map<string, number>
    lianpengPlayIdMap: Record<string, string>
    zhupengPlayIdMap: Record<string, string>
  }) => {
    if (isLianpeng.value) return generateLianpengOrders(params)
    if (isZhupeng.value) return generateZhupengOrders(params)
    if (isShuangxingLianzhupeng.value) return generateShuangxingLianzhupengOrders(params)
    if (isShuanglianpeng.value) return generateShuanglianpengOrders(params)
    return []
  }

  /**
   * TODO: BET RELATED, put in postBetsToWs in bet store
   */
  const postCurrentXingpengBetsToWs = ({ isTest = false }: { isTest?: boolean } = {}) => {
    if (!currentGameSetting.value?.span?.id || !currentGameId.value || !currentSpanInfo.value)
      return

    const orders = generateXingpengOrders({
      gameId: currentGameId.value,
      spanId: currentSpanInfo.value.id,
      numbers: sortedSelectedNumbers.value,
      pillarNumbersMap: pillarNumbersMap.value,
      amountBetsMap: xingpengAmountBetsMap.value,
      lianpengPlayIdMap,
      zhupengPlayIdMap,
    })
    if (!orders.length) return

    const reqMsg: XingpengBetReqMsg = {
      action: 'REQ.POST.bet',
      data: { test: isTest, orders },
    }

    // WS: 03.99
    socketStore.emit(reqMsg)

    return reqMsg // 最終目的是不要透過 return, 而是透過 bet.store 中的 ref 進行動態渲染
  }

  /**
   * TODO: BET RELATED, make functional, move to src/utils/bet.ts
   */
  const generateDuoxuanSlip = (params: { set: string[]; amount: number }): DuoxuanReqSlip => {
    return {
      data: {
        set: params.set,
        amount: String(params.amount),
      },
    }
  }

  /**
   * TODO: BET RELATED, make functional, move to src/utils/bet.ts
   */
  const generateDuoxuanFuxuanOrders = (params: {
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

  /**
   * TODO: BET RELATED, put in postBetsToWs in bet store
   */
  const postCurrentDuoxuanBetsToWs = ({ isTest = false }: { isTest?: boolean } = {}) => {
    if (!currentGameSetting.value?.span?.id || !currentGameId.value) return

    const orders = generateDuoxuanFuxuanOrders({
      gameId: currentGameId.value,
      spanId: currentGameSetting.value?.span?.id || '',
      amountBetsMap: duoxuanAmountBetsMap.value,
      numbers: sortedSelectedNumbers.value,
    })
    if (!orders.length) return

    const reqMsg: DuoxuanBetReqMsg = {
      action: 'REQ.POST.bet',
      data: { test: isTest, orders },
    }

    // WS: 03.99
    socketStore.emit(reqMsg)

    return reqMsg
  }

  /**
   * TODO: BET RELATED, make functional, move to src/utils/bet.ts
   */
  const generateTiandipengOrders = (params: {
    gameId: string
    spanId: string
    amountBetsMap: Map<string, number>
    pillarNumbersMap: Record<number, string[]>
    playType: 'ZHUPENG' | 'LIANPENG'
  }) => {
    const orders: XingpengReqOrder[] = [] // 星碰與天地碰有同樣的結構

    params.amountBetsMap.forEach((amount, betType) => {
      const pengCount = activeTiandipengBetCounts.value[betType as TiandipengBetCountType]

      if (pengCount === 0) return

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

  /**
   * TODO: BET RELATED, put in postBetsToWs in bet store
   */
  const postCurrentTiandipengBetsToWs = ({ isTest = false }: { isTest?: boolean } = {}) => {
    if (!currentGameSetting.value?.span?.id || !currentGameId.value) return

    const pillarNumberCounts = Object.values(pillarNumbersMap.value).map((nums) => nums.length)
    if (pillarNumberCounts.length <= 1) return

    const generateOrdersForCurrentMode = () => {
      const baseParams = {
        gameId: currentGameId.value,
        spanId: currentGameSetting.value?.span?.id || '',
        amountBetsMap: tiandipengAmountBetsMap.value,
      }

      if (tiandipengPlayStore.isTianZhupeng) {
        // 柱碰
        return generateTiandipengOrders({
          ...baseParams,
          pillarNumbersMap: pillarNumbersMap.value,
          playType: 'ZHUPENG',
        })
      }

      if (tiandipengPlayStore.isTianLianpeng) {
        // 單碰 or 連碰,  可以用連碰下注即可
        return generateTiandipengOrders({
          ...baseParams,
          pillarNumbersMap: pillarNumbersMap.value,
          playType: 'LIANPENG',
        })
      }

      return []
    }

    const orders = generateOrdersForCurrentMode()
    if (!orders.length) return

    const reqMsg: XingpengBetReqMsg = {
      // 與星碰下注共用同一個 Interface, 未來有需要可以拆開
      action: 'REQ.POST.bet',
      data: {
        test: isTest,
        orders,
      },
    }

    // WS: 03.99
    socketStore.emit(reqMsg)

    return reqMsg
  }

  /**
   * TODO: ORDER RELATED (SL-881)
   */
  const getOrdersFromWs = ({
    page = 1,
    size = 1002,
    status,
    gameId,
    spanId,
  }: {
    page?: number
    size?: number
    status?: SpanStatus
    gameId?: GameTypeId
    spanId?: string
  }) => {
    // WS: 01.03
    socketStore.emit({
      action: 'REQ.GET.user.orders',
      data: {
        route: {
          user_id: 'me',
        },
        query: {
          game_id: gameId,
          span_id: spanId,
          page,
          size,
          status,
          claimed_at: '',
          created_at: '',
          fields:
            'game|span|slips|refund_amount|reward_amount|rebate_amount|remain_amount|expect_reward_amount_1|expect_reward_amount_2',
        },
      },
    })
  }

  /**
   * TODO: RESULT RELATED (SL-882)
   */
  const getGameResultsFromWs = ({
    page = 1,
    size = 20,
    gameId,
  }: {
    page?: number
    size?: number
    gameId: GameTypeId
  }) => {
    // WS: 03.01
    socketStore.emit({
      action: 'REQ.GET.game.spans',
      data: {
        route: {
          game_id: gameId,
        },
        query: {
          page,
          size,
        },
      },
    })
  }

  // TODO: put into self custody play store
  const clearQiuseSelectedBetTypes = () => {
    qiuseSelectedBetTypesSet.value.clear()
  }

  // TODO: put into self custody play store
  const toggleQiuseSelectedBetType = (color: QiuseColors, type: QiuseTypes) => {
    if (qiuseSelectedBetTypesSet.value.has(getQiuseFullBetType({ color, type }))) {
      qiuseSelectedBetTypesSet.value.delete(getQiuseFullBetType({ color, type }))
    } else {
      qiuseSelectedBetTypesSet.value.add(getQiuseFullBetType({ color, type }))
    }
  }

  // TODO: put into self custody play store
  const resetNumberPickers = ({ isMobile = false } = {}) => {
    // clear selection
    clearSelectedNumbers()
    clearAllPillarsNumbers()
    isMobile ? resetCurrentPillarIndex() : setCurrentPillarIndex(0)

    resetXingpengBetAmounts()
    resetDuoxuanBetAmounts()
  }

  // TODO: put into self custody play store
  const resetSymbolPickers = () => {
    clearSelectedSymbols()
  }

  // TODO: put into self custody play store
  const clearBets = () => {
    if (authStore.isOddsMode) {
      resetNumberPickers()
    } else {
      // TODO: reset 成本盤選號/下注狀態
    }
  }

  // TODO: put into bet store
  const updateShengxiaoBet = ({
    zodiac,
    units,
  }: {
    zodiac: ZodiacType | ShuangmianSymbol
    units: number
  }) => {
    shengxiaoBetsMap.value.set(zodiac, units)
  }

  // TODO: put into bet store
  const incrementShengxiaoBet = ({
    zodiac,
    incrementUnits,
  }: {
    zodiac: ZodiacType | ShuangmianSymbol
    incrementUnits: number
  }) => {
    const currentUnits = shengxiaoBetsMap.value.get(zodiac) || 0
    const newUnits = new BigNumber(currentUnits).plus(incrementUnits).toNumber()
    shengxiaoBetsMap.value.set(zodiac, newUnits)
  }

  // TODO: put into bet store
  const clearShengxiaoBets = () => {
    shengxiaoBetsMap.value.clear()
  }

  // TODO: put into bet store
  const deleteShengxiaoBet = ({ zodiac }: { zodiac: ZodiacType | ShuangmianSymbol }) => {
    shengxiaoBetsMap.value.delete(zodiac)
  }

  return {
    shengxiaoBetsMap,
    testBetErrors,
    qiuseTestBetErrors,
    testBetConfirmSlips,
    testBetConfirmTotalAmount,
    testBetConfirmTotalSlips,
    shengxiaoPickerTotalBetUnits,
    gameOrders,
    gameOrderPageInfo,
    gameResults,
    gameOrderTotalSummary,
    gameResultPageInfo,
    availableGames,
    selectedNumbersSet,
    selectedSymbolsSet,
    qiuseSelectedBetTypesSet,
    warningNumbersSet,
    maxBetCap,
    maxBetUnits,
    minBetUnits,
    currentGameId,
    currentGameSetting,
    currentXingpengNavId,
    isLianpeng,
    isThreeZhongTwo,
    isTwoZhongTe,
    isLianpengLike,
    isZhupeng,
    isShuangxingLianzhupeng,
    isShuanglianpeng,
    isZhupengLike,
    currentShengxiaoShuangmianId,
    currentShengxiaoTemaId,
    currentGameNumbersCount,
    currentSpanInfo,
    sortedSelectedNumbers,
    sortedSelectedSymbols,
    xingpengAmountBetsMap,
    tiandipengAmountBetsMap,
    duoxuanAmountBetsMap,
    currentPillarIndex,
    hasCurrentPillar,
    numberPillarMap,
    selectedPillarNumbers,
    isPillarsContinuous,
    activeXingpengBetCounts,
    activeTiandipengBetCounts,
    bindEvents,
    getGamesFromWs,
    getGameFromWs,
    postCurrentXingpengBetsToWs,
    postCurrentTiandipengBetsToWs,
    postCurrentDuoxuanBetsToWs,
    getOrdersFromWs,
    getGameResultsFromWs,
    hasSelectedNumbers,
    isSameSelectedNumbers,
    clearSelectedNumbers,
    clearSelectedSymbols,
    clearQiuseSelectedBetTypes,
    toggleSelectedNumber,
    toggleSelectedSymbol,
    toggleQiuseSelectedBetType,
    addSelectedNumbers,
    resetNumberPickers,
    resetSymbolPickers,
    clearBets,
    updateShengxiaoBet,
    incrementShengxiaoBet,
    clearShengxiaoBets,
    deleteShengxiaoBet,
    updateXingpengBetAmount,
    incrementXingpengBetAmount,
    resetXingpengBetAmounts,
    updateTiandipengBetAmount,
    incrementTiandipengBetAmount,
    resetTiandipengBetAmounts,
    updateDuoxuanBetAmount,
    incrementDuoxuanBetAmount,
    resetDuoxuanBetAmounts,
    getPillarNumbers,
    getFirstEmptyPillarIndex,
    hasEmptyPillarInRange,
    resetCurrentPillarIndex,
    setCurrentPillarIndex,
    isSamePillarNumbers,
    togglePillarNumber,
    addPillarNumbers,
    clearPillarNumbers,
    clearAllPillarsNumbers,
  }
})
