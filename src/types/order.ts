import type { SpanStatus } from './span'

export interface Slip {
  id?: string
  game_id?: string
  span_id?: string
  play_id?: string
  reward_rate?: string
  amount?: string
  data: {
    number?: string
    serial?: string
    sets?: string[] | string[][]
    amount?: string // 現金版 Cash game
    symbol?: string
    data?: {
      number?: string
      serial?: string
      amount?: string
      symbol?: string
    }
  }
  error?: {
    code: number
    data: any
  }
}

export interface Order<D = string> {
  id?: string
  site_id?: string
  game_id: string
  play_id?: string
  span_id: string
  slips: Slip[]
  amount?: string
  data?: D
  status?: SpanStatus
}

export interface XingpengOrder
  extends Order<{
    game_id: string
    play_id?: string
    span_id: string
    slips: Array<{
      data: {
        amount: string
        sets: string[][]
      }
    }>
  }> {}
