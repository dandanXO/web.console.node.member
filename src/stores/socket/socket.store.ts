import { ref } from 'vue'
import { defineStore } from 'pinia'

import type { SocketRequestMsg, SocketResponseMsg, SocketResponseData } from '@/types'
import Events from '@/utils/events'

export const useSocketStore = defineStore('socket', () => {
  const socket = ref<WebSocket>()
  const pingInterval = ref<number>()
  const reconnectInterval = ref<number>()
  const events = ref<Events>(new Events())
  const isConnected = ref<boolean>(false)
  const isReconnecting = ref<boolean>(false)

  const initSocket = (token: string) => {
    // Auth token is only needed once when establishing init connection
    socket.value = new WebSocket(`${import.meta.env.VITE_WS_HOST}?token=${token}`)
    listenConnectOpen()
    listenConnectClose()
    listenConnectError()
    listenSocketMessage()

    return socket
  }

  const listenConnectOpen = () => {
    if (!socket.value) return

    socket.value.onopen = (e) => {
      clearAllTimers()
      isReconnecting.value = false
      events.value.emit('open', e)
    }
  }

  const listenConnectClose = () => {
    if (!socket.value) return

    socket.value.onclose = (e) => {
      clearAllTimers()
      isConnected.value = false
      // reconnect() // TODO: Need to confirm reconnect mechanism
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
  const setupPingInterval = () => {
    if (pingInterval.value) {
      clearInterval(pingInterval.value)
    }

    pingInterval.value = setInterval(() => {
      if (socket.value?.readyState === WebSocket.OPEN) {
        const msg = {
          action: 'REQ.PING',
        }
        socket.value.send(JSON.stringify(msg))
      }
    }, 15 * 1000)
  }

  const listenSocketMessage = () => {
    if (!socket.value) return

    socket.value.onmessage = (e: MessageEvent) => {
      events.value.emit('message', e)

      try {
        const msg = JSON.parse(e.data) as SocketResponseMsg
        const { action, data } = msg

        // FIXME: Remove after dev phase
        console.log(`action: ${action}, data: ${JSON.stringify(data)}`, data)

        if (action === 'CONNECTED') {
          isConnected.value = true
          setupPingInterval()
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
    }
  }

  const on = (action: string, cb: (data: SocketResponseData<any>) => void) => {
    if (typeof cb !== 'function') return

    events.value.on(action, cb)
  }

  const close = () => {
    socket.value?.close()
  }

  const reconnect = (token: string) => {
    if (isReconnecting.value) return

    isReconnecting.value = true
    reconnectInterval.value ? clearInterval(reconnectInterval.value) : initSocket(token)
    reconnectInterval.value = setInterval(() => initSocket(token), 15 * 1000)
  }

  const clearAllTimers = () => {
    pingInterval.value && clearInterval(pingInterval.value)
    reconnectInterval.value && clearInterval(reconnectInterval.value)
  }

  const waitForWsConnection = () => {
    return new Promise((res) => on('CONNECTED', res))
  }

  return {
    socket,
    isConnected,
    initSocket,
    emit,
    on,
    close,
    reconnect,
    waitForWsConnection,
  }
})
