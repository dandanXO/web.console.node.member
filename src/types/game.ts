import type { DetailPlayType, PeibiSet, SubPlayTypes, ShuangmianSymbol } from './play'
import type { SpanInfo, SpanStatus } from './span'

export type GameTypeId =
  | 'LOTTOSIX' // 六合彩
  | 'LOTTO649' // 大樂透
  | 'LOTTO539' // 539
  | 'LOTTOCA5' // 天天樂
  | 'LOTTO638' // 威力彩
  | 'SYUANRD' // 迦納彩

export type NavbarSelectGameTypeId =
  | 'LOTTOSIX' // 六合彩
  | 'LOTTO649' // 大樂透
  | 'LOTTO539' // 539
  | 'LOTTOCA5' // 天天樂
  | 'LOTTO638' // 威力彩
  | 'SYUANRD' // 迦納彩
  | 'ALL' // 全部遊戲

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
  play: Record<
    SubPlayTypes, // 未來可以因應 WS 擴充
    {
      enabled: boolean
      set: Map<ShuangmianSymbol, boolean> // 未來可以因應 WS 擴充
    }
  >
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
  xiaos: string[] // Example: ["SHU", "NIU", "HU", "TU"...]
}

export interface GameSetting {
  id: GameTypeId
  gametype_id: GameTypeId
  name: string
  data?: GameData
  status: SpanStatus
  span?: SpanInfo
}

type BaseGameResultInfo = {
  general?: string[]
  special?: string[]
}

export type DetailGameResultInfo = {
  NS: number | undefined // 總和
  QUANCHE_NS_OE: string // UI目前無使用
  QUANCHE_NS_LS: string // UI目前無使用
  ZHENGMA_OE: string[] // 正碼單雙
  ZHENGMA_LS: string[] // 正碼大小
  ZHENGMA_DS_OE: string[] // UI目前無使用
  ZHENGMA_DS_LS: string[] // UI目前無使用
  TEMA_OE: string[] // 特碼單雙
  TEMA_LS: string[] // 特碼大小
  TEMA_DS_OE: string[] // UI目前無使用
  TEMA_DS_LS: string[] // UI目前無使用
  TAIHAO: string[]
  TEWEI3: string
  TOTAL: string // 總分(未定義)
  QIUSE_GENERAL: string[] // UI目前無使用
  QIUSE_SPECIAL: string[] // UI目前無使用
  QIUSE_RGB: string[] // UI目前無使用
  SHENGXIAO_GENERAL: string[] // UI目前無使用
  SHENGXIAO_SPECIAL: string[] // UI目前無使用
}

export interface GameResult {
  id: string
  game_id: GameTypeId
  code: string
  result?: BaseGameResultInfo & DetailGameResultInfo
  claimed_at_1?: string
}

/**
 * 開獎結果範例
 * {
 *   "general": ["05", "07", "15", "17", "25", "27"],
 *   "special": ["35"],
 *   "QUANCHE_NS_OE": "E",
 *   "QUANCHE_NS_LS": "S",
 *   "ZHENGMA_OE": ["O", "O", "O", "O", "O", "O"],
 *   "ZHENGMA_LS": ["S", "S", "S", "S", "L", "L"],
 *   "ZHENGMA_DS_OE": ["O", "O", "E", "E", "O", "O"],
 *   "ZHENGMA_DS_LS": ["S", "L", "S", "L", "L", "L"],
 *   "ZHENGMA_DT_LS": ["L", "L", "L", "L", "L", "L"],
 *   "TEMA_OE": ["O"],
 *   "TEMA_LS": ["L"],
 *   "TEMA_DS_OE": ["E"],
 *   "TEMA_DS_LS": ["L"],
 *   "TEMA_DT_LS": ["L"],
 *   "TAIHAO": ["50", "71", "51", "72", "52"],
 *   "TEWEI3": "112",
 *   "QIUSE_GENERAL": ["G", "R", "B", "G", "R", "B"],
 *   "QIUSE_SPECIAL": ["G"],
 *   "QIUSE_RGB": [],
 *   "SHENGXIAO_GENERAL": ["NIU", "ZHU", "TU", "NIU", "SHE", "TU"],
 *   "SHENGXIAO_SPECIAL": ["YANG"]
 * }
 */
