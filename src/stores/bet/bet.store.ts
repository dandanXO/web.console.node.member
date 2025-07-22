import { ref, readonly } from 'vue'
import { defineStore } from 'pinia'

import {
  ErrorCode,
  type Order,
  type Slip,
  type MainPlayType,
  type DetailPlayType,
  type SocketResponseData,
  type TestBetError,
  type TestBetConfirmSlip,
} from '@/types'
import {
  useAuthStore,
  useGameStore,
  usePlayStore,
  useQiusePlayStore,
  useQuancheTemaZhengmaPlayStore,
  useSocketStore,
  useTiandipengPlayStore,
  useXingpengPlayStore,
  useDuoxuanPlayStore,
  useTaihaoPlayStore,
  useTewei3PlayStore,
} from '@/stores'
import {
  generateQuancheTemaZhengmaSlips,
  generateQiuseSlips,
  generateShuangmianSlips,
  generateDanmaTestBetErrors,
  generateXingpengOrders,
  generateTiandipengOrders,
  generateDuoxuanFuxuanOrders,
  generateDuoxuanDuozuOrders,
  generateTaihaoSlips,
  generateTewei3Slips,
  calculateAccumulatedTestBetConfirmState,
} from '@/utils/bet'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { isShuangmianPlayType } from '@/utils/play'
import { useIsMobile } from '@/composables/useIsMobile'

import { useDanmaBets } from './useDanmaBets'
import { useShuangmianBets } from './useShuangmianBets'
import { useXingpengBets } from './useXingpengBets'
import { useTiandipengBets } from './useTiandipengBets'
import { useDuoxuanBets } from './useDuoxuanBets'
import {
  lianpengPlayIdMap,
  MIN_TIAN_ZHU_PILLAR_COUNT,
  MIN_ZHU_PILLAR_COUNT,
  MOBILE_MIN_ZHU_PILLAR_COUNT,
  zhupengPlayIdMap,
} from '@/utils/constants'

