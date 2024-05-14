import { reactive, ref, watch } from 'vue'
import { defineStore } from 'pinia'

import { getGameInfo } from '@/api'
import type { GameInfo, SpanInfo, SocketResponseData } from '@/types'
import { useSocketStore } from '@/stores'
import { MOCK_GAMES } from '@/utils/constants' // FIXME: Remove after WS updated with span value

interface RetainRateInfo {
  rate: number
  isModified: boolean
}

export const useGameStore = defineStore('game', () => {
  // 下注明細: 用以呼叫"送出注單 API" 的 raw data object
  const betsMap = ref(new Map<number, number>())

  // 選球器(BallPicker)下注狀態: 當選球器按下"加入注單"時, 加入 betsMap 並且清空選球器狀態
  const ballPickerBetsMap = ref(new Map<number, number>())

  const gameInfoList = ref<GameInfo[]>([])
  const currentGameInfo = reactive<{ gameTypeId?: string; span?: SpanInfo }>({})
  const retainRateInfoIndexMap = ref(new Map<number, RetainRateInfo>())
  const selectedBallsIndexesSet = ref(new Set<number>())
  const lockedBallIndexesSet = ref(new Set<number>())
  const warningBallIndexesSet = ref(new Set<number>())
  const maxBetCap = ref<number>(2400000)
  const maxBetUnits = ref<number>(10)
  const minBetUnits = ref<number>(0.01)
  const isCashGame = ref(false) // 信用版or現金版 flag

  const socketStore = useSocketStore()

  const bindEvents = () => {
    socketStore.on('RSP.GET.games', (e: SocketResponseData<{ games: GameInfo[] }>) => {
      updateGameInfoList(e.msg.games)
    })
  }

  const resetSelectedBallIndexesSet = () => {
    selectedBallsIndexesSet.value.clear()
  }

  const updateGameInfoList = async (games: GameInfo[]) => {
    // gameInfoList.value = [...games] // FIXME: Use this line when span value patched in WS
    gameInfoList.value = MOCK_GAMES // FIXME: Remove after WS updated with span value
    console.log('[Game Store] gameInfoList updated', games, gameInfoList.value)
  }

  const updateCurrentGameInfo = async (gameId: string) => {
    try {
      // TODO: Fetch individual game info (API - 02.04), if failed then redirect to lobby
      const res = await getGameInfo(gameId)

      if (res.msg?.game) {
        const { game } = res.msg
        const { gametype_id, span } = game

        currentGameInfo.gameTypeId = gametype_id
        currentGameInfo.span = span // TODO: Might need to parse from string, if so, need to update interface type
      }
    } catch (err) {
      // TODO: Redirect to lobby when there's no gameId in url params
    }
  }

  // FIXME: Mock emit function, remove later
  const makeBets = (betNumber: any) => {
    // socket.emit('game:bet', { betNumber }, (res: any) => {
    //   console.log('Emit response', res.status)
    // })
  }

  // TODO: add a function only for incrementing ballIndex's units
  // 覆蓋更新單一球號 BallPicker 下注單位
  const updateBallPickerBet = ({ ballIndex, units }: { ballIndex: number; units: number }) => {
    // TODO: Need to validate both ballIndex & units (SL-100)
    ballPickerBetsMap.value.set(ballIndex, units)
  }

  const addSelectedBallsBets = (addedUnits: number) => {
    selectedBallsIndexesSet.value.forEach((ballIndex) => {
      // 1. 此 ballIndex 已有 units 數據存在於 ballPickerBetsMap
      if (ballPickerBetsMap.value.has(ballIndex)) {
        const originalBetUnits = ballPickerBetsMap.value.get(ballIndex) || 0
        ballPickerBetsMap.value.set(ballIndex, originalBetUnits + addedUnits)
      }
      // 2. 此 ballIndex 尚未有 units 數據存在於 ballPickerBetsMap
      else {
        ballPickerBetsMap.value.set(ballIndex, addedUnits)
      }
    })
  }

  const toggleSelectedBallIndex = (ballIndex: number) => {
    if (selectedBallsIndexesSet.value.has(ballIndex)) {
      selectedBallsIndexesSet.value.delete(ballIndex)
    } else {
      selectedBallsIndexesSet.value.add(ballIndex)
    }
  }

  const addSelectedBallIndexes = (ballIndexList: number[]) => {
    ballIndexList.forEach((ballIndex) => selectedBallsIndexesSet.value.add(ballIndex))
  }

  const clearBallPickers = () => {
    ballPickerBetsMap.value.clear()
    selectedBallsIndexesSet.value.clear()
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
    currentGameInfo,
    retainRateInfoIndexMap,
    selectedBallsIndexesSet,
    lockedBallIndexesSet,
    warningBallIndexesSet,
    maxBetCap,
    maxBetUnits,
    minBetUnits,
    isCashGame,
    bindEvents,
    resetSelectedBallIndexesSet,
    updateCurrentGameInfo,
    updateBallPickerBet,
    addSelectedBallsBets,
    toggleSelectedBallIndex,
    addSelectedBallIndexes,
    clearBallPickers,
    placeBallPickerBets,
    deleteBet,
    clearBets,
  }
})
