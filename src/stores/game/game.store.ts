import { reactive, ref, watch } from 'vue'
import { defineStore } from 'pinia'

import { getGameInfo } from '@/api'
import { socket } from '@/helpers/socket'
import { QuickSelectionType, type SpanInfo } from '@/types'
import { ballColorSets } from '@/utils/constants'

interface RetainRateInfo {
  rate: number
  isModified: boolean
}

export const useGameStore = defineStore('game', () => {
  const currentGameInfo = reactive<{ gameTypeId?: string; span?: SpanInfo }>({})
  const totalBetUnitsIndexMap = ref(new Map<number, number>())
  const retainRateInfoIndexMap = ref(new Map<number, RetainRateInfo>())
  const selectedBallIndexesSet = ref(new Set<number>())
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

  const resetSelectionAndBetUnits = () => {
    totalBetUnitsIndexMap.value.clear()
    selectedBallIndexesSet.value.clear()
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
    totalBetUnitsIndexMap.value.set(ballIndex, units)
  }

  const toggleSelectedBallIndex = (ballIndex: number) => {
    if (selectedBallIndexesSet.value.has(ballIndex)) {
      selectedBallIndexesSet.value.delete(ballIndex)
    } else {
      selectedBallIndexesSet.value.add(ballIndex)
    }
  }

  const quickSelectBallIndexes = (selectType: QuickSelectionType) => {
    resetSelectionAndBetUnits()

    switch (selectType) {
      case QuickSelectionType.red: {
        for (const num of ballColorSets.red) {
          toggleSelectedBallIndex(num)
        }
        return
      }
      case QuickSelectionType.blue: {
        for (const num of ballColorSets.blue) {
          toggleSelectedBallIndex(num)
        }
        return
      }
      case QuickSelectionType.green: {
        for (const num of ballColorSets.green) {
          toggleSelectedBallIndex(num)
        }
        return
      }
      case QuickSelectionType.all: {
        for (let num = 1; num < 50; num++) {
          toggleSelectedBallIndex(num)
        }
        return
      }
      case QuickSelectionType.odd: {
        for (let num = 1; num < 26; num++) {
          toggleSelectedBallIndex(num * 2 - 1)
        }
        return
      }
      case QuickSelectionType.even: {
        for (let num = 1; num < 25; num++) {
          toggleSelectedBallIndex(num * 2)
        }
        return
      }
      case QuickSelectionType.big: {
        for (let num = 25; num < 50; num++) {
          toggleSelectedBallIndex(num)
        }
        return
      }
      case QuickSelectionType.small: {
        for (let num = 1; num < 25; num++) {
          toggleSelectedBallIndex(num)
        }
        return
      }
    }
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
    retainRateInfoIndexMap,
    selectedBallIndexesSet,
    lockedBallIndexesSet,
    warningBallIndexesSet,
    maxBetCap,
    maxBetUnits,
    minBetUnits,
    isCashGame,
    bindEvents,
    updateCurrentGameInfo,
    updateSingleBallBetUnits,
    toggleSelectedBallIndex,
    quickSelectBallIndexes,
  }
})
