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
} from '@/stores'
import {
  generateQuancheTemaZhengmaSlips,
  generateQiuseSlips,
  generateShuangmianSlips,
  generateTaihaoTewei3Slips,
  generateDanmaTestBetErrors,
  generateTestBetConfirmSlips,
  getTestBetConfirmTotalAmount,
  getTestBetConfirmTotalSlips,
  generateXingpengOrders,
  generateTiandipengOrders,
  generateDuoxuanFuxuanOrders,
} from '@/utils/bet'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { isShuangmianPlayType } from '@/utils/play'

import { useDanmaBets } from './useDanmaBets'
import { useShuangmianBets } from './useShuangmianBets'
import { useXingpengBets } from './useXingpengBets'
import { useTiandipengBets } from './useTiandipengBets'
import { useDuoxuanBets } from './useDuoxuanBets'
import { lianpengPlayIdMap, zhupengPlayIdMap } from '@/utils/constants'

export const useBetStore = defineStore('bet', () => {
  const authStore = useAuthStore()
  const playStore = usePlayStore()
  const gameStore = useGameStore()
  const socketStore = useSocketStore()
  const quancheTemaZhengmaPlayStore = useQuancheTemaZhengmaPlayStore()
  const qiusePlayStore = useQiusePlayStore()
  const xingpengPlayStore = useXingpengPlayStore()
  const tiandipengPlayStore = useTiandipengPlayStore()

  const isConfirmBetLoading = ref(false)

  // 當 03.99 回傳測試注單成功時, 用以記錄成功注單以展示 user preview
  const testBetConfirmSlips = ref<TestBetConfirmSlip[]>([])
  const testBetConfirmTotalAmount = ref<string>()
  const testBetConfirmTotalSlips = ref<number>()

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
    resetXingpengBetsMap,
  } = useXingpengBets()

  // 天地碰玩法下注狀態
  const {
    tiandipengBetsMap,
    activeTiandipengBetCounts,
    updateTiandipengBetsMap,
    incrementTiandipengBetsMap,
    resetTiandipengBetsMap,
  } = useTiandipengBets()

  // 多選玩法下注狀態
  const { duoxuanBetsMap, updateDuoxuanBetsMap, incrementDuoxuanBetsMap, resetDuoxuanBetsMap } =
    useDuoxuanBets()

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

      case 'XINGPENG': {
        const xingpengOrders = generateXingpengOrders({
          gameId: gameStore.currentGameId,
          spanId: gameStore.currentSpanInfo!.id,
          numbers: gameStore.sortedSelectedNumbers,
          pillarNumbersMap: gameStore.pillarNumbersMap,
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
        const pillarNumsList = Object.values(gameStore.pillarNumbersMap)
        const pillarNumberCounts = pillarNumsList.map((nums) => nums.length)
        // 天地碰至少要選兩顆球
        if (pillarNumberCounts.length < 2) return

        const tianpengOrders = generateTiandipengOrders({
          gameId: gameStore.currentGameId,
          spanId: gameStore.currentSpanInfo!.id,
          amountBetsMap: tiandipengBetsMap.value,
          pillarNumbersMap: gameStore.pillarNumbersMap,
          playType: tiandipengPlayStore.isTianZhupeng ? 'ZHUPENG' : 'LIANPENG',
        })

        orders.push(...tianpengOrders)

        break
      }

      case 'DUOXUANBUZHONG': {
        const duoxuanOrders = generateDuoxuanFuxuanOrders({
          gameId: gameStore.currentGameId,
          spanId: gameStore.currentSpanInfo!.id,
          amountBetsMap: duoxuanBetsMap.value,
          numbers: gameStore.sortedSelectedNumbers,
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
      testBetConfirmSlips.value = generateTestBetConfirmSlips(data.msg.orders)
      testBetConfirmTotalAmount.value = getTestBetConfirmTotalAmount(data.msg.orders)
      testBetConfirmTotalSlips.value = getTestBetConfirmTotalSlips(data.msg.orders)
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
        case 'TEMA':
        case 'QIUSE': {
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
          handleConfirmBetResponse(playStore.currentMainPlayId, data)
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
    duoxuanBetsMap,
    updateDuoxuanBetsMap,
    incrementDuoxuanBetsMap,
    resetDuoxuanBetsMap,
    xingpengBetsMap,
    activeXingpengBetCounts,
    updateXingpengBetsMap,
    incrementXingpengBetsMap,
    resetXingpengBetsMap,
    tiandipengBetsMap,
    activeTiandipengBetCounts,
    updateTiandipengBetsMap,
    incrementTiandipengBetsMap,
    resetTiandipengBetsMap,
    postBetsToWs,
    updateConfirmBetLoading,
    bindEvents,
    testBetConfirmSlips: readonly(testBetConfirmSlips),
    testBetConfirmTotalAmount: readonly(testBetConfirmTotalAmount),
    testBetConfirmTotalSlips: readonly(testBetConfirmTotalSlips),
    danmaTestBetErrors: readonly(danmaTestBetErrors),
  }
})