export const useBetStore = defineStore('bet', () => {
  const authStore = useAuthStore()
  const playStore = usePlayStore()
  const gameStore = useGameStore()
  const socketStore = useSocketStore()
  const quancheTemaZhengmaPlayStore = useQuancheTemaZhengmaPlayStore()
  const qiusePlayStore = useQiusePlayStore()
  const xingpengPlayStore = useXingpengPlayStore()
  const tiandipengPlayStore = useTiandipengPlayStore()
  const duoxuanPlayStore = useDuoxuanPlayStore()
  const taihaoPlayStore = useTaihaoPlayStore()
  const tewei3PlayStore = useTewei3PlayStore()
  const { isMobile } = useIsMobile()

  const isConfirmBetLoading = ref(false)

  // 當 03.99 回傳測試注單成功時, 用以記錄成功注單以展示 user preview
  const testBetConfirmSlips = ref<TestBetConfirmSlip[]>([])
  const testBetConfirmTotalAmount = ref<string>('0')
  const testBetConfirmTotalSlips = ref<number>(0)

  const clearTestBetConfirmState = () => {
    testBetConfirmSlips.value = []
    testBetConfirmTotalAmount.value = '0'
    testBetConfirmTotalSlips.value = 0
  }

  const updateTestBetConfirmTotalsWithAccumulation = (orders: Order[], playId: DetailPlayType) => {
    const currentState = {
      slips: testBetConfirmSlips.value,
      totalAmount: testBetConfirmTotalAmount.value,
      totalSlips: testBetConfirmTotalSlips.value,
    }

    const newState = calculateAccumulatedTestBetConfirmState(currentState, orders, playId)

    testBetConfirmSlips.value = newState.slips
    testBetConfirmTotalAmount.value = newState.totalAmount
    testBetConfirmTotalSlips.value = newState.totalSlips
  }

  // 當 03.99 回傳測試注單錯誤時, 用以記錄錯誤的注單, key值為錯誤代碼, value為錯誤注單的號碼array
  const danmaTestBetErrors = ref<TestBetError[]>([])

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

  // 星碰玩法下注狀態
  const {
    xingpengBetsMap,
    activeXingpengBetCounts,
    updateXingpengBetsMap,
    incrementXingpengBetsMap,
    clearXingpengBetsMap,
  } = useXingpengBets()

  // 天地碰玩法下注狀態
  const {
    tiandipengBetsMap,
    activeTiandipengBetCounts,
    updateTiandipengBetsMap,
    incrementTiandipengBetsMap,
    clearTiandipengBetsMap,
  } = useTiandipengBets()

  // 多選玩法下注狀態
  const { duoxuanBetsMap, updateDuoxuanBetsMap, incrementDuoxuanBetsMap, clearDuoxuanBetsMap } =
    useDuoxuanBets()

  const postBetsToWs = ({
    isTest = false,
    isShuangmian = false,
  }: {
    isTest?: boolean
    isShuangmian?: boolean
  } = {}) => {
    if (isTest) {
      clearTestBetConfirmState()
    } else {
      isConfirmBetLoading.value = true
    }

    const generateDanmaOrder = (slips: Slip[]): Order => ({
      game_id: gameStore.currentGameId,
      play_id: playStore.currentMainPlayId,
      span_id: gameStore.currentGameSetting?.span?.id!,
      slips,
    })

    let slips: Slip[] = []
    const orders: Order[] = []

    switch (playStore.currentDetailPlayId) {
      case 'QUANCHE':
      case 'ZHENGMA':
      case 'TEMA': {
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
          specialBallsCount: gameStore.specialBallsCount,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push(generateDanmaOrder(slips))

        break
      }

      case 'TAIHAO': {
        slips = generateTaihaoSlips({
          isOddsMode: authStore.isOddsMode,
          betsMap: danmaBetsMap.value,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push(generateDanmaOrder(slips))

        break
      }

      case 'TEWEI3': {
        slips = generateTewei3Slips({
          isOddsMode: authStore.isOddsMode,
          betsMap: danmaBetsMap.value,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push(generateDanmaOrder(slips))

        break
      }

      case 'XINGPENG': {
        const xingpengOrders = generateXingpengOrders({
          gameId: gameStore.currentGameId,
          spanId: gameStore.currentSpanInfo!.id,
          numbers: xingpengPlayStore.sortedSelectedNumbers,
          pillarNumbersMap: xingpengPlayStore.pillarNumbersMap,
          amountBetsMap: xingpengBetsMap.value,
          lianpengPlayIdMap: lianpengPlayIdMap,
          zhupengPlayIdMap: zhupengPlayIdMap,
          isLianpeng: xingpengPlayStore.isLianpeng,
          isZhupeng: xingpengPlayStore.isZhupeng,
          isShuangxingLianzhupeng: xingpengPlayStore.isShuangxingLianzhupeng,
          isShuanglianpeng: xingpengPlayStore.isShuanglianpeng,
        })

        orders.push(...xingpengOrders)

        break
      }

      case 'TIANDIPENG': {
        const pillarNumsList = Object.values(tiandipengPlayStore.pillarNumbersMap)
        // 天地碰至少要選兩柱
        if (pillarNumsList.length < 2) return

        const tianpengOrders = generateTiandipengOrders({
          gameId: gameStore.currentGameId,
          spanId: gameStore.currentSpanInfo!.id,
          amountBetsMap: tiandipengBetsMap.value,
          pillarNumbersMap: tiandipengPlayStore.pillarNumbersMap,
          playType: tiandipengPlayStore.isTianZhupeng ? 'ZHUPENG' : 'LIANPENG',
        })

        orders.push(...tianpengOrders)

        break
      }

      case 'DUOXUANBUZHONG05':
      case 'DUOXUANBUZHONG06':
      case 'DUOXUANBUZHONG07':
      case 'DUOXUANBUZHONG08':
      case 'DUOXUANBUZHONG09':
      case 'DUOXUANBUZHONG10':
      case 'DUOXUANBUZHONG11':
      case 'DUOXUANBUZHONG12': {
        const duoxuanOrders = duoxuanPlayStore.isDuoxuanDuozu
          ? generateDuoxuanDuozuOrders({
              gameId: gameStore.currentGameId,
              spanId: gameStore.currentSpanInfo!.id,
              amountBetsMap: duoxuanBetsMap.value,
              numbers: duoxuanPlayStore.duozuSelectedSets,
            })
          : generateDuoxuanFuxuanOrders({
              gameId: gameStore.currentGameId,
              spanId: gameStore.currentSpanInfo!.id,
              amountBetsMap: duoxuanBetsMap.value,
              numbers: duoxuanPlayStore.sortedSelectedNumbers,
            })

        orders.push(...duoxuanOrders)

        break
      }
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

  const handleTestBetResponse = (
    playId: DetailPlayType,
    data: SocketResponseData<{ test: boolean; orders: Order[] }>,
  ) => {
    if (data.err === ErrorCode.success) {
      updateTestBetConfirmTotalsWithAccumulation(data.msg.orders, playId)
      return
    } else if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
      switch (playId) {
        case 'QUANCHE':
        case 'ZHENGMA':
        case 'TEMA':
        case 'QIUSE':
        case 'TAIHAO':
        case 'TEWEI3': {
          danmaTestBetErrors.value = generateDanmaTestBetErrors(playId, data.msg.orders)
          break
        }
      }
    }
  }

  const handleConfirmBetResponse = (
    playId: MainPlayType,
    data: SocketResponseData<{ test: boolean; orders: Order[] }>,
  ) => {
    if (data.err === ErrorCode.success) {
      switch (playId) {
        case 'QUANCHE':
        case 'ZHENGMA':
        case 'TEMA': {
          const isRspFromShuangmian = data.msg.orders.every((order) =>
            isShuangmianPlayType(order.play_id as DetailPlayType),
          )
          if (isRspFromShuangmian) {
            clearShuangmianBetsMap()
            quancheTemaZhengmaPlayStore.clearSelectedSymbols()
          } else {
            clearDanmaBetsMap()
            quancheTemaZhengmaPlayStore.clearSelectedNumbers()
          }

          break
        }
        case 'QIUSE': {
          clearDanmaBetsMap()
          qiusePlayStore.clearSelectedSymbols()
          break
        }
        case 'XINGPENG': {
          xingpengPlayStore.resetNumberPickers({ isMobile: isMobile.value })
          xingpengPlayStore.pillarCount = isMobile.value
            ? MOBILE_MIN_ZHU_PILLAR_COUNT
            : MIN_ZHU_PILLAR_COUNT
          break
        }
        case 'TAIHAO': {
          clearDanmaBetsMap()
          taihaoPlayStore.clearSelectedNumbers()
          taihaoPlayStore.updateTaihaoBetAmount(0)
          break
        }
        case 'TEWEI3': {
          clearDanmaBetsMap()
          tewei3PlayStore.clearSelectedNumbers()
          tewei3PlayStore.updateTewei3BetAmount(0)
          break
        }
        case 'TIANDIPENG': {
          tiandipengPlayStore.resetNumberPickers({ isMobile: isMobile.value })
          tiandipengPlayStore.pillarCount = isMobile.value
            ? MOBILE_MIN_ZHU_PILLAR_COUNT
            : MIN_TIAN_ZHU_PILLAR_COUNT
          break
        }
        case 'DUOXUANBUZHONG_FUXUAN':
        case 'DUOXUANBUZHONG_DUOZU': {
          duoxuanPlayStore.resetNumberPickers()
          break
        }
        default: {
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
          handleConfirmBetResponse(playStore.currentMainPlayId, data)
        }
        isConfirmBetLoading.value = false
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
    duoxuanBetsMap,
    updateDuoxuanBetsMap,
    incrementDuoxuanBetsMap,
    clearDuoxuanBetsMap,
    xingpengBetsMap,
    activeXingpengBetCounts,
    updateXingpengBetsMap,
    incrementXingpengBetsMap,
    clearXingpengBetsMap,
    tiandipengBetsMap,
    activeTiandipengBetCounts,
    updateTiandipengBetsMap,
    incrementTiandipengBetsMap,
    clearTiandipengBetsMap,
    postBetsToWs,
    updateConfirmBetLoading,
    bindEvents,
    testBetConfirmSlips: readonly(testBetConfirmSlips),
    testBetConfirmTotalAmount: readonly(testBetConfirmTotalAmount),
    testBetConfirmTotalSlips: readonly(testBetConfirmTotalSlips),
    danmaTestBetErrors: readonly(danmaTestBetErrors),
  }
})
