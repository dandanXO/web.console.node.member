import { defineStore } from 'pinia'
import BigNumber from 'bignumber.js'
import { ref, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import {
  ErrorCode,
  ControlMode,
  QiuseTypes,
  type GameInfo,
  type SocketResponseData,
  type MainPlayType,
  type GameTypeId,
  type PlayControlRenderOption,
  type Step,
  type StepData,
  type Slip,
  type Order,
  type SpanStatus,
  type QiuseColors,
  type SpanInfo,
  type XingpengBetCountType,
} from '@/types'
import { useSocketStore, useAuthStore, useAppStore } from '@/stores'
import {
  DEFAULT_NUMBERS_COUNT,
  gameTypeIdTitleMap,
  lianpengPlayIdMap,
  qiuseBetTypeToSymbolMap,
  zhupengPlayIdMap,
} from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'
import { isErrorCodeWithinSeries } from '@/utils/error'
import {
  useZhengmaStepPlayData,
  useQiuseStepPlayData,
  useSelectedNumbers,
  useZhupengPicker,
  useXingpengNavId,
  useXingpengBetAmounts,
  useXingpengStepPlayDataMap,
  useTiandipengNavId,
  useTiandipengBetAmounts,
  useTiandipengStepPlayDataMap,
} from '@/composables'
import {
  getLianpengSet,
  getShuangLianpengSet,
  getShuangxingLianzhupengSet,
  getZhupengSet,
} from '@/utils/peng'

interface TestBetConfirmSlipInfo {
  number?: string
  reward_rate: string
  amount: string
  serial?: string // 對應 Qiuse 的 serial
  symbol?: string // 對應 Qiuse 的 symbol
}

interface TestBetConfirmSlip {
  play_id: string
  slipInfo: TestBetConfirmSlipInfo[]
}

export const useGameStore = defineStore('game', () => {
  const route = useRoute()
  const router = useRouter()
  const appStore = useAppStore()
  const authStore = useAuthStore()
  const socketStore = useSocketStore()

  // 下注明細: 用以呼叫"送出注單 API" 的 raw data object
  const betsMap = ref(new Map<number, number>())
  // 球色下注明細: 用以呼叫"送出注單 API" 的 raw data object
  const qiuseBetsMap = ref(new Map<string, number>())

  // 當 03.99 回傳測試注單錯誤時, 用以記錄錯誤的注單, key值為錯誤代碼, value為錯誤注單的號碼array
  const testBetErrors = ref<{ code: number; numbers: string[] }[]>([])
  const qiuseTestBetErrors = ref<
    { code: number; errorInfo: { number: string; symbol: string }[] }[]
  >([])

  // 當 03.99 回傳測試注單成功時, 用以記錄成功注單以展示 user preview
  const testBetConfirmSlips = ref<TestBetConfirmSlip[]>([])
  const testBetConfirmTotalAmount = ref<string>()
  const testBetConfirmTotalSlips = ref<number>()

  // 選號器(NumberPicker)下注狀態: 當選號器按下"加入注單"時, 加入 betsMap 並且清空選號器狀態
  const numberPickerBetsMap = ref(new Map<number, number>())

  const numberPickerTotalBetUnits = computed(() => {
    return Array.from(numberPickerBetsMap.value.values()).reduce(
      (total, betUnits) => new BigNumber(total).plus(betUnits || 0).toString(),
      '0',
    )
  })

  const qiuseNumberPickerTotalBetUnits = computed(() => {
    return Array.from(qiuseBetsMap.value.values()).reduce(
      (total, betUnits) => new BigNumber(total).plus(betUnits || 0).toString(),
      '0',
    )
  })

  // 選號器每個號碼對應的 PlayControlRenderOption (賠率,退水,封號...etc., 聚合後的 PlayControl 資訊)
  const playControlRenderOptionMap = ref(new Map<string, PlayControlRenderOption>())

  // 遊戲下注明細
  const gameOrders = ref<Order[]>()

  const gameInfoList = ref<GameInfo[]>([])
  const qiuseSelectedBetTypesSet = ref(new Set<string>())
  const warningNumbersSet = ref(new Set<number>())
  const maxBetCap = ref<number>(2400000)
  const maxBetUnits = ref<number>(10)
  const minBetUnits = ref<number>(0.01)
  const currentGameId = ref()
  const currentGameInfo = ref<GameInfo | undefined>()
  const currentPlayId = ref<MainPlayType>(appStore.getDefaultPlayId())
  const zhengmaBallIndex = ref<string>('1')
  const currentGameNumbersCount = ref<number>(DEFAULT_NUMBERS_COUNT)
  const currentSpanInfo = computed<SpanInfo | undefined>(() => currentGameInfo.value?.span)

  const isOddsGame = computed<boolean>(() => authStore.userControlMode === ControlMode.odds)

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

  const {
    currentTiandipengNavId,
    isTianLianpeng,
    isTianLianpengLike,
    isTianZhupeng,
    isTianZhupengLike,
  } = useTiandipengNavId()

  const {
    selectedNumbersSet,
    sortedSelectedNumbers,
    hasSelectedNumbers,
    isSameSelectedNumbers,
    clearSelectedNumbers,
    toggleSelectedNumber,
    addSelectedNumbers,
  } = useSelectedNumbers()

  const {
    setZhengmaStepPlayData,
    isZhengmaNumberEnabled,
    getZhengmaNumberRetainRateObject,
    getZhengmaNumberRewardRateObject,
  } = useZhengmaStepPlayData()

  const {
    setXingpengStepPlayDataMap,
    getXingpengNumberRewardOptionMap,
    getXingpengNumberRetainOptionMap,
    isXingpengNumberEnabled,
  } = useXingpengStepPlayDataMap()

  const {
    setTiandipengStepPlayDataMap,
    getTiandipengNumberRewardOptionMap,
    getTiandipengNumberRetainOptionMap,
    isTiandipengNumberEnabled,
  } = useTiandipengStepPlayDataMap()

  const {
    getQiuseOddsObject,
    setQiuseStepPlayData,
    getQiuseNumberGeneralRetainRateObject,
    getQiuseNumberGeneralRewardRateObject,
    getQiuseNumberSpecialRetainRateObject,
    getQiuseNumberSpecialRewardRateObject,
  } = useQiuseStepPlayData()

  const {
    xingpengAmountBetsMap,
    updateXingpengBetAmount,
    incrementXingpengBetAmount,
    resetXingpengBetAmounts,
  } = useXingpengBetAmounts()

  const {
    tiandipengAmountBetsMap,
    updateTiandipengBetAmount,
    incrementTiandipengBetAmount,
    resetTiandipengBetAmounts,
  } = useTiandipengBetAmounts()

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

  const activeXingpengSets = computed<Partial<Record<XingpengBetCountType, number>>>(() => {
    if (isLianpeng.value)
      return {
        XINGPENG2: getLianpengSet(selectedNumbersSet.value.size, 2),
        XINGPENG3: getLianpengSet(selectedNumbersSet.value.size, 3),
        XINGPENG4: getLianpengSet(selectedNumbersSet.value.size, 4),
      }

    const lenOfEachPillarNums = Object.values(pillarNumbersMap.value).map((nums) => nums.length)

    if (isZhupeng.value)
      return {
        XINGPENG2: getZhupengSet(lenOfEachPillarNums, 2),
        XINGPENG3: getZhupengSet(lenOfEachPillarNums, 3),
        XINGPENG4: getZhupengSet(lenOfEachPillarNums, 4),
      }

    if (isShuangxingLianzhupeng.value) {
      const l = getPillarNumbers(0).length
      const r = getPillarNumbers(1).length
      return { XINGPENG3: !l || !r ? 0 : getShuangxingLianzhupengSet(l, r) }
    }

    if (isShuanglianpeng.value) {
      const l1 = getPillarNumbers(0).length
      const l2 = getPillarNumbers(1).length
      return { XINGPENG4: !l1 || !l2 ? 0 : getShuangLianpengSet(l1, l2) }
    }

    return {}
  })

  const taihaoBetAmount = ref(0)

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

  watch(currentPlayId, () => {
    zhengmaBallIndex.value = '1'
  })

  const updateGameInfoList = (games: GameInfo[]) => {
    gameInfoList.value = games
  }

  const resetPlayId = () => {
    currentPlayId.value = appStore.getDefaultPlayId()
  }

  const setPlayControlRenderOptionMap = (data: StepData) => {
    if (!authStore.userControlMode || !authStore.userControlType || !authStore.userControlGroup)
      return

    const playData =
      data.option.play[currentPlayId.value as Exclude<MainPlayType, 'ZHENGMA' | 'QIUSE'>]
    if (!playData || !('CF0' in playData)) return

    playControlRenderOptionMap.value.clear()

    Object.entries(playData.CF0.number).forEach(([key, value]) => {
      playControlRenderOptionMap.value.set(key, {
        number: key,
        enabled: value.enabled,
        amount: value.amount,
      })
    })

    const controlModeData =
      playData[authStore.userControlMode][authStore.userControlType][authStore.userControlGroup]
        .number
    if (controlModeData) {
      Object.entries(controlModeData).forEach(([key, value]) => {
        const existingData = playControlRenderOptionMap.value.get(key)
        if (existingData) {
          playControlRenderOptionMap.value.set(key, {
            ...existingData,
            ...value,
          })
        }
      })
    }
  }

  const setGameOrders = (orders: Order[]) => {
    gameOrders.value = orders.map((order) => {
      try {
        const parsedData = JSON.parse(order.data || '{}')
        return {
          ...order,
          slips: parsedData.slips || [],
        }
      } catch (e) {
        return {
          ...order,
          slips: [],
        }
      }
    })
  }

  const generateTestBetErrors = (orders: Order[]) => {
    const errorMap = new Map<number, string[]>()

    orders.forEach((order) => {
      order.slips.forEach((slip) => {
        if (slip.error) {
          const errorCode = slip.error.code
          const existingErrors = errorMap.get(errorCode) || []
          slip.data?.data?.number &&
            errorMap.set(errorCode, [...existingErrors, slip.data.data.number])
        }
      })
    })

    testBetErrors.value = Array.from(errorMap.entries()).map(([code, numbers]) => ({
      code,
      numbers: numbers.sort(),
    }))
  }

  const generateQiuseTestBetErrors = (orders: Order[]) => {
    const errorMap = new Map<number, { number: string; symbol: string }[]>()

    orders.forEach((order) => {
      order.slips.forEach((slip) => {
        if (slip.error) {
          const errorCode = slip.error.code
          const existingErrors = errorMap.get(errorCode) || []
          slip.data?.data?.number &&
            errorMap.set(errorCode, [
              ...existingErrors,
              { number: slip.data.data.number, symbol: slip.data.data.symbol || '' },
            ])
        }
      })
    })

    qiuseTestBetErrors.value = Array.from(errorMap.entries()).map(([code, errorInfo]) => ({
      code,
      errorInfo: errorInfo.sort(),
    }))
  }

  const generateTestBetConfirmSlips = (orders: Order[]) => {
    const confirmMap = new Map<string, TestBetConfirmSlipInfo[]>()

    orders.forEach((order) => {
      order.slips.forEach((slip) => {
        if (currentPlayId.value !== 'QIUSE') {
          if (!slip.data?.data?.number || !slip.reward_rate || !slip.amount) return

          const existingSlips = confirmMap.get(order.play_id || '') || []
          confirmMap.set(order.play_id || '', [
            ...existingSlips,
            {
              number: slip.data.data.number,
              reward_rate: slip.reward_rate,
              amount: slip.amount,
              serial: slip.data.data.serial,
              symbol: slip.data.data.symbol,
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
            },
          ])
        }
      })
    })

    testBetConfirmSlips.value = Array.from(confirmMap.entries()).map(([play_id, slipInfo]) => ({
      play_id,
      slipInfo: slipInfo.sort((a, b) => {
        if (currentPlayId.value !== 'QIUSE') {
          return a.number!.localeCompare(b.number!)
        } else {
          return (a.symbol?.length || 0) - (b.symbol?.length || 0)
        }
      }),
    }))
  }

  const generateTestBetConfirmTotalAmount = (orders: Order[]) => {
    testBetConfirmTotalAmount.value = orders.reduce(
      (total, order) => new BigNumber(total).plus(order.amount || 0).toString(),
      '0',
    )
  }

  const generateTestBetConfirmTotalSlips = (orders: Order[]) => {
    testBetConfirmTotalSlips.value = orders.reduce((total, order) => total + order.slips.length, 0)
  }

  const bindEvents = () => {
    // WS: 00.02
    socketStore.on('RSP.SUBSCRIBE.games', () => {
      /**
       * TODO:
       * - 等候 0002 回傳資料完善, 目前資料不足
       * - 這個 ws action 未來會監聽訂閱之遊戲內容資料更動, 這邊未來加上資料更動的 handler
       */
    })

    // WS: 02.03
    socketStore.on('RSP.GET.games', (data: SocketResponseData<{ games: GameInfo[] }>) => {
      if (data.err === ErrorCode.success) {
        updateGameInfoList(data.msg.games)
      }
    })

    // WS: 02.03
    socketStore.on('PUSH.games', (data: SocketResponseData<{ games: GameInfo[] }>) => {
      if (data.err === ErrorCode.success) {
        updateGameInfoList(data.msg.games)
      }
    })

    // WS: 02.04
    socketStore.on('RSP.GET.game', (data: SocketResponseData<{ game: GameInfo }>) => {
      if (data.err === ErrorCode.success) {
        if (data.msg.game.data?.numbers.length) {
          currentGameInfo.value = data.msg.game
          currentGameNumbersCount.value = data.msg.game.data?.numbers.length
        }
      }
    })

    // WS: 02.04
    socketStore.on('PUSH.game', (data: SocketResponseData<{ game: GameInfo }>) => {
      if (data.err === ErrorCode.success) {
        if (data.msg.game.data?.numbers.length) {
          currentGameInfo.value = data.msg.game
          currentGameNumbersCount.value = data.msg.game.data?.numbers.length
        }
      }
    })

    // WS: 03.99
    socketStore.on(
      'RSP.POST.bet',
      (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
        if (data.msg.test) {
          if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
            if (currentPlayId.value === 'QIUSE') {
              generateQiuseTestBetErrors(data.msg.orders)
            } else {
              generateTestBetErrors(data.msg.orders)
            }
          } else if (data.err === ErrorCode.success) {
            generateTestBetConfirmSlips(data.msg.orders)
            generateTestBetConfirmTotalAmount(data.msg.orders)
            generateTestBetConfirmTotalSlips(data.msg.orders)
          }
        } else {
          if (data.err === ErrorCode.success) {
            clearBets()
            clearQiuseBets()
          }
        }
      },
    )

    // WS: 04.02
    socketStore.on('RSP.GET.game.step.play', (data: SocketResponseData<{ step: Step }>) => {
      if (data.err === ErrorCode.success) {
        const step = data.msg.step
        if (step.play_id === 'ZHENGMA' && step.data.option.play.ZHENGMA) {
          setZhengmaStepPlayData(step.data.option.play.ZHENGMA)
        } else if (step.play_id === 'QIUSE' && step.data.option.play.QIUSE) {
          setQiuseStepPlayData(step.data.option.play.QIUSE)
        } else if (step.play_id === 'XINGPENG' && step.data.option.play) {
          setXingpengStepPlayDataMap(step.data.option.play)
        } else {
          setPlayControlRenderOptionMap(step.data)
        }
      }
    })

    // WS: 04.02
    socketStore.on('PUSH.game.step.play', (data: SocketResponseData<{ step: Step }>) => {
      if (data.err === ErrorCode.success) {
        const step = data.msg.step
        if (step.play_id === 'ZHENGMA' && step.data.option.play.ZHENGMA) {
          setZhengmaStepPlayData(step.data.option.play.ZHENGMA)
        } else if (step.play_id === 'QIUSE' && step.data.option.play.QIUSE) {
          setQiuseStepPlayData(step.data.option.play.QIUSE)
        } else if (step.play_id === 'XINGPENG' && step.data.option.play) {
          setXingpengStepPlayDataMap(step.data.option.play)
        } else {
          setPlayControlRenderOptionMap(step.data)
        }
      }
    })

    // WS: 05.01
    socketStore.on('RSP.GET.game.span.orders', (data: SocketResponseData<{ orders: Order[] }>) => {
      if (data.err === ErrorCode.success) {
        setGameOrders(data.msg.orders)
      }
    })
  }

  const subscribeGamesFromWs = (games: { id: string }[]) => {
    // WS: 00.02
    socketStore.emit({
      action: 'REQ.SUBSCRIBE.games',
      data: {
        games,
      },
    })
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
      getGameFromWs(newGameId)
    },
    {
      immediate: true,
    },
  )

  const postCurrentBetsToWs = ({ isTest = false }: { isTest?: boolean } = {}) => {
    if (!currentGameInfo.value?.span?.id || !currentGameId.value) return

    const slips: Slip[] = []
    if (isOddsGame.value) {
      if (numberPickerBetsMap.value.size === 0) return

      numberPickerBetsMap.value.forEach((unit, number) => {
        if (BigNumber(unit).gt(0)) {
          const slipBaseData = {
            number: padLeadingZero(number, 2),
            amount: String(unit),
          }

          const slipData =
            currentPlayId.value === 'ZHENGMA'
              ? { ...slipBaseData, serial: zhengmaBallIndex.value }
              : slipBaseData

          slips.push({
            play_id: currentPlayId.value,
            data: slipData,
          })
        }
      })
    } else {
      if (betsMap.value.size === 0) return

      betsMap.value.forEach((unit, number) => {
        if (BigNumber(unit).gt(0)) {
          const slipBaseData = {
            number: padLeadingZero(number, 2),
            unit: String(unit),
          }

          const slipData =
            currentPlayId.value === 'ZHENGMA'
              ? { ...slipBaseData, serial: zhengmaBallIndex.value }
              : slipBaseData

          slips.push({
            data: slipData,
          })
        }
      })
    }

    const order: Order = {
      game_id: currentGameId.value,
      play_id: currentPlayId.value,
      span_id: currentGameInfo.value.span.id,
      slips,
    }

    // WS: 03.99
    socketStore.emit({
      action: 'REQ.POST.bet',
      data: {
        test: isTest,
        orders: [order],
      },
    })
  }

  const postCurrentXingpengBetsToWs = ({ isTest = false }: { isTest?: boolean } = {}) => {
    if (!currentGameInfo.value?.span?.id || !currentGameId.value) return

    const orders: Order[] = []

    if (isLianpeng.value) {
      xingpengAmountBetsMap.value.forEach((amount, betType) => {
        if (BigNumber(amount).gt(0)) {
          const sets = [sortedSelectedNumbers.value.map((n) => padLeadingZero(n, 2))]
          orders.push({
            game_id: currentGameId.value,
            play_id: lianpengPlayIdMap[betType],
            span_id: currentGameInfo.value!.span!.id,
            slips: [
              {
                data: {
                  sets,
                  amount: String(amount),
                },
              },
            ],
          })
        }
      })
    } else if (isZhupeng.value) {
      xingpengAmountBetsMap.value.forEach((amount, betType) => {
        if (BigNumber(amount).gt(0)) {
          const sets = Object.values(pillarNumbersMap.value).map((n) =>
            n.map((n) => padLeadingZero(n, 2)),
          )
          orders.push({
            game_id: currentGameId.value,
            play_id: zhupengPlayIdMap[betType],
            span_id: currentGameInfo.value!.span!.id,
            slips: [
              {
                data: {
                  sets,
                  amount: String(amount),
                },
              },
            ],
          })
        }
      })
    } else if (isShuangxingLianzhupeng.value) {
      const amount = xingpengAmountBetsMap.value.get('XINGPENG3')
      if (amount && BigNumber(amount).gt(0)) {
        const sets = [
          pillarNumbersMap.value[0].map((n) => padLeadingZero(n, 2)),
          pillarNumbersMap.value[1].map((n) => padLeadingZero(n, 2)),
        ]
        orders.push({
          game_id: currentGameId.value,
          play_id: 'XINGPENG3_LIANZHUPENG',
          span_id: currentGameInfo.value!.span!.id,
          slips: [
            {
              data: {
                sets,
                amount: String(amount),
              },
            },
          ],
        })
      }
    } else if (isShuanglianpeng.value) {
      const amount = xingpengAmountBetsMap.value.get('XINGPENG4')
      if (amount && BigNumber(amount).gt(0)) {
        const sets = [
          pillarNumbersMap.value[0].map((n) => padLeadingZero(n, 2)),
          pillarNumbersMap.value[1].map((n) => padLeadingZero(n, 2)),
        ]
        orders.push({
          game_id: currentGameId.value,
          play_id: 'XINGPENG4_SHUANGLIANPENG',
          span_id: currentGameInfo.value!.span!.id,
          slips: [
            {
              data: {
                sets,
                amount: String(amount),
              },
            },
          ],
        })
      }
    }

    console.log(orders)

    // WS: 03.99
    socketStore.emit({
      action: 'REQ.POST.bet',
      data: {
        test: isTest,
        orders: orders,
      },
    })
  }

  const getGamePlayStep = ({ gameId, playId }: { gameId: GameTypeId; playId: MainPlayType }) => {
    // WS: 04.02
    socketStore.emit({
      action: 'REQ.GET.game.step.play',
      data: {
        route: {
          game_id: gameId,
          play_id: playId,
        },
      },
    })
  }

  watch([currentGameId, currentPlayId], ([newGameId, newPlayId]) => {
    getGamePlayStep({ gameId: newGameId, playId: newPlayId })
  })

  const getOrdersFromWs = ({
    page = 1,
    size = 20,
    status,
    gameId,
    spanId,
  }: {
    page?: number
    size?: number
    status?: SpanStatus
    gameId: GameTypeId
    spanId: string
  }) => {
    // WS: 05.01
    socketStore.emit({
      action: 'REQ.GET.game.span.orders',
      data: {
        route: {
          game_id: gameId,
          span_id: spanId,
        },
        query: {
          page,
          size,
          status,
        },
      },
    })
  }

  const clearQiuseSelectedBetTypes = () => {
    qiuseSelectedBetTypesSet.value.clear()
  }

  // 覆蓋更新單一選號器 NumberPicker 下注單位
  const updateNumberPickerBet = ({ number, units }: { number: number; units: number }) => {
    // TODO: Need to validate both number & units (SL-100)
    numberPickerBetsMap.value.set(number, units)
  }

  // 增加單一選號器 NumberPicker 下注單位
  const incrementNumberPickerBet = ({
    number,
    incrementUnits,
  }: {
    number: number
    incrementUnits: number
  }) => {
    const currentUnits = numberPickerBetsMap.value.get(number) || 0
    const newUnits = new BigNumber(currentUnits).plus(incrementUnits).toNumber()
    console.log(incrementUnits, currentUnits, newUnits)
    // TODO: Need to validate both number & newUnits (SL-100)
    numberPickerBetsMap.value.set(number, newUnits)
  }

  const incrementSelectedNumbersBetUnits = (incrementUnits: number) => {
    selectedNumbersSet.value.forEach((num) => {
      // 1. 此 number 已有 units 數據存在於 numberPickerBetsMap
      if (numberPickerBetsMap.value.has(num)) {
        const originalBetUnits = numberPickerBetsMap.value.get(num) || 0
        numberPickerBetsMap.value.set(num, originalBetUnits + incrementUnits)
      }
      // 2. 此 number 尚未有 units 數據存在於 numberPickerBetsMap
      else {
        numberPickerBetsMap.value.set(num, incrementUnits)
      }
    })
  }

  const toggleQiuseSelectedBetType = (qiuseColor: QiuseColors, qiuseType: QiuseTypes) => {
    if (qiuseSelectedBetTypesSet.value.has(`${qiuseColor}-${qiuseType}`)) {
      qiuseSelectedBetTypesSet.value.delete(`${qiuseColor}-${qiuseType}`)
    } else {
      qiuseSelectedBetTypesSet.value.add(`${qiuseColor}-${qiuseType}`)
    }
  }

  const clearNumberPickerBets = () => {
    numberPickerBetsMap.value.clear()
  }

  const resetNumberPickers = () => {
    clearNumberPickerBets()
    taihaoBetAmount.value = 0
    selectedNumbersSet.value.clear()
  }

  // FIXME: 舊版信用版有購物車概念時的下注 function, 實作信用版時需要判別是否仍需要此 function
  // 將選號器輸入狀態加入注單, 並且清空選號器狀態
  const placeNumberPickerBets = () => {
    numberPickerBetsMap.value.forEach((units, num) => {
      // 1. 此 number 已有 units 數據存在於 betsMap
      if (betsMap.value.has(num)) {
        const originalBetUnits = betsMap.value.get(num) || 0
        betsMap.value.set(num, originalBetUnits + units)
      }
      // 2. 此 number 尚未有 units 數據存在於 betsMap
      else {
        betsMap.value.set(num, units)
      }
    })

    resetNumberPickers()
  }

  const deleteBet = (betNumber: number) => {
    betsMap.value.delete(betNumber)
  }

  const clearBets = () => {
    if (isOddsGame.value) {
      resetNumberPickers()
    } else {
      betsMap.value.clear()
    }
  }

  const updateQiuseBet = ({
    color,
    betType,
    units,
  }: {
    color: QiuseColors
    betType: QiuseTypes
    units: number
  }) => {
    qiuseBetsMap.value.set(`${color}-${betType}`, units)
  }

  const incrementQiuseBet = ({
    color,
    betType,
    incrementUnits,
  }: {
    color: QiuseColors
    betType: QiuseTypes
    incrementUnits: number
  }) => {
    const currentUnits = qiuseBetsMap.value.get(`${color}-${betType}`) || 0
    const newUnits = new BigNumber(currentUnits).plus(incrementUnits).toNumber()
    qiuseBetsMap.value.set(`${color}-${betType}`, newUnits)
  }

  const clearQiuseBets = () => {
    qiuseBetsMap.value.clear()
  }

  const deleteQiuseBet = ({ color, betType }: { color: QiuseColors; betType: QiuseTypes }) => {
    qiuseBetsMap.value.delete(`${color}-${betType}`)
  }

  const postCurrentQiuseBetsToWs = ({
    isTest = false,
    ballIndex = 0,
  }: { isTest?: boolean; ballIndex?: number } = {}) => {
    if (!currentGameInfo.value?.span?.id || !currentGameId.value) return
    const slips: {
      data: {
        serial: string
        amount: string
        symbol: string
      }
    }[] = []

    if (isOddsGame.value) {
      if (qiuseBetsMap.value.size === 0) return

      const serial = ballIndex === 0 ? 'special_1' : `general_${ballIndex}`

      qiuseBetsMap.value.forEach((unit, betTypeKey) => {
        if (!BigNumber(unit).gt(0)) return

        const [color, betType] = betTypeKey.split('-')
        const baseSymbol = color.toUpperCase()[0]
        const suffix = qiuseBetTypeToSymbolMap[betType as QiuseTypes] || ''
        const symbol = `${baseSymbol}${suffix}`

        slips.push({
          data: {
            serial,
            amount: unit.toString(),
            symbol,
          },
        })
      })
    } else {
      // TODO: 信用版下注
    }

    const order: Order = {
      game_id: currentGameId.value,
      play_id: currentPlayId.value,
      span_id: currentGameInfo.value.span.id,
      slips,
    }

    // WS: 03.99
    socketStore.emit({
      action: 'REQ.POST.bet',
      data: {
        test: isTest,
        orders: [order],
      },
    })
  }

  return {
    betsMap,
    qiuseBetsMap,
    testBetErrors,
    qiuseTestBetErrors,
    testBetConfirmSlips,
    testBetConfirmTotalAmount,
    testBetConfirmTotalSlips,
    numberPickerBetsMap,
    numberPickerTotalBetUnits,
    qiuseNumberPickerTotalBetUnits,
    playControlRenderOptionMap,
    gameOrders,
    gameInfoList,
    selectedNumbersSet,
    qiuseSelectedBetTypesSet,
    warningNumbersSet,
    maxBetCap,
    maxBetUnits,
    minBetUnits,
    currentGameId,
    currentGameInfo,
    currentPlayId,
    currentXingpengNavId,
    isLianpeng,
    isThreeZhongTwo,
    isTwoZhongTe,
    isLianpengLike,
    isZhupeng,
    isShuangxingLianzhupeng,
    isShuanglianpeng,
    isZhupengLike,
    currentTiandipengNavId,
    isTianLianpeng,
    isTianLianpengLike,
    isTianZhupeng,
    isTianZhupengLike,
    zhengmaBallIndex,
    taihaoBetAmount,
    currentGameNumbersCount,
    currentSpanInfo,
    isOddsGame,
    sortedSelectedNumbers,
    xingpengAmountBetsMap,
    tiandipengAmountBetsMap,
    currentPillarIndex,
    hasCurrentPillar,
    numberPillarMap,
    selectedPillarNumbers,
    isPillarsContinuous,
    activeXingpengSets,
    resetPlayId,
    bindEvents,
    subscribeGamesFromWs,
    getGamesFromWs,
    postCurrentBetsToWs,
    postCurrentXingpengBetsToWs,
    postCurrentQiuseBetsToWs,
    getGamePlayStep,
    getOrdersFromWs,
    hasSelectedNumbers,
    isSameSelectedNumbers,
    clearSelectedNumbers,
    clearQiuseSelectedBetTypes,
    updateNumberPickerBet,
    incrementNumberPickerBet,
    incrementSelectedNumbersBetUnits,
    toggleSelectedNumber,
    toggleQiuseSelectedBetType,
    addSelectedNumbers,
    clearNumberPickerBets,
    resetNumberPickers,
    placeNumberPickerBets,
    deleteBet,
    clearBets,
    setXingpengStepPlayDataMap,
    getXingpengNumberRewardOptionMap,
    getXingpengNumberRetainOptionMap,
    isXingpengNumberEnabled,
    setTiandipengStepPlayDataMap,
    getTiandipengNumberRewardOptionMap,
    getTiandipengNumberRetainOptionMap,
    isTiandipengNumberEnabled,
    getQiuseOddsObject,
    updateQiuseBet,
    incrementQiuseBet,
    clearQiuseBets,
    deleteQiuseBet,
    isZhengmaNumberEnabled,
    getZhengmaNumberRetainRateObject,
    getZhengmaNumberRewardRateObject,
    getQiuseNumberGeneralRetainRateObject,
    getQiuseNumberGeneralRewardRateObject,
    getQiuseNumberSpecialRetainRateObject,
    getQiuseNumberSpecialRewardRateObject,
    updateXingpengBetAmount,
    incrementXingpengBetAmount,
    resetXingpengBetAmounts,
    updateTiandipengBetAmount,
    incrementTiandipengBetAmount,
    resetTiandipengBetAmounts,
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
