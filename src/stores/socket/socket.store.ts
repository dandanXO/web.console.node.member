import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { useWebSocket } from '@vueuse/core'

import type { SocketRequestMsg, SocketResponseMsg, SocketResponseData } from '@/types'
import Events from '@/utils/events'
import { useUserStore } from '@/stores'
import {
  MAX_RECONNECT_ATTEMPTS,
  RECONNECT_INTERVAL,
  PING_INTERVAL,
  PONG_TIMEOUT,
} from '@/utils/constants'

export const useSocketStore = defineStore('socket', () => {
  const events = ref<Events>(new Events())
  const isConnected = ref<boolean>(false)
  const reconnectCount = ref(0)

  const userStore = useUserStore()

  const socketUrl = computed(
    () => `${import.meta.env.VITE_WS_HOST}?token=${userStore.authToken}&reconnect=${Date.now()}`,
  )

  const isReconnectFailed = computed(() => reconnectCount.value > MAX_RECONNECT_ATTEMPTS)

  const {
    open: connect,
    status,
    data: wsData,
    send,
    close,
  } = useWebSocket(socketUrl, {
    immediate: false, // 需要等待 userStore.authToken 有值才進行連線
    autoConnect: false, // 於登入時主動連線
    onConnected: () => {
      console.log('WS connected') // FIXME: Temp debug purpose, remove later  (SL-672)
    },
    onDisconnected: () => {
      // NOTE: 需要監測是否 show console (token = null)
      console.log('WS disconnected') // FIXME: Temp debug purpose, remove later  (SL-672)
    },
    onError: (ws, event) => {
      isConnected.value = false
      console.log('WS error', event) // FIXME: Temp debug purpose, remove later  (SL-672)
    },
    autoReconnect: {
      /**
       * 不使用 useWebSocket 內建的 retries: number 設定，而是改用 retries: Function 並自行計算重連次數，原因如下：
       *
       * 當發生以下情況時：
       * 1. 前端重連成功
       * 2. 後端主動斷開連接
       *
       * useWebSocket 會將此視為新的連接嘗試，重置重連計數器，這可能導致無限重連的問題。
       * 因此，我們需要在前端自行維護 reconnectCount 計數器，以確保重連次數的正確控制。
       */
      retries: (retired: number) => {
        console.log('WS reconnect retired:', retired)
        console.log('WS reconnect reconnectCount:', reconnectCount.value, status.value)
        reconnectCount.value++
        return !isReconnectFailed.value
      },
      delay: RECONNECT_INTERVAL,
      onFailed: () => {
        isConnected.value = false
        console.log('WS reconnect maximum retry times reached.') // FIXME: Temp debug purpose, remove later  (SL-672)
      },
    },
    heartbeat: {
      message: JSON.stringify({
        action: 'REQ.PING',
      }),
      responseMessage: JSON.stringify({
        action: 'RSP.PONG',
      }),
      interval: PING_INTERVAL,
      pongTimeout: PONG_TIMEOUT,
    },
  })

  const emit = (msg: SocketRequestMsg) => {
    if (status.value === 'OPEN') {
      send(JSON.stringify(msg))
    } else {
      // TODO: Throw error when trying to send message when not connected (SL-145)
      console.error('Trying to send message when not connected.', msg)
    }
  }

  const on = (action: string, cb: (data: SocketResponseData<any>) => void) => {
    if (typeof cb !== 'function') return

    events.value.on(action, cb)
  }

  watch(wsData, (newWsData) => {
    try {
      /**
       * Regular WS message event broadcast
       */
      events.value.emit('message', newWsData)

      /**
       * Our self-defined WS interface handling below
       */
      const msg = JSON.parse(newWsData) as SocketResponseMsg
      const { action, data } = msg

      if (action === 'CONNECTED') {
        isConnected.value = true
        reconnectCount.value = 0
      }

      events.value.emit(action, data)
    } catch (err) {
      // TODO: Handle ws message parse error
    }
  })

  const waitForWsConnection = () => {
    if (status.value === 'CLOSED' && userStore.authToken) {
      console.log('waitForWsConnection, re-connect using token:', userStore.authToken) // FIXME: Temp debug purpose, remove later  (SL-672)
      connect()
    } else {
      console.log('waitForWsConnection, status:', status.value)
      console.log('waitForWsConnection, token:', userStore.authToken)
    }

    return new Promise((res) => on('CONNECTED', res))
  }

  const disconnect = () => {
    if (status.value === 'OPEN' || status.value === 'CONNECTING') {
      console.log('Active disconnect while', status.value) // FIXME: Temp debug purpose, remove later  (SL-672)
      close()
    }

    isConnected.value = false
  }

  return {
    status,
    isConnected,
    isReconnectFailed,
    connect,
    disconnect,
    emit,
    on,
    waitForWsConnection,
  }
})
