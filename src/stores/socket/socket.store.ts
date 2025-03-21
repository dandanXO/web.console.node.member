import { ref } from 'vue'
import { defineStore } from 'pinia'

import type { SocketRequestMsg, SocketResponseMsg, SocketResponseData } from '@/types'
import Events from '@/utils/events'
import { useAuthStore } from '@/stores'
import {
  MAX_RECONNECT_ATTEMPTS,
  RECONNECT_INTERVAL,
  PING_INTERVAL,
  PONG_TIMEOUT,
} from '@/utils/constants'

export const useSocketStore = defineStore('socket', () => {
  const socket = ref<WebSocket>()
  const events = ref<Events>(new Events())
  const isConnected = ref<boolean>(false)
  const reconnectAttempts = ref(0)

  const authStore = useAuthStore()

  // Timers
  let pingTimer: number | null = null
  let pongTimer: number | null = null
  let reconnectTimer: number | null = null

  const connect = () => {
    disconnect()

    try {
      // Auth token is only needed once when establishing init connection
      socket.value = new WebSocket(`${import.meta.env.VITE_WS_HOST}?token=${authStore.authToken}`)
      listenConnectOpen()
      listenConnectClose()
      listenConnectError()
      listenSocketMessage()

      return socket.value
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error)
    }
  }

  const disconnect = () => {
    if (socket.value?.readyState !== WebSocket.CLOSED) {
      // Only manually close socket when it's not closed/closing
      if (socket.value?.readyState !== WebSocket.CLOSING) {
        socket.value?.close()
      }
    }

    clearPingPongTimers()
    isConnected.value = false
  }

  const reconnect = () => {
    if (reconnectTimer) {
      clearInterval(reconnectTimer)
      reconnectTimer = null
    }

    reconnectAttempts.value++

    if (reconnectAttempts.value > MAX_RECONNECT_ATTEMPTS) {
      authStore.logout()
    }

    reconnectTimer = window.setInterval(() => connect(), RECONNECT_INTERVAL)
  }

  const listenConnectOpen = () => {
    if (!socket.value) return

    socket.value.onopen = (e) => {
      events.value.emit('open', e)
    }
  }

  const listenConnectClose = () => {
    if (!socket.value) return

    socket.value.onclose = (e) => {
      clearPingPongTimers()
      isConnected.value = false
    }
  }

  const listenConnectError = () => {
    if (!socket.value) return

    socket.value.onerror = (e) => {
      // TODO: Handle ws connect error
    }
  }

  /**
   * Web socket will disconnect if not ping in 15 sec.
   */
  const handlePing = () => {
    if (pingTimer) {
      clearInterval(pingTimer)
    }

    pingTimer = window.setInterval(() => {
      if (socket.value?.readyState === WebSocket.OPEN) {
        const msg = {
          action: 'REQ.PING',
        }
        socket.value.send(JSON.stringify(msg))

        if (pongTimer) {
          clearTimeout(pongTimer)
        }

        pongTimer = window.setTimeout(() => {
          reconnect()
        }, PONG_TIMEOUT)
      }
    }, PING_INTERVAL)
  }

  const handlePong = () => {
    if (pongTimer) {
      clearTimeout(pongTimer)
      pongTimer = null
    }
  }

  const listenSocketMessage = () => {
    if (!socket.value) return

    socket.value.onmessage = (e: MessageEvent) => {
      events.value.emit('message', e)

      try {
        const msg = JSON.parse(e.data) as SocketResponseMsg
        const { action, data } = msg

        if (action === 'CONNECTED') {
          isConnected.value = true
          reconnectAttempts.value = 0
          reconnectTimer && clearInterval(reconnectTimer)
          reconnectTimer = null

          handlePing()
        }

        if (action === 'RSP.PONG') {
          handlePong()
        }

        events.value.emit(action, data)
      } catch (err) {
        // TODO: Handle ws message parse error
      }
    }
  }

  const emit = (msg: SocketRequestMsg) => {
    if (socket.value?.readyState === WebSocket.OPEN) {
      socket.value.send(JSON.stringify(msg))
    } else {
      // TODO: Throw error when trying to send message when not connected (SL-145)
      console.error('Trying to send message when not connected.', msg)
    }
  }

  const on = (action: string, cb: (data: SocketResponseData<any>) => void) => {
    if (typeof cb !== 'function') return

    events.value.on(action, cb)
  }

  const clearPingPongTimers = () => {
    pingTimer && clearInterval(pingTimer)
    pingTimer = null

    pongTimer && clearTimeout(pongTimer)
    pongTimer = null
  }

  const waitForWsConnection = () => {
    if (socket.value?.readyState === WebSocket.CONNECTING) {
      return new Promise((res) => on('CONNECTED', res))
    } else if (socket.value?.readyState === WebSocket.CLOSED) {
      reconnect()
      return new Promise((res) => on('CONNECTED', res))
    }
  }

  return {
    socket,
    isConnected,
    connect,
    disconnect,
    reconnect,
    emit,
    on,
    waitForWsConnection,
  }
})
