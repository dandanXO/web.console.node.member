import { ref } from 'vue'
import { defineStore } from 'pinia'

import { socket } from '@/helpers/socket'

/**
 * NOTE:
 * Dev phase mock store, implement actual game related data logic later
 */
export const useGameStore = defineStore('game_store', () => {
  const ballNumber = ref<Number | null>(null) // FIXME: Mock data from web socket utils
  const ballList = ref<Number[]>([]) // FIXME: Mock data from web socket utils

  const fetchLatestBallNumber = () => {
    console.log('Try login') // FIXME: Remove comment
    ballNumber.value = 666
  }

  // FIXME: Mock bind function
  const bindEvents = () => {
    socket.on('game:numbers', (numbers) => {
      ballList.value = numbers
    })
  }

  // FIXME: Mock emit function
  const betBall = (betNumber: any) => {
    socket.emit('game:bet', { betNumber }, (res: any) => {
      console.log('Emit response', res.status)
    })
  }

  return { ballNumber, fetchLatestBallNumber, bindEvents, betBall }
})
