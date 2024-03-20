import { ref } from 'vue'
import { defineStore } from 'pinia'

import { socket } from '@/helpers/socket'

export const useConnectionStore = defineStore('connection', () => {
  const isConnected = ref<boolean>(false)

  const bindEvents = () => {
    socket.on('connect', () => {
      isConnected.value = true
    })

    socket.on('disconnect', () => {
      isConnected.value = false
    })
  }

  const connect = () => {
    socket.connect()
  }

  return { bindEvents, connect }
})
