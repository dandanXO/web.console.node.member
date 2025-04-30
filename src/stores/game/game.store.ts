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
  type PlayControlRenderOption,
  type Step,
  type StepData,
  type Slip,
  type Order,
  type OrderDataType,
  type GameOrderTotalSummary,
  type SpanStatus,
  type QiuseColors,
  type SpanInfo,
  type XingpengBetCountType,
  type DuoxuanBuzhongPlayType,
  type ShuangmianSymbol,
  type DetailPlayType,
  type ShuangmianPlayType,
  type XingpengReqOrder,
  type XingpengBetReqMsg,
  type GameResult,
  type DuoxuanReqOrder,
  type DuoxuanReqSlip,
  type DuoxuanBetReqMsg,
  type TiandipengBetCountType,
  type PageInfo,
  type DuoxuanPlayType,
  type ShengxiaoShuangmianPlayType,
  type ShengxiaoTemaPlayType,
  type ZodiacType,
} from '@/types'
import { useSocketStore, useAuthStore, useAppStore } from '@/stores'
import {
  DEFAULT_NUMBERS_COUNT,
  DUOXUAN_MIN_NUMS,
  DEFAULT_GAME_RESULT,
  gameTypeIdTitleMap,
  lianpengPlayIdMap,
  qiuseBetTypeToSymbolMap,
  zhupengPlayIdMap,
} from '@/utils/constants'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'
import { isTaihaoTewei3 } from '@/utils/game'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { isPlayTypeWithSymbol, isShengxiaoPlayType, isShuangmianPlayType } from '@/utils/play'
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
  useDuoxuanBetAmounts,
  useDuoxuanStepPlayDataMap,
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

interface CreateOrderParams {
  slips: Slip[]
  spanId: string
  gameId: GameTypeId
  playId: DetailPlayType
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

/**
 * 函式命名邏輯：
 *
 * - generate* 開頭函式：建立新的資料結構，通過轉換或處理現有資料，通常含有業務邏輯或複雜條件處理
 *   範例1：generateSlips() 根據當前狀態建立新的 Slip 物件
 *   範例2：generateOrders() 根據當前狀態建立新的 Order 物件
 *
 * - get* 開頭函式：取得或存取現有資料，僅進行最小程度的轉換
 *   範例1：getTestBetConfirmSlips() 取得測試注單資料
 *   範例2：getTestBetConfirmTotalSlips() 取得測試注單總數
 *
 * - update* 開頭函式：更新現有資料結構，通常是從 WebSocket 接收到的資料
 *   範例1：updateCurrentGame() 更新當前遊戲資料
 *   範例2：updateGameInfoList() 更新遊戲資料
 */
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
  // 生肖下注明細: 用以呼叫"送出注單 API" 的 raw data object
  const shengxiaoBetsMap = ref(new Map<string, number>())

  // 當 03.99 回傳測試注單錯誤時, 用以記錄錯誤的注單, key值為錯誤代碼, value為錯誤注單的號碼array
  const testBetErrors = ref<TestBetError[]>([])
  const qiuseTestBetErrors = ref<{ code: number; errorInfo: { symbol: string }[] }[]>([])
  const shengxiaoTestBetErrors = ref<{ code: number; errorInfo: { symbol: string }[] }[]>([])

  // 當 03.99 回傳測試注單成功時, 用以記錄成功注單以展示 user preview
  const testBetConfirmSlips = ref<TestBetConfirmSlip[]>([])
  const testBetConfirmTotalAmount = ref<string>()
  const testBetConfirmTotalSlips = ref<number>()

  // TODO: 此 numberPickerBetsMap 應該獨立為全車特碼正碼來使用，其餘玩法要有自己的 mpa instance, 並且 rename
  // 選號器(NumberPicker)下注狀態: 當選號器按下"加入注單"時, 加入 betsMap 並且清空選號器狀態
  const numberPickerBetsMap = ref(new Map<number, number>())

  // 雙面選號器(ShuangmianNumberPicker)下注狀態
  const shuangmianBetsMap = ref(new Map<ShuangmianSymbol, number>())

