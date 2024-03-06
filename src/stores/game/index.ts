import { ref } from 'vue'
import { defineStore } from 'pinia'

/**
 * NOTE:
 * Dev phase mock store, implement actual game related data logic later
 */
export const useGameStore = defineStore('game_store', () => {
  const ballNumber = ref<Number | null>(null) // TODO: Mock data from web socket utils

  const fetchLatestBallNumber = () => {
    console.log('Try login') // FIXME: Remove comment
    ballNumber.value = 666
  }

  return { ballNumber, fetchLatestBallNumber }
})
