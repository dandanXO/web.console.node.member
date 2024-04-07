import { reactive, ref, watch } from 'vue'
import { defineStore } from 'pinia'

import { getGameInfo } from '@/api'
import { socket } from '@/helpers/socket'
import type { SpanInfo } from '@/types'

/**
 * NOTE:
 * Dev phase mock store, implement actual game related data logic later
 */
export const useGameStore = defineStore('game', () => {
  const currentGameInfo = reactive<{ gameTypeId?: string; span?: SpanInfo }>({})
  const totalBetUnits = ref(new Map<number, number>())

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

  const updateSingleBallBetUnits = ({ units, ballIndex }: { units: number; ballIndex: number }) => {
    totalBetUnits.value.set(ballIndex, units)
  }

  watch(
    totalBetUnits,
    (newTotalBetUnits) => {
      console.log('[Game Store] New Bets:', Object.fromEntries([...newTotalBetUnits]))
    },
    { deep: true },
  )

  return {
    currentGameInfo,
    bindEvents,
    updateCurrentGameInfo,
    updateSingleBallBetUnits,
  }
})
