import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { useRoute } from 'vue-router'

import type { GameInfo, SocketResponseData } from '@/types'
import { useSocketStore } from '@/stores'
import { playIdMap } from '@/utils/constants'

interface RetainRateInfo {
  rate: number
  isModified: boolean
}

interface SlipInfo {
  play_id: string
  data: {
    number: string
    unit: string
  }
}

interface BetInfo {
  game_id: string
  span_id: string
  slips: SlipInfo[]
}

export const useGameStore = defineStore('game', () => {
  // 下注明細: 用以呼叫"送出注單 API" 的 raw data object
  const betsMap = ref(new Map<number, number>())

  // 選球器(BallPicker)下注狀態: 當選球器按下"加入注單"時, 加入 betsMap 並且清空選球器狀態
  const ballPickerBetsMap = ref(new Map<number, number>())

  const gameInfoList = ref<GameInfo[]>([])
  const retainRateInfoIndexMap = ref(new Map<number, RetainRateInfo>())
  const selectedNumbersSet = ref(new Set<number>())
  const lockedBallIndexesSet = ref(new Set<number>())
  const warningBallIndexesSet = ref(new Set<number>())
  const maxBetCap = ref<number>(2400000)
  const maxBetUnits = ref<number>(10)
  const minBetUnits = ref<number>(0.01)
  const isCashGame = ref(false) // 信用版or現金版 flag
  const currentGameId = ref()
  const currentPlayId = ref(playIdMap.QUANCHE) // TODO: Dynamically set from GameMenu
  const currentSpanId = ref()

  const socketStore = useSocketStore()
  const route = useRoute()

  watch(
    () => route.params.gameId,
    (newGameId) => {
      currentGameId.value = newGameId
    },
  )

  watch(
    () => route.params.spanId,
    (newSpanId) => {
      currentSpanId.value = newSpanId
    },
  )

  const updateGameInfoList = async (games: GameInfo[]) => {
    gameInfoList.value = games
  }

  const bindEvents = () => {
    // WS: 02.03
    socketStore.on('RSP.GET.games', (e: SocketResponseData<{ games: GameInfo[] }>) => {
      updateGameInfoList(e.msg.games)
    })
    // WS: 00.02
    socketStore.on('RSP.SUBSCRIBE.games', (e: SocketResponseData<{ games: GameInfo[] }>) => {
      /**
       * TODO:
       * - 等候 0002 回傳資料完善, 目前資料不足
       * - 這個 ws action 未來會監聽訂閱之遊戲內容資料更動, 這邊未來加上資料更動的 handler
       */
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

  const subscribeGamesFromWs = (games: { id: string }[]) => {
    // WS: 00.02
    socketStore.emit({
      action: 'REQ.SUBSCRIBE.games',
      data: {
        games,
      },
    })
  }

  const postCurrentBetsToWs = (betInfo?: BetInfo) => {
    const slips: SlipInfo[] = []
    betsMap.value.forEach((unit, number) => {
      slips.push({
        play_id: currentPlayId.value,
        data: {
          number: String(number),
          unit: String(unit),
        },
      })
    })

    const order: BetInfo = {
      game_id: currentGameId.value,
      span_id: currentSpanId.value,
      slips,
    }

    // WS: 03.99
    socketStore.emit({
      action: 'REQ.POST.bet',
      data: {
        order,
      },
    })

    clearBets()
  }

  const clearSelectedNumbers = () => {
    selectedNumbersSet.value.clear()
  }

  // TODO: add a function only for incrementing ballIndex's units
  // 覆蓋更新單一球號 BallPicker 下注單位
  const updateBallPickerBet = ({ ballIndex, units }: { ballIndex: number; units: number }) => {
    // TODO: Need to validate both ballIndex & units (SL-100)
    ballPickerBetsMap.value.set(ballIndex, units)
  }

  const incrementSelectedNumbersBetUnits = (incrementUnits: number) => {
    selectedNumbersSet.value.forEach((ballIndex) => {
      // 1. 此 ballIndex 已有 units 數據存在於 ballPickerBetsMap
      if (ballPickerBetsMap.value.has(ballIndex)) {
        const originalBetUnits = ballPickerBetsMap.value.get(ballIndex) || 0
        ballPickerBetsMap.value.set(ballIndex, originalBetUnits + incrementUnits)
      }
      // 2. 此 ballIndex 尚未有 units 數據存在於 ballPickerBetsMap
      else {
        ballPickerBetsMap.value.set(ballIndex, incrementUnits)
      }
    })
  }

  const toggleSelectedBallIndex = (ballIndex: number) => {
    if (selectedNumbersSet.value.has(ballIndex)) {
      selectedNumbersSet.value.delete(ballIndex)
    } else {
      selectedNumbersSet.value.add(ballIndex)
    }
  }

  // TODO: rename -> addSelectedNumbers
  const addSelectedBallIndexes = (ballIndexList: number[]) => {
    ballIndexList.forEach((ballIndex) => selectedNumbersSet.value.add(ballIndex))
  }

  const clearBallPickers = () => {
    ballPickerBetsMap.value.clear()
    selectedNumbersSet.value.clear()
  }

  // 將選球器輸入狀態加入注單, 並且清空選球器狀態
  const placeBallPickerBets = () => {
    ballPickerBetsMap.value.forEach((units, ballIndex) => {
      // 1. 此 ballIndex 已有 units 數據存在於 betsMap
      if (betsMap.value.has(ballIndex)) {
        const originalBetUnits = betsMap.value.get(ballIndex) || 0
        betsMap.value.set(ballIndex, originalBetUnits + units)
      }
      // 2. 此 ballIndex 尚未有 units 數據存在於 betsMap
      else {
        betsMap.value.set(ballIndex, units)
      }
    })

    clearBallPickers()
  }

  const deleteBet = (ballIndex: number) => {
    betsMap.value.delete(ballIndex)
  }

  const clearBets = () => {
    betsMap.value.clear()
  }

  watch(
    ballPickerBetsMap,
    (newBallPickerBetsMap) => {
      console.log(
        '[Game Store] New BallPicker Bets (當前選球器狀態):',
        Object.fromEntries([...newBallPickerBetsMap]),
      )
    },
    { deep: true },
  )

  watch(
    betsMap,
    (newBetsMap) => {
      console.log('[Game Store] New Bets (當前注單明細):', Object.fromEntries([...newBetsMap]))
    },
    { deep: true },
  )

  return {
    betsMap,
    ballPickerBetsMap,
    gameInfoList,
    retainRateInfoIndexMap,
    selectedNumbersSet,
    lockedBallIndexesSet,
    warningBallIndexesSet,
    maxBetCap,
    maxBetUnits,
    minBetUnits,
    isCashGame,
    currentGameId,
    currentPlayId,
    currentSpanId,
    bindEvents,
    getGamesFromWs,
    subscribeGamesFromWs,
    postCurrentBetsToWs,
    clearSelectedNumbers,
    updateBallPickerBet,
    incrementSelectedNumbersBetUnits,
    toggleSelectedBallIndex,
    addSelectedBallIndexes,
    clearBallPickers,
    placeBallPickerBets,
    deleteBet,
    clearBets,
  }
})
