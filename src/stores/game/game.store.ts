import { reactive, ref } from 'vue'
import { defineStore } from 'pinia'

import { getGameInfo } from '@/api'
import { socket } from '@/helpers/socket'
import type { SpanInfo } from '@/types'

/**
 * NOTE:
 * Dev phase mock store, implement actual game related data logic later
 */
export const useGameStore = defineStore('game', () => {
  const ballNumber = ref<Number | null>(null) // FIXME: Mock data from web socket utils
  const ballList = ref<Number[]>([]) // FIXME: Mock data from web socket utils
  const currentGameInfo = reactive<{ gameTypeId?: string; span?: SpanInfo }>({})

  // FIXME: Mock bind function
  const bindEvents = () => {
    socket.on('game:numbers', (numbers) => {
      ballList.value = numbers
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

  // FIXME: Mock function, remove later
  const fetchLatestBallNumber = () => {
    console.log('Try login') // FIXME: Remove comment
    ballNumber.value = 666
  }

  // FIXME: Mock emit function, remove later
  const betBall = (betNumber: any) => {
    socket.emit('game:bet', { betNumber }, (res: any) => {
      console.log('Emit response', res.status)
    })
  }

  return {
    ballNumber,
    currentGameInfo,
    bindEvents,
    updateCurrentGameInfo,
    fetchLatestBallNumber,
    betBall,
  }
})
