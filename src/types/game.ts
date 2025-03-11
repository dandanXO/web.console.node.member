import type { DetailPlayType, PeibiSet } from './play'
import type { SpanInfo, SpanStatus } from './span'

export type GameTypeId =
  | 'LOTTOSIX' // 六合彩
  | 'LOTTO649' // 大樂透
  | 'LOTTO539' // 539
  | 'LOTTOCA5' // 天天樂
  | 'LOTTO638' // 威力彩
  | 'SYUANRD' // 迦納彩

export interface GamePeriod {
  category: number
  settings1: {
    days_opened_before_closed: number
    time_opened: string // Time format: HH:mm
    time_closed: string // Time format: HH:mm
    weekday_closed: boolean[] // Array order: Mon~Sun
  }
}

export interface GameControlGroup {
  enabled: boolean
  profit_rate?: string
  reward_rate?: string
  retain_rate?: string
  retain_rate_min?: string
  retain_rate_max?: string
  bet_amount_one?: string
  bet_amount_min?: string
  bet_amount_max?: string
  minutes_increase_opened: number
  minutes_decrease_closed: number
  minutes_member_accept_order_behind_opened: number
  minutes_member_refuse_order_before_closed: number
  check_block_in_set?: boolean
  check_amount_risk_in_set?: boolean
  check_amount_number_limit_in_set?: boolean
  set?: PeibiSet[]
}

/**
 * CF = Control From
 * CF1 = Control From Mode 1，成本盤
 * CF2 = Control From Mode 2，賠率盤
 *
 * CT = Control Type
 * CTA = Control Type A，A 盤，低賠高退盤
 * CTB = Control Type B，B 盤，高賠低退盤
 *
 * CG = Control User Group
 * CGM = Control User Group - Main，主盤
 * CGS = Control User Group - Sub，分盤
 *
 * NOTE: 每個遊戲必會有成本盤(CF1), 但不一定有賠率盤, 每個遊戲必會有主盤(CGM), 但不一定有分盤
 */
export interface GameOption {
  minutes_member_accept_cancel_behind_placed: number
  minutes_member_refuse_cancel_behind_opened: number
  minutes_member_refuse_cancel_before_closed: number
  initials_for_span_code?: string
  category_for_span_code?: number
  result: {
    general: number // 遊戲的球數
    special: number // 遊戲的特碼球數
  }
  play: {
    [key in DetailPlayType]: {
      CF1: {
        CTA: {
          CGM: GameControlGroup
          CGS?: GameControlGroup
        }
        CTB: {
          CGM: GameControlGroup
          CGS?: GameControlGroup
        }
      }
      CF2?: {
        CTA: {
          CGM: GameControlGroup
          CGS?: GameControlGroup
        }
        CTB: {
          CGM: GameControlGroup
          CGS?: GameControlGroup
        }
      }
    }
  }
}

export interface GameData {
  version: string
  period: GamePeriod
  numbers: string[] // Example: ["01", "02", "03", ... , "49"]
  option: GameOption
}

export interface GameInfo {
  id: GameTypeId
  gametype_id: GameTypeId
  name: string
  data?: GameData
  status: SpanStatus
  span?: SpanInfo
}

export type DoubleResultKeys =
  | 'zhengyi'
  | 'zhenger'
  | 'zhengsan'
  | 'zhengsi'
  | 'zhengwu'
  | 'zhengliu'

export type SingleResultKeys =
  | 'taiyi'
  | 'taier'
  | 'taisan'
  | 'taisi'
  | 'taiwu'
  | 'teweisan'
  | 'total'

export type TemaResultKeys = 'tedanshuang' | 'tedaxiao'

type BaseResult = {
  general: string[]
  special: string[]
}

type DoubleResult = {
  [key in DoubleResultKeys]: string[]
}

type SingleResult = {
  [key in SingleResultKeys]: string
}

type TemaResult = {
  [key in TemaResultKeys]: string
}

export interface GameResult {
  id: string
  game_id: GameTypeId
  code: string
  result?: BaseResult & DoubleResult & SingleResult & TemaResult
  claimed_at_1?: string
}