  const numberPickerTotalBetUnits = computed(() => {
    return Array.from(numberPickerBetsMap.value.values()).reduce(
      (total, betUnits) => new BigNumber(total).plus(betUnits || 0).toString(),
      '0',
    )
  })

  const symbolPickerTotalBetUnits = computed(() => {
    return Array.from(shuangmianBetsMap.value.values()).reduce(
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

  const shengxiaoPickerTotalBetUnits = computed(() => {
    return Array.from(shengxiaoBetsMap.value.values()).reduce(
      (total, betUnits) => new BigNumber(total).plus(betUnits || 0).toString(),
      '0',
    )
  })

  // 選號器每個號碼對應的 PlayControlRenderOption (賠率,退水,封號...etc., 聚合後的 PlayControl 資訊)
  const playControlRenderOptionMap = ref(new Map<string, PlayControlRenderOption>())

  const playControlShuangmianRenderOptionMap = ref(new Map<string, PlayControlRenderOption>())

  // For TAIHAO & TEWEI3
  const playControlSetRenderOptionMap = ref(new Map<string, PlayControlRenderOption>())

  // 遊戲下注明細
  const gameOrders = ref<Order<OrderDataType>[]>()
  const gameOrderTotalSummary = ref<GameOrderTotalSummary>()
  const gameOrderPageInfo = ref<PageInfo>()
  // 遊戲開獎結果
  const gameResults = ref<GameResult[]>([])
  const gameResultPageInfo = ref<PageInfo>()

  const availableGames = ref<GameSetting[]>([])
  const qiuseSelectedBetTypesSet = ref(new Set<string>())
  const warningNumbersSet = ref(new Set<number>())
  const maxBetCap = ref<number>(2400000)
  const maxBetUnits = ref<number>(10)
  const minBetUnits = ref<number>(0.01)
  const currentGameId = ref()
  const currentGameSetting = ref<GameSetting | undefined>()
  const currentPlayId = ref<MainPlayType>(appStore.getDefaultPlayId())
  const isDuoxuanFuxuan = computed(() =>
    ['DUOXUANBUZHONG_FUXUAN', 'DUOXUANZHONG_FUXUAN'].includes(currentPlayId.value),
  )
  const isDuoxuanDuozu = computed(() =>
    ['DUOXUANBUZHONG_DUOZU', 'DUOXUANZHONG_DUOZU'].includes(currentPlayId.value),
  )
  const zhengmaBallIndex = ref<string>('1')
  const currentDuoxuanId = ref<DuoxuanBuzhongPlayType>('DUOXUANBUZHONG05')
  const currentShengxiaoShuangmianId = ref<ShengxiaoShuangmianPlayType>('TEMA')
  const currentShengxiaoTemaId = ref<ShengxiaoTemaPlayType>('ERXIAO')
  const currentGameNumbersCount = ref<number>(DEFAULT_NUMBERS_COUNT)
  const currentSpanInfo = computed<SpanInfo | undefined>(() => currentGameSetting.value?.span)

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

  const {
    setZhengmaStepPlayData,
    isZhengmaNumberEnabled,
    getZhengmaNumberRetainRateObject,
    getZhengmaNumberRewardRateObject,
    getZhengmaShuangmianRewardRateObject,
    getZhengmaShuangmianRetainRateObject,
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
    setDuoxuanStepPlayDataMap,
    getDuoxuanNumberRewardOptionMap,
    getDuoxuanNumberRetainOptionMap,
    isDuoxuanNumberEnabled,
  } = useDuoxuanStepPlayDataMap()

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

  const {
    duoxuanAmountBetsMap,
    updateDuoxuanBetAmount,
    incrementDuoxuanBetAmount,
    resetDuoxuanBetAmounts,
  } = useDuoxuanBetAmounts()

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

  const activeTiandipengBetCounts = computed<Partial<Record<TiandipengBetCountType, number>>>(
    () => {
      const pillarNumberCounts = Object.values(pillarNumbersMap.value).map((nums) => nums.length)

      if (isTianLianpeng.value) {
        return {
          TIANDIPENG2: getZhupengCount(pillarNumberCounts, 2),
          TIANDIPENG3:
            pillarNumberCounts.length === 2
              ? pillarNumberCounts[0] * getLianpengCount(pillarNumberCounts[1], 2)
              : 0,
        }
      }

      if (isTianZhupeng.value) {
        return {
          TIANDIPENG3: getTiandiZhupengCount(pillarNumberCounts),
        }
      }
      return {}
    },
  )

  const duoxuanBetCount = computed(() => {
    const total = selectedNumbersSet.value.size
    const selection = DUOXUAN_MIN_NUMS[currentDuoxuanId.value]
    return getLianpengCount(total, selection)
  })

  // 當任一碰數為0時，將對應下注金額重置
  watch(activeXingpengBetCounts, (counts) => {
    const plays = Object.keys(counts) as XingpengBetCountType[]
    for (const play of plays) {
      !counts[play] && xingpengAmountBetsMap.value.delete(play)
    }
  })

  watch(activeTiandipengBetCounts, (counts) => {
    const plays = Object.keys(counts) as TiandipengBetCountType[]
    for (const play of plays) {
      !counts[play] && tiandipengAmountBetsMap.value.delete(play)
    }
  })

  watch(
    () => selectedNumbersSet.value.size,
    (size) => {
      if (size < DUOXUAN_MIN_NUMS[currentDuoxuanId.value]) {
        duoxuanAmountBetsMap.value.clear()
      }
    },
  )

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
    currentDuoxuanId.value = 'DUOXUANBUZHONG05'
    currentShengxiaoShuangmianId.value = 'TEMA'
    currentShengxiaoTemaId.value = 'ERXIAO'
    resetSymbolPickers()
  })

  watch(currentDuoxuanId, () => {
    resetNumberPickers()
  })

  const updateAvailableGames = (games: GameSetting[]) => {
    availableGames.value = games
  }

  const resetPlayId = () => {
    currentPlayId.value = appStore.getDefaultPlayId()
  }

  const setPlayControlSetRenderOptionMap = (data: StepData) => {
    if (!authStore.userControlMode || !authStore.userControlType || !authStore.userControlGroup)
      return

    const playData = data.option.play[currentPlayId.value as 'TEWEI3' | 'TAIHAO']

    if (!playData) return

    playControlSetRenderOptionMap.value.clear()

    const userPlayData =
      playData[authStore.userControlMode][authStore.userControlType][authStore.userControlGroup]
        ?.set

    if (userPlayData) {
      Object.entries(userPlayData).forEach(([key, value]) => {
        playControlSetRenderOptionMap.value.set(key, { ...value, number: key })
      })
    }
  }

  // 更新全車、特碼，一般玩法盤面
  const setPlayControlRenderOptionMap = (data: StepData) => {
    if (!authStore.userControlMode || !authStore.userControlType || !authStore.userControlGroup)
      return

    // 當前玩法的盤面資料 (全用戶組)
    const playData =
      data.option.play[
        currentPlayId.value as Exclude<MainPlayType, 'ZHENGMA' | 'QIUSE' | 'TEWEI3' | 'TAIHAO'>
      ]

    if (!playData) return

    playControlRenderOptionMap.value.clear()

    // 當前用戶組的玩法盤面資料
    const userPlayData =
      playData[authStore.userControlMode][authStore.userControlType][authStore.userControlGroup]
        .number
    if (userPlayData) {
      Object.entries(userPlayData).forEach(([key, value]) => {
        playControlRenderOptionMap.value.set(key, {
          ...value,
          number: key,
        })
      })
    }
  }

  // 更新全車、特碼，雙面玩法盤面
  const setPlayControlShuangmianRenderOptionMap = (data: StepData) => {
    if (!authStore.userControlMode || !authStore.userControlType || !authStore.userControlGroup)
      return

    const playData =
      data.option.play[
        currentPlayId.value as Exclude<MainPlayType, 'ZHENGMA' | 'QIUSE' | 'TEWEI3' | 'TAIHAO'>
      ]

    if (!playData) return

    playControlShuangmianRenderOptionMap.value.clear()

    const userShuangmianPlayData =
      playData[authStore.userControlMode][authStore.userControlType][authStore.userControlGroup]
        .play?.SHUANGMIAN.set

    if (userShuangmianPlayData) {
      Object.entries(userShuangmianPlayData).forEach(([key, value]) => {
        playControlShuangmianRenderOptionMap.value.set(key, { ...value, number: key })
      })
    }
  }

  // TODO: Should gather into Shuangmian composable (SL-628)
  const getShuangmianRewardRateObj = (symbol: string) => {
    if (currentPlayId.value === 'ZHENGMA')
      return getZhengmaShuangmianRewardRateObject(zhengmaBallIndex.value, symbol)
    return playControlShuangmianRenderOptionMap.value.get(symbol)?.reward_rate
  }

  // TODO: Should gather into Shuangmian composable (SL-628)
  const getShuangmianRetainRateObj = (symbol: string) => {
    if (currentPlayId.value === 'ZHENGMA')
      return getZhengmaShuangmianRetainRateObject(zhengmaBallIndex.value, symbol)
    return playControlShuangmianRenderOptionMap.value.get(symbol)?.retain_rate
  }

  // TODO: Should gather into Shuangmian composable (SL-628)
  const getShuangmianRewardRate = (symbol: string) => {
    const rewardRateObj = getShuangmianRewardRateObj(symbol)
    if (!rewardRateObj) return ''

    const baseBn = new BigNumber(rewardRateObj.base)
    const changeBn0 = new BigNumber(rewardRateObj.change0)
    const changeBn1 = new BigNumber(rewardRateObj.change1)
    const changeBn = changeBn0.plus(changeBn1)

    return baseBn.plus(changeBn).toString()
  }

  // TODO: Should gather into Shuangmian composable (SL-628)
  const getShuangmianRetainRate = (symbol: string) => {
    const retainRateObj = getShuangmianRetainRateObj(symbol)
    if (!retainRateObj) return ''

    const baseBn = new BigNumber(retainRateObj.base)
    const changeBn = new BigNumber(retainRateObj.change0)

    return baseBn.plus(changeBn).toString()
  }

  // TODO: Should gather into Shuangmian composable (SL-628)
  const getShuangmianRateDisplay = (symbol: string) => {
    return (
      toFixedWithoutTrailingZero(
        authStore.isOddsMode ? getShuangmianRewardRate(symbol) : getShuangmianRetainRate(symbol),
        2,
      ) || '-'
    )
  }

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
        playId: currentPlayId.value,
      }))
    }

    if (symbolErrorMap.size > 0) {
      return Array.from(symbolErrorMap.entries()).map(([code, symbols]) => ({
        code,
        numbers: [],
        symbols: symbols.sort((a, b) => (a.symbol?.length || 0) - (b.symbol?.length || 0)),
        playId: currentPlayId.value,
      }))
    }

    return []
  }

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

  const updateCurrentGameSetting = (game: GameSetting) => {
    currentGameSetting.value = game

    if (game.data?.numbers.length) {
      currentGameNumbersCount.value = game.data.numbers.length
    }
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
            resetSymbolPickers()
          } else {
            // TODO: 這邊應該根據全特正玩法來做對應的 clearing
            clearBets()
          }

          break
        }
        case 'QIUSE': {
          clearQiuseBets()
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

  const updatePlayControlOptionsForPlayType = (step: Step) => {
    if (step.play_id === 'ZHENGMA' && step.data.option.play.ZHENGMA) {
      setZhengmaStepPlayData(step.data.option.play.ZHENGMA)
    } else if (
      isTaihaoTewei3(step.play_id) &&
      step.data.option.play[step.play_id as 'TEWEI3' | 'TAIHAO']
    ) {
      setPlayControlSetRenderOptionMap(step.data)
    } else if (step.play_id === 'QIUSE' && step.data.option.play.QIUSE) {
      setQiuseStepPlayData(step.data.option.play.QIUSE)
    } else if (step.play_id === 'XINGPENG' && step.data.option.play) {
      setXingpengStepPlayDataMap(step.data.option.play)
    } else if (step.play_id === 'TIANDIPENG' && step.data.option.play) {
      setTiandipengStepPlayDataMap(step.data.option.play)
    } else if (step.play_id.startsWith('DUOXUAN') && step.data.option.play) {
      setDuoxuanStepPlayDataMap(step.data.option.play)
    } else {
      setPlayControlRenderOptionMap(step.data)
      setPlayControlShuangmianRenderOptionMap(step.data)
    }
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

    // TODO: handle 03.01 PUSH after backend ready

    // WS: 03.99
    socketStore.on(
      'RSP.POST.bet',
      (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
        if (data.msg.test) {
          handleTestBetResponse(currentPlayId.value, data)
        } else {
          handleRealBetResponse(currentPlayId.value, data)
        }
      },
    )

    // WS: 04.02
    socketStore.on('RSP.GET.game.step.play', (data: SocketResponseData<{ step: Step }>) => {
      if (data.err === ErrorCode.success) {
        updatePlayControlOptionsForPlayType(data.msg.step)
      }
    })

    // WS: 04.02
    socketStore.on('PUSH.game.step.play', (data: SocketResponseData<{ step: Step }>) => {
      if (data.err === ErrorCode.success) {
        updatePlayControlOptionsForPlayType(data.msg.step)
      }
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
      if (!newGameId) return
      getGameFromWs(newGameId)
    },
    {
      immediate: true,
    },
  )

  const generateSlips = (
    isOddsMode: boolean,
    currentPlayId: MainPlayType,
    zhengmaBallIndex: string,
  ) => {
    const slips: Slip[] = []

    if (isOddsMode) {
      if (numberPickerBetsMap.value.size === 0) return slips

      numberPickerBetsMap.value.forEach((unit, number) => {
        if (BigNumber(unit).gt(0)) {
          const slipBaseData = {
            number: padLeadingZero(number, 2),
            amount: String(unit),
          }

          let slipData

          if (isTaihaoTewei3(currentPlayId)) {
            slipData = { ...slipBaseData, symbol: padLeadingZero(number, 2) }
          } else if (currentPlayId === 'ZHENGMA') {
            slipData = { ...slipBaseData, serial: zhengmaBallIndex }
          } else {
            slipData = slipBaseData
          }

          slips.push({
            data: slipData,
          })
        }
      })
    } else {
      if (betsMap.value.size === 0) return slips

      betsMap.value.forEach((unit, number) => {
        if (BigNumber(unit).gt(0)) {
          const slipBaseData = {
            number: padLeadingZero(number, 2),
            unit: String(unit),
          }

          const slipData =
            currentPlayId === 'ZHENGMA'
              ? { ...slipBaseData, serial: zhengmaBallIndex }
              : slipBaseData

          slips.push({
            data: slipData,
          })
        }
      })
    }

    return slips
  }

  const createBaseOrder = ({ gameId, playId, spanId, slips }: CreateOrderParams): Order => ({
    game_id: gameId,
    play_id: playId,
    span_id: spanId,
    slips,
  })

  const generateOrders = (baseSlips: Slip[]): Order[] => {
    const spanId = currentGameSetting.value?.span?.id
    if (!spanId) return []

    const orders: Order[] = []

    const baseOrder = createBaseOrder({
      gameId: currentGameId.value,
      playId: currentPlayId.value,
      spanId,
      slips: baseSlips,
    })
    orders.push(baseOrder)

    return orders
  }

  // TODO: 所有玩法有自己的 post bet function 後移除此 function, 命名太過 general (剩餘玩法: 不中、天地碰、台號、特尾三)
  const postCurrentBetsToWs = ({ isTest = false }: { isTest?: boolean } = {}) => {
    if (!currentGameSetting.value?.span?.id || !currentGameId.value) return

    const slips = generateSlips(authStore.isOddsMode, currentPlayId.value, zhengmaBallIndex.value)
    if (slips.length === 0) return

    const orders = generateOrders(slips)
    if (orders.length === 0) return

    // WS: 03.99
    socketStore.emit({
      action: 'REQ.POST.bet',
      data: {
        test: isTest,
        orders,
      },
    })
  }

  /**
   * TODO:
   * 更 functional 的寫法, numberPickerBetsMap & betsMap 也必須要以 params 傳入,
   * 而此2 bets maps 也必須從 postQuancheTemaZhengmaBetsToWs 以 params 傳入
   */
  const generateQuancheTemaZhengmaSlips = (
    isOddsMode: boolean,
    currentPlayId: MainPlayType,
    zhengmaBallIndex: string,
  ) => {
    const slips: Slip[] = []

    if (isOddsMode) {
      if (numberPickerBetsMap.value.size === 0) return slips

      numberPickerBetsMap.value.forEach((unit, number) => {
        if (BigNumber(unit).gt(0)) {
          const slipBaseData = {
            number: padLeadingZero(number, 2),
            amount: String(unit),
          }

          let slipData

          if (currentPlayId === 'ZHENGMA') {
            slipData = { ...slipBaseData, serial: zhengmaBallIndex }
          } else {
            slipData = slipBaseData
          }

          slips.push({
            data: slipData,
          })
        }
      })
    } else {
      if (betsMap.value.size === 0) return slips

      betsMap.value.forEach((unit, number) => {
        if (BigNumber(unit).gt(0)) {
          const slipBaseData = {
            number: padLeadingZero(number, 2),
            unit: String(unit),
          }

          const slipData =
            currentPlayId === 'ZHENGMA'
              ? { ...slipBaseData, serial: zhengmaBallIndex }
              : slipBaseData

          slips.push({
            data: slipData,
          })
        }
      })
    }

    return slips
  }

  const generateQuancheTemaZhengmaOrders = ({
    slips,
    gameId,
    playId,
    spanId,
  }: {
    slips: Slip[]
    gameId: GameTypeId
    playId: MainPlayType
    spanId: string
  }): Order[] => {
    if (!spanId || !gameId || !playId || slips.length === 0) return []

    const orders: Order[] = []
    const baseOrder = createBaseOrder({
      gameId,
      playId,
      spanId,
      slips,
    })
    orders.push(baseOrder)

    return orders
  }

  const postQuancheTemaZhengmaBetsToWs = ({ isTest = false }: { isTest?: boolean } = {}) => {
    if (!currentGameSetting.value?.span?.id || !currentGameId.value) return

    const slips = generateQuancheTemaZhengmaSlips(
      authStore.isOddsMode,
      currentPlayId.value,
      zhengmaBallIndex.value,
    )
    if (slips.length === 0) return

    const orders = generateQuancheTemaZhengmaOrders({
      slips,
      gameId: currentGameId.value,
      playId: currentPlayId.value,
      spanId: currentGameSetting.value.span.id,
    })
    if (orders.length === 0) return

    // WS: 03.99
    socketStore.emit({
      action: 'REQ.POST.bet',
      data: {
        test: isTest,
        orders,
      },
    })
  }

  const generateShuangmianSlips = (
    isOddsMode: boolean,
    currentPlayId: MainPlayType,
    zhengmaBallIndex: string,
  ) => {
    const slips: Slip[] = []

    if (isOddsMode) {
      if (shuangmianBetsMap.value.size === 0) return slips

      shuangmianBetsMap.value.forEach((unit, symbol) => {
        if (BigNumber(unit).gt(0)) {
          const slipBaseData = {
            symbol,
            amount: String(unit),
          }

          const slipData =
            currentPlayId === 'ZHENGMA'
              ? { ...slipBaseData, serial: zhengmaBallIndex }
              : slipBaseData

          slips.push({
            data: slipData,
          })
        }
      })
    } else {
      // TODO: 信用版雙面 slips
    }

    return slips
  }

  const generateShuangmianOrders = ({
    slips,
    gameId,
    playId,
    spanId,
  }: {
    slips: Slip[]
    gameId: GameTypeId
    playId: MainPlayType
    spanId: string
  }): Order[] => {
    if (!spanId || !gameId || !playId || slips.length === 0) return []

    const orders: Order[] = []

    const shuangmianOrder = createBaseOrder({
      gameId,
      playId: `${playId}_SHUANGMIAN` as ShuangmianPlayType,
      spanId,
      slips,
    })
    orders.push(shuangmianOrder)

    return orders
  }

  const postShuangmianBetsToWs = ({ isTest = false }: { isTest?: boolean } = {}) => {
    if (!currentGameSetting.value?.span?.id || !currentGameId.value) return

    const slips = generateShuangmianSlips(
      authStore.isOddsMode,
      currentPlayId.value,
      zhengmaBallIndex.value,
    )
    if (slips.length === 0) return

    const orders = generateShuangmianOrders({
      slips,
      gameId: currentGameId.value,
      playId: currentPlayId.value,
      spanId: currentGameSetting.value.span.id,
    })
    if (orders.length === 0) return

    // WS: 03.99
    socketStore.emit({
      action: 'REQ.POST.bet',
      data: { test: isTest, orders },
    })
  }

  const generateQiuseSlips = (
    isOddsMode: boolean,
    qiuseBetsMap: Map<string, number>,
    ballIndex: number = 0,
  ) => {
    const slips: Slip[] = []

    if (isOddsMode) {
      if (qiuseBetsMap.size === 0) return slips

      const serial = ballIndex === 0 ? 'special_1' : `general_${ballIndex}`

      qiuseBetsMap.forEach((unit, betTypeKey) => {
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

    return slips
  }

  const postCurrentQiuseBetsToWs = ({
    isTest = false,
    ballIndex = 0,
  }: { isTest?: boolean; ballIndex?: number } = {}) => {
    if (!currentGameSetting.value?.span?.id || !currentGameId.value) return

    const slips = generateQiuseSlips(authStore.isOddsMode, qiuseBetsMap.value, ballIndex)
    if (slips.length === 0) return

    const order: Order = {
      game_id: currentGameId.value,
      play_id: currentPlayId.value,
      span_id: currentGameSetting.value.span.id,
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

    return reqMsg
  }

  const generateDuoxuanSlip = (params: { set: string[]; amount: number }): DuoxuanReqSlip => {
    return {
      data: {
        set: params.set,
        amount: String(params.amount),
      },
    }
  }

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

      if (isTianZhupeng.value) {
        // 柱碰
        return generateTiandipengOrders({
          ...baseParams,
          pillarNumbersMap: pillarNumbersMap.value,
          playType: 'ZHUPENG',
        })
      }

      if (isTianLianpeng.value) {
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

  const getGamePlayStep = ({
    gameId,
    playId,
  }: {
    gameId: GameTypeId
    playId: MainPlayType | DuoxuanPlayType
  }) => {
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

  watch(
    [currentGameId, currentPlayId, currentDuoxuanId],
    ([newGameId, newPlayId, newDuoxuanId]) => {
      if (newPlayId === 'DUOXUANBUZHONG_FUXUAN') {
        getGamePlayStep({ gameId: newGameId, playId: newDuoxuanId })
      }
      getGamePlayStep({ gameId: newGameId, playId: newPlayId })
    },
  )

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

  const clearQiuseSelectedBetTypes = () => {
    qiuseSelectedBetTypesSet.value.clear()
  }

  // 覆蓋更新單一選號器 NumberPicker 下注單位
  const updateNumberPickerBet = ({ number, units }: { number: number; units: number }) => {
    // TODO: Need to validate both number & units (SL-100)
    numberPickerBetsMap.value.set(number, units)
  }

  const updateShuangmianBet = ({ symbol, units }: { symbol: ShuangmianSymbol; units: number }) => {
    // TODO: Need to validate both symbol & units (SL-100)
    shuangmianBetsMap.value.set(symbol, units)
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
    // TODO: Need to validate both number & newUnits (SL-100)
    numberPickerBetsMap.value.set(number, newUnits)
  }

  const incrementShuangmianBet = ({
    symbol,
    incrementUnits,
  }: {
    symbol: ShuangmianSymbol
    incrementUnits: number
  }) => {
    const currentUnits = shuangmianBetsMap.value.get(symbol) || 0
    const newUnits = new BigNumber(currentUnits).plus(incrementUnits).toNumber()
    // TODO: Need to validate both symbol & newUnits (SL-100)
    shuangmianBetsMap.value.set(symbol, newUnits)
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

  const resetNumberPickers = ({ isMobile = false } = {}) => {
    // clear selection
    clearSelectedNumbers()
    clearAllPillarsNumbers()
    isMobile ? resetCurrentPillarIndex() : setCurrentPillarIndex(0)

    // clear amounts
    taihaoBetAmount.value = 0
    numberPickerBetsMap.value.clear()
    resetXingpengBetAmounts()
    resetDuoxuanBetAmounts()
  }

  const resetSymbolPickers = () => {
    clearSelectedSymbols()
    shuangmianBetsMap.value.clear()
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
    if (authStore.isOddsMode) {
      resetNumberPickers()
    } else {
      betsMap.value.clear()
    }
  }

  const updateShengxiaoBet = ({
    zodiac,
    units,
  }: {
    zodiac: ZodiacType | ShuangmianSymbol
    units: number
  }) => {
    shengxiaoBetsMap.value.set(zodiac, units)
  }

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

  const clearShengxiaoBets = () => {
    shengxiaoBetsMap.value.clear()
  }

  const deleteShengxiaoBet = ({ zodiac }: { zodiac: ZodiacType | ShuangmianSymbol }) => {
    shengxiaoBetsMap.value.delete(zodiac)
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

  return {
    betsMap,
    qiuseBetsMap,
    shengxiaoBetsMap,
    testBetErrors,
    qiuseTestBetErrors,
    testBetConfirmSlips,
    testBetConfirmTotalAmount,
    testBetConfirmTotalSlips,
    numberPickerBetsMap,
    shuangmianBetsMap,
    numberPickerTotalBetUnits,
    symbolPickerTotalBetUnits,
    qiuseNumberPickerTotalBetUnits,
    shengxiaoPickerTotalBetUnits,
    playControlRenderOptionMap,
    playControlShuangmianRenderOptionMap,
    playControlSetRenderOptionMap,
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
    currentPlayId,
    isDuoxuanFuxuan,
    isDuoxuanDuozu,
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
    currentDuoxuanId,
    currentShengxiaoShuangmianId,
    currentShengxiaoTemaId,
    taihaoBetAmount,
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
    duoxuanBetCount,
    resetPlayId,
    bindEvents,
    getGamesFromWs,
    getGameFromWs,
    postCurrentBetsToWs,
    postQuancheTemaZhengmaBetsToWs,
    postShuangmianBetsToWs,
    postCurrentXingpengBetsToWs,
    postCurrentTiandipengBetsToWs,
    postCurrentQiuseBetsToWs,
    postCurrentDuoxuanBetsToWs,
    getGamePlayStep,
    getOrdersFromWs,
    getGameResultsFromWs,
    hasSelectedNumbers,
    isSameSelectedNumbers,
    clearSelectedNumbers,
    clearSelectedSymbols,
    clearQiuseSelectedBetTypes,
    updateNumberPickerBet,
    updateShuangmianBet,
    incrementNumberPickerBet,
    incrementShuangmianBet,
    incrementSelectedNumbersBetUnits,
    toggleSelectedNumber,
    toggleSelectedSymbol,
    toggleQiuseSelectedBetType,
    addSelectedNumbers,
    resetNumberPickers,
    resetSymbolPickers,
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
    setDuoxuanStepPlayDataMap,
    getDuoxuanNumberRewardOptionMap,
    getDuoxuanNumberRetainOptionMap,
    isDuoxuanNumberEnabled,
    getQiuseOddsObject,
    updateQiuseBet,
    incrementQiuseBet,
    clearQiuseBets,
    deleteQiuseBet,
    updateShengxiaoBet,
    incrementShengxiaoBet,
    clearShengxiaoBets,
    deleteShengxiaoBet,
    isZhengmaNumberEnabled,
    getZhengmaNumberRetainRateObject,
    getZhengmaNumberRewardRateObject,
    getZhengmaShuangmianRewardRateObject,
    getZhengmaShuangmianRetainRateObject,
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
    getShuangmianRewardRateObj,
    getShuangmianRetainRateObj,
    getShuangmianRateDisplay,
  }
})
