import { reactive, ref, watch } from 'vue'
import { defineStore } from 'pinia'

import { getGameInfo } from '@/api'
import { socket } from '@/helpers/socket'
import { type SpanInfo } from '@/types'

interface RetainRateInfo {
  rate: number
  isModified: boolean
}

export const useGameStore = defineStore('game', () => {
  const currentGameInfo = reactive<{ gameTypeId?: string; span?: SpanInfo }>({})
  const totalBetUnitsIndexMap = ref(new Map<number, number>())
  const retainRateInfoIndexMap = ref(new Map<number, RetainRateInfo>())
  const selectedBallsIndexesSet = ref(new Set<number>())
  const lockedBallIndexesSet = ref(new Set<number>())
  const warningBallIndexesSet = ref(new Set<number>())
  const maxBetCap = ref<number>(2400000)
  const maxBetUnits = ref<number>(10)
  const minBetUnits = ref<number>(0.01)
  const isCashGame = ref(false) // 信用版or現金版 flag

  // FIXME: Mock bind function
  const bindEvents = () => {
    socket.on('game:numbers', (values) => {
      // Socket event callbacks
    })
  }

  const resetSelectedBallIndexesSet = () => {
    selectedBallsIndexesSet.value.clear()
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
    socket.emit('game:bet', { betNumber }, (res: any) => {
      console.log('Emit response', res.status)
    })
  }

  const updateSingleBallBetUnits = ({ ballIndex, units }: { ballIndex: number; units: number }) => {
    // TODO: Need to validate both ballIndex & units (SL-100)
    totalBetUnitsIndexMap.value.set(ballIndex, units)
  }

  const addSelectedBallsBetUnits = (addedUnits: number) => {
    selectedBallsIndexesSet.value.forEach((ballIndex) => {
      // 1. 此 ballIndex 已有 units 數據存在於 totalBetUnitsIndexMap
      if (totalBetUnitsIndexMap.value.has(ballIndex)) {
        const originalBetUnits = totalBetUnitsIndexMap.value.get(ballIndex) || 0
        totalBetUnitsIndexMap.value.set(ballIndex, originalBetUnits + addedUnits)
      }
      // 2. 此 ballIndex 尚未有 units 數據存在於 totalBetUnitsIndexMap
      else {
        totalBetUnitsIndexMap.value.set(ballIndex, addedUnits)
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

  watch(
    totalBetUnitsIndexMap,
    (newTotalBetUnits) => {
      console.log('[Game Store] New Bets:', Object.fromEntries([...newTotalBetUnits]))
    },
    { deep: true },
  )

  return {
    currentGameInfo,
    totalBetUnitsIndexMap,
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
    updateSingleBallBetUnits,
    addSelectedBallsBetUnits,
    toggleSelectedBallIndex,
    addSelectedBallIndexes,
  }
})
