import Events from '@/utils/events'

export interface SocketRequestMsg {
  action: string
  data: any
}

enum SocketReadyState {
  'CONNECTING' = 0,
  'OPEN' = 1,
  'CLOSING' = 2,
  'CLOSED' = 3,
}

class Socket {
  private instance: WebSocket | null = null
  private pingInterval: number | null = null
  private events: Events = new Events()

  initSocket(token: string) {
    // TODO: Use url from env var
    // Auth token is only needed once when establishing init connection
    const socket = new WebSocket(`wss://lottery-member.wincore.io/ws?token=${token}`)

    this.instance = socket

    this.instance.onopen = (e) => {
      console.log('OPEN')
    }

    this.instance.onmessage = (e) => {
      console.log('MESSAGE', JSON.parse(e.data))
      const msg = JSON.parse(e.data)

      if (msg.action === 'CONNECTED') {
        this.setupPingInterval()
      }
    }

    return socket
  }

  emit(msg: SocketRequestMsg) {
    if (this.instance?.readyState === SocketReadyState.OPEN) {
      this.instance.send(JSON.stringify(msg))
    } else {
      // TODO: Throw error when trying to send message when not connected (SL-145)
    }
  }

  on(action: string, cb: Function) {
    if (typeof cb !== 'function') return

    this.events.on(action, cb)
  }

  /**
   * Web socket will disconnect if not ping in 15 sec.
   */
  setupPingInterval() {
    if (this.pingInterval) {
      clearInterval(this.pingInterval)
    }

    this.pingInterval = setInterval(() => {
      if (this.instance?.readyState === SocketReadyState.OPEN) {
        const msg = {
          action: 'REQ.PING',
        }
        this.instance?.send(JSON.stringify(msg))
      }
    }, 15 * 1000)
  }
}

export const socket = new Socket()
