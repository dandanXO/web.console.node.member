import { type DetailPlayType } from '@/types'

export enum OrderStatus {
  DELETED = 0, // 系統作廢
  CREATED = 1, // 未兌獎
  CANCELED_BY_MEMBER = 2, // 會員刪單
  CANCELED_BY_AGENTX = 3, // 代理刪單
  CANCELED_BY_OPERATOR = 4, // 營運商刪單
  CANCELED_BY_PROVIDER = 5, // 系統商刪單
  REDEEMED = 6, // 已兌獎
  BACKUPED = 7, // 已歸檔
}

export interface Slip {
  id?: string
  game_id?: string
  span_id?: string
  play_id?: string
  reward_rate?: string
  amount?: string
  rebate_amount?: string
  rebate_rate?: string
  refund_amount?: string
  retain_amount?: string
  retain_rate?: string
  reward_amount?: string
  expect_reward_amount_1?: string
  expect_reward_amount_2?: string
  remain_amount?: string
  data: {
    number?: string
    serial?: string
    sets?: string[] | string[][]
    amount?: string // 現金版 Cash game
    symbol?: string
    data?: {
      set?: string[]
      sets: string[][]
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
  created_at?: string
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
  balance_after_created?: string // 投注後餘額
  balance_after_redeemed?: string
  balance_before_created?: string
  balance_before_redeemed?: string
  expect_reward_amount_1?: string // 預期中獎金額最小值
  expect_reward_amount_2?: string // 預期中獎金額最大值
  rebate_amount?: string
  remain_amount?: string
  retain_amount?: string
  reward_amount?: string
  refund_amount?: string
  game?: {
    id: string
    name: string
  }
  span?: {
    id: string
    code: string
  }
  status?: OrderStatus
  /** 注單總筆數 */
  slips_total?: number
}

export interface OrderDataType<S = { data: Slip[] }> {
  // Order 的 data 型別  default: String, WS也會傳 Object, 這是其結構
  game_id: string
  play_id: string
  span_id: string
  slips: S
}

export interface GameOrderTotalSummary {
  amount: string
  rebate_amount: string
  refund_amount: string
  remain_amount: string
  retain_amount: string
  reward_amount: string
  expect_reward_amount_1?: string
  expect_reward_amount_2?: string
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
      rebate_amount: string
      rebate_rate: string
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
export interface HistoryOrder {
  id: string
  user_id: string
  user_category: number
  user_kind: number
  user_cf: string
  user_ct: string
  user_cg: string
  game: {
    id: string
    name: string
  }
  span: {
    id: string
    code: string
    status_1: number
    opened_at_1: string
    closed_at_1: string
    status_2: number
    opened_at_2: string
    closed_at_2: string
  }
  data: string
  slips: {
    id: string
    play_id: string
    data: {
      data: {
        amount?: string
        sets?: string[][]
        serial?: string
        number?: string
        symbol?: string
      }
    }
    amount: string
    retain_rate: string
    retain_amount: string
    rebate_amount: string
    rebate_rate: string
    reward_amount: string
    reward_rate: string
    refund_amount: string
    status: number
    created_at: string
    created_by: {
      id: string
      username: string
      name: string
    }
  }[]
  amount: string
  balance_before_created: string
  balance_after_created: string
  balance_before_redeemed: string | null
  balance_after_redeemed: string | null
  retain_amount: string
  expect_amount: string // 可贏金額
  rebate_amount: string // 退水/返還金額
  result_amount: string // 結果金額
  status: number
}

export interface TestBetConfirmSlipInfo {
  number?: string
  reward_rate: string
  amount: string
  serial?: string // 對應 Qiuse 的 serial
  symbol?: string // 對應 Qiuse 的 symbol
  play_id?: string
}

export interface TestBetConfirmSlip {
  play_id: string
  slipInfo: TestBetConfirmSlipInfo[]
}

export interface TestBetErrorItem {
  number?: string
  symbol?: string
  play_id: DetailPlayType
}

export interface TestBetError {
  code: number
  numbers?: TestBetErrorItem[]
  symbols?: TestBetErrorItem[]
}
