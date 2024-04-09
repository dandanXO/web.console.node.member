import { reactive, ref, watch } from 'vue'
import { defineStore } from 'pinia'

import { getGameInfo } from '@/api'
import { socket } from '@/helpers/socket'
import type { SpanInfo } from '@/types'

export const useGameStore = defineStore('game', () => {
  const currentGameInfo = reactive<{ gameTypeId?: string; span?: SpanInfo }>({})
  const totalBetUnitsIndexMap = ref(new Map<number, number>())
  const retainRatesIndexMap = ref(new Map<number, { rate: number; isModified: boolean }>())
  const selectedBallIndexesSet = ref(new Set<number>())
  const lockedBallIndexesSet = ref(new Set<number>())
  const warningBallIndexesSet = ref(new Set<number>())
  const maxBetCap = ref<number>()
  const maxBetUnits = ref<number>()
  const minBetUnits = ref<number>()
  const minBetStep = ref<number>()
  const isCashGame = ref(false) // 信用版or現金版 flag

  // FIXME: Mock bind function
  const bindEvents = () => {
    socket.on('game:numbers', (values) => {
      // Socket event callbacks
    })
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

  watch(
    totalBetUnitsIndexMap,
    (newTotalBetUnits) => {
      console.log('[Game Store] New Bets:', Object.fromEntries([...newTotalBetUnits]))
    },
    { deep: true },
  )

  return {
    currentGameInfo,
    retainRatesIndexMap,
    selectedBallIndexesSet,
    lockedBallIndexesSet,
    warningBallIndexesSet,
    maxBetCap,
    maxBetUnits,
    minBetUnits,
    minBetStep,
    isCashGame,
    bindEvents,
    updateCurrentGameInfo,
    updateSingleBallBetUnits,
  }
})
