/**
 * TODO: Remove socket.ts helper once socket store is fully functional
 */

import Events from '@/utils/events'

export interface SocketRequestMsg {
  action: string
  data: any
}

class Socket {
  private instance: WebSocket | null = null
  private pingInterval: number | null = null
  private reconnectInterval: number | null = null
  private events: Events = new Events()
  private isReconnecting: boolean = false

  initSocket(token: string) {
    // Auth token is only needed once when establishing init connection
    this.instance = new WebSocket(`${import.meta.env.VITE_WS_HOST}?token=${token}`)
    this._listenConnectSuccess()
    this._listenConnectError()
    this._listenSocketMessage()

    return socket
  }

  _listenConnectSuccess() {
    this.instance!.onopen = (e) => {
      this.reconnectInterval && clearInterval(this.reconnectInterval)
      this.isReconnecting = false
      this.events.emit('open', e)
    }
  }

  _listenConnectError() {
    this.instance!.onerror = (e) => {
      // TODO: Handle ws connect error
    }
  }

  /**
   * Web socket will disconnect if not ping in 15 sec.
   */
  _setupPingInterval() {
    if (this.pingInterval) {
      clearInterval(this.pingInterval)
    }

    this.pingInterval = setInterval(() => {
      if (this.instance?.readyState === WebSocket.OPEN) {
        const msg = {
          action: 'REQ.PING',
        }
        this.instance?.send(JSON.stringify(msg))
      }
    }, 15 * 1000)
  }

  _listenSocketMessage() {
    this.instance!.onmessage = (e) => {
      this.events.emit('message', e)

      try {
        const msg = JSON.parse(e.data)
        const { action, data } = msg

        if (action === 'CONNECTED') {
          this._setupPingInterval()
        }

        this.events.emit(action, data)
      } catch (err) {
        // TODO: Handle ws message parse error
      }
    }
  }

  emit(msg: SocketRequestMsg) {
    if (this.instance?.readyState === WebSocket.OPEN) {
      this.instance.send(JSON.stringify(msg))
    } else {
      // TODO: Throw error when trying to send message when not connected (SL-145)
    }
  }

  on(action: string, cb: Function) {
    if (typeof cb !== 'function') return

    this.events.on(action, cb)
  }

  close() {
    this.instance?.close()
  }

  reconnect(token: string) {
    if (this.isReconnecting) return

    this.isReconnecting = true
    this.reconnectInterval ? clearInterval(this.reconnectInterval) : this.initSocket(token)
    this.reconnectInterval = setInterval(() => this.initSocket(token), 15 * 1000)
  }
}

export const socket = new Socket()
