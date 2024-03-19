import { reactive } from 'vue'
import { io, Socket } from 'socket.io-client'

export const state = reactive<{
  connected: boolean
  fooEvents: any[]
  barEvents: any[]
}>({
  connected: false,
  fooEvents: [],
  barEvents: [],
})

// TODO: Setup NODE_ENV
const SOCKET_URL = process.env.NODE_ENV === 'production' ? 'ws://prod.com' : 'ws://test.com'

export const socket: Socket = io(SOCKET_URL)

socket.on('connect', () => {
  state.connected = true
})

socket.on('foo', (...args) => {
  state.fooEvents.push(args)
})

socket.on('bar', (...args) => {
  state.barEvents.push(args)
})
