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

export interface Order {
  id?: string
  site_id?: string
  game_id: string
  play_id?: string
  span_id: string
  slips: Slip[]
  amount?: string
  data?: string
  status?: SpanStatus
}

/* 暫定分類項目 */
export type CategorizedItem = {
  id: number
  date: string
  weekDay: number
  betAmount: number
  return: string
  result: string
  orders: {
    gameId: string
    span_code: string
    created_at: string
    status: number
    id: string
    play_id: string
    numbers: string[]
    bet_amount: number
    balance_after_bet: number
    potential_win: number
    return: string
    refund_amount: string
    return_amount: string
    result: string
    slips: {
      id: string
      play_id: string
      data: string
      amount: string
      retain_rate: string
      retain_amount: string
      rebete_amount: string
      rebete_rate: string
      reward_amount: string
      reward_rate: string
      refund_amount: string
      result: string
      created_at: string
      status: number
      created_by: {
        id: string
        username: string
        name: string
      }
    }[]
  }[]
}
