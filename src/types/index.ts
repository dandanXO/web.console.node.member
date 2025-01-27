/**
 * Separate types/interfaces into different files after types grow too complex
 */
export interface ErrorMsg {
  code: number
  data: any
}

export enum ErrorCode {
  'success' = 0,
  'bet' = 90000,
  'site' = 900,
}

export interface BaseResponse<T> {
  err: number
  msg: T & ErrorMsg
}

export interface SocketRequestMsg {
  action: string
  data?: any
}

export interface SocketResponseData<T> {
  err: number
  msg: T
}

export interface SocketResponseMsg {
  action: string
  data: SocketResponseData<any>
}

export interface UserCredentials {
  username: string
  password: string
}

export interface WalletInfo {
  id: string
  category: number
  balance: string
}

// 1 = 信用, 2 = 現金
export enum UserCategory {
  credit = 1,
  cash = 2,
}

// cost: 成本盤, odds: 賠率盤
export enum ControlMode {
  'cost' = 'CF1',
  'odds' = 'CF2',
}

// a: A盤, b: B盤
export enum ControlType {
  'a' = 'CTA',
  'b' = 'CTB',
}

// main: 主盤, sub: 分盤
export enum ControlUserGroup {
  'main' = 'CGM',
  'sub' = 'CGS',
}

export interface UserInfo {
  id: string
  category: UserCategory
  username: string
  mode: number
  name: string
  status: number
  roles: string[]
  permissions: string[]
  wallets: WalletInfo[]
  cf: ControlMode
  ct: ControlType
  cg: ControlUserGroup
}

export interface SpanEditorInfo {
  id: string
  username: string
  name: string
}

export enum SpanStatus {
  canceled = 0, // 已取消
  created = 1, // 已建盤
  opened = 2, // 已開盤
  closed = 3, // 已關盤
  closedWithResult = 4, // 已關盤 + 已開獎
  closedAndRedeeming = 5, // 已關盤 + 兌獎中
  closedAndRedeemed = 6, // 已關盤 + 已兌獎
  closedAndBackuping = 7, // 已關盤 + 歸檔中
  closedAndBackuped = 8, // 已關盤 + 已歸檔
}

export interface SpanInfo {
  id: string // 期別代碼
  site_id?: string // 站台代碼
  game_id: string // 遊戲代碼
  code: string // 期別編號
  data?: any // 期別設定 // TODO: Need to confirm data structure with Sean
  result?: any // 開獎結果 // TODO: Need to confirm data structure with Sean
  status_1: SpanStatus // 成本盤期別狀態
  status_2: SpanStatus // 賠率盤期別狀態
  opened_at_1: string
  opened_at_2: string
  opened_by_1?: SpanEditorInfo
  opened_by_2?: SpanEditorInfo
  closed_at_1: string
  closed_at_2: string
  closed_by_1?: SpanEditorInfo
  closed_by_2?: SpanEditorInfo
  claimed_at_1?: string
  claimed_at_2?: string
  claimed_by_1?: SpanEditorInfo
  claimed_by_2?: SpanEditorInfo
  redeem_started_at_1?: string
  redeem_started_at_2?: string
  redeem_started_by_1?: SpanEditorInfo
  redeem_stopped_at_1?: string
  redeem_stopped_by_1: SpanEditorInfo
  redeem_started_by_2?: SpanEditorInfo
  redeem_stopped_at_2?: string
  redeem_stopped_by_2: SpanEditorInfo
  backup_started_at?: string // timestamp
  backup_started_by?: SpanEditorInfo
  backup_stopped_at?: string // timestamp
  backup_stopped_by?: SpanEditorInfo
  created_at?: string // timestamp
  created_by?: SpanEditorInfo
  started_at?: string // timestamp
  started_by?: SpanEditorInfo
  stopped_at?: string // timestamp
  stopped_by?: SpanEditorInfo
  shifted_at?: string // timestamp
  shifted_by?: SpanEditorInfo
}
export type GameTypeId =
  | 'LOTTOSIX' // 六合彩
  | 'LOTTO649' // 大樂透
  | 'LOTTO539' // 539
  | 'LOTTOCA5' // 天天樂
  | 'LOTTO638' // 威力彩
  | 'SYUANRD' // 迦納彩

interface GamePeriod {
  category: number
  settings1: {
    days_opened_before_closed: number
    time_opened: string // Time format: HH:mm
    time_closed: string // Time format: HH:mm
    weekday_closed: boolean[] // Array order: Mon~Sun
  }
}

export interface PeibiSet {
  symbol: number
  retain_rate: string
}

interface GameControlGroup {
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

export interface PlayControlCommonOption {
  enabled: boolean // true: 啟用, false: 停用 (封號)
  amount: string // 風險限額
}

// TODO: deprecated
export interface PlayControlQiuseOption {
  amount: string // 風險限額
  set: Array<{
    symbol: string // R, R_B ...etc
    enabled: boolean
    reward_rate?: PlayControlRewardOption
    retain_rate?: PlayControlRetainOption
  }>
}

export interface PlayControlRetainOption {
  base: string
  change0: string // 在會員端只需要關注 change0, 後端已經將 change1 合併在 change0 中
  change1: string
}

export interface PlayControlRewardOption {
  base: string
  change0: string // 在會員端只需要關注 change0, 後端已經將 change1 合併在 change0 中
  change1: string
}

export interface PlayControlSummaryOption {
  amount: string
  retain_amount: string
}

// 此 interface 為前端渲染用介面
export interface PlayControlRenderOption extends PlayControlCommonOption {
  number: string // 球號
  retain_rate?: PlayControlRetainOption
  reward_rate?: PlayControlRewardOption
}

export interface ZhengmaStepPlaySerialData<T> {
  [key: string]: {
    number: {
      [key: string]: T
    }
  }
}

export interface QiuseStepPlaySerialData<T> {
  [key: string]: {
    number: {
      [key: string]: T
    }
  }
}

export type ZhengmaStepPlayData = {
  CF0: {
    serial: ZhengmaStepPlaySerialData<{ enabled: boolean }>
  }
} & {
  [key in ControlMode]: {
    [key in ControlType]: {
      amount: string
    } & {
      [key in ControlUserGroup]: {
        serial: ZhengmaStepPlaySerialData<{
          reward_rate: PlayControlRewardOption // TODO: 後端尚未回傳
          retain_rate: PlayControlRetainOption
          summary: PlayControlSummaryOption
        }>
      }
    }
  }
}

export type QiuseIndex =
  | 'general_1'
  | 'general_2'
  | 'general_3'
  | 'general_4'
  | 'general_5'
  | 'general_6'
  | 'special_1'

export type QiuseStepPlayData = {
  CF0: {
    serial: {
      [key in QiuseIndex]: {
        set: {
          [symbol: string]: {
            enabled: boolean
            line: boolean
          }
        }
      }
    }
  }
} & {
  [key in ControlMode]: {
    [key in ControlType]: {
      [key in ControlUserGroup]: {
        serial: {
          [key in QiuseIndex]: {
            set: {
              [symbol: string]: {
                reward_rate?: PlayControlRewardOption
                retain_rate?: PlayControlRetainOption
                summary: PlayControlSummaryOption
                stair: any
              }
            }
          }
        }
      }
    }
  }
}

export interface StepData {
  option: {
    play: {
      ZHENGMA?: ZhengmaStepPlayData
      QIUSE?: QiuseStepPlayData
    } & {
      [key in Exclude<DetailPlayType, 'ZHENGMA' | 'QIUSE'>]?: {
        CF0: {
          number: {
            [key: string]: PlayControlCommonOption
          }
        }
        CF1: {
          CTA: {
            CGM: {
              number: {
                [key: string]: {
                  retain_rate: PlayControlRetainOption
                }
              }
            }
            CGS: {
              number: {
                [key: string]: {
                  retain_rate: PlayControlRetainOption
                }
              }
            }
          }
          CTB: {
            CGM: {
              number: {
                [key: string]: {
                  retain_rate: PlayControlRetainOption
                }
              }
            }
            CGS: {
              number: {
                [key: string]: {
                  retain_rate: PlayControlRetainOption
                }
              }
            }
          }
        }
        CF2: {
          CTA: {
            CGM: {
              number: {
                [key: string]: {
                  reward_rate: PlayControlRewardOption
                }
              }
            }
            CGS: {
              number: {
                [key: string]: {
                  reward_rate: PlayControlRewardOption
                }
              }
            }
          }
          CTB: {
            CGM: {
              number: {
                [key: string]: {
                  reward_rate: PlayControlRewardOption
                }
              }
            }
            CGS: {
              number: {
                [key: string]: {
                  reward_rate: PlayControlRewardOption
                }
              }
            }
          }
        }
      }
    }
  }
}

export interface Step {
  id: string
  game_id: string
  span_id: string
  play_id: string
  data: StepData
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

export enum ZodiacType {
  dragon = 'dragon',
  rabbit = 'rabbit',
  tiger = 'tiger',
  ox = 'ox',
  rat = 'rat',
  pig = 'pig',
  dog = 'dog',
  rooster = 'rooster',
  monkey = 'monkey',
  goat = 'goat',
  horse = 'horse',
  snake = 'snake',
}

export enum QuickSelectionType {
  red = 'red',
  blue = 'blue',
  green = 'green',
  all = 'all',
  odd = 'odd',
  even = 'even',
  big = 'big',
  small = 'small',
}

export enum SumSelectionType {
  sumOdd = 'sumOdd',
  sumEven = 'sumEven',
  sumBig = 'sumBig',
  sumSmall = 'sumSmall',
}

export enum QiuseColors {
  red = QuickSelectionType.red,
  blue = QuickSelectionType.blue,
  green = QuickSelectionType.green,
}

export enum QiusePickType {
  general = 'general',
  special = 'special',
}

export enum QiuseTypes {
  single = 'single', // 單色, 無大小單雙
  big = 'big',
  small = 'small',
  odd = 'odd',
  even = 'even',
  bigOdd = 'bigOdd',
  bigEven = 'bigEven',
  smallOdd = 'smallOdd',
  smallEven = 'smallEven',
}

export type MainPlayType =
  | 'QUANCHE' // 全車
  | 'TEMA' // 特碼
  | 'ZHENGMA' // 正碼
  | 'XINGPENG' // 星碰
  | 'QIUSE' // 球色
  | 'TAIHAO' // 台號
  | 'TIANPENG' // 天碰
  | 'TEWEI3' // 特尾三
  | 'TAOCAN' // 套餐
  | 'BUZHONG' // 自選不中
  | 'EXPRESS_INPUT' // 快速輸入

/** 星碰玩法類型 */
export type XingpengPlayType =
  | 'XINGPENG2' // 二星
  | 'XINGPENG3' // 三星
  | 'XINGPENG4' // 四星
  | 'XINGPENG5' // 五星

/** 星碰子玩法類型 */
export type XingpengSubPlayType =
  | 'LIANPENG' // 連碰
  | 'ZHUPENG' // 柱碰
  | 'LIANZHUPENG' // 連柱碰
  | 'SHUANGXINGLIANZHUPENG' // 雙星連柱碰
  | 'SHUANGLIANPENG' // 雙連碰
  | 'THREE_ZHONG_TWO' // 三中二
  | 'TWO_ZHONG_TE' // 二中特

/** 星碰碰數計算類型 */
export type XingpengBetCountType =
  | 'XINGPENG2' // 二星
  | 'XINGPENG3' // 三星
  | 'XINGPENG4' // 四星
  | 'XINGPENG5' // 五星
  | '3ZHONG2' // 三中二
  | '3ZHONG3' // 三中三
  | '2ZHONG_TE' // 二中特
  | '2ZHONG2' // 二中二

export type TianpengPlayType =
  | 'TIANPENG2' // 天碰二
  | 'TIANPENG3' // 天碰三
  | 'TIANPENG4' // 天碰四

export type BuzhongPlayType =
  | '5BUZHONG' // 五不中
  | '6BUZHONG' // 六不中
  | '7BUZHONG' // 七不中
  | '8BUZHONG' // 八不中
  | '9BUZHONG' // 九不中
  | '10BUZHONG' // 十不中
  | '11BUZHONG' // 十一不中
  | '12BUZHONG' // 十二不中

export type DetailPlayType =
  | Partial<MainPlayType>
  | 'QUANCHE_PEIBI' // 全車配比包牌
  | 'QUANCHE_SHUANGMIAN' // 全車雙面包牌
  | 'ZHENGMA_PEIBI' // 正碼配比包牌
  | 'ZHENGMA_SHUANGMIAN' // 正碼雙面包牌
  | 'TEMA_PEIBI' // 特碼配比包牌
  | 'TEMA_SHUANGMIAN' // 特碼雙面包牌
  | XingpengPlayType
  | TianpengPlayType
  | BuzhongPlayType

export interface Slip {
  id?: string
  game_id?: string
  span_id?: string
  play_id: string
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
  span_id: string
  slips: Slip[]
  amount?: string
  data?: string
  status?: SpanStatus
}

export interface TabItem {
  id: number
  title: string
  value: any
}

export interface ColorCategory {
  all: number[]
  bigSmall: {
    big: number[]
    small: number[]
  }
  oddEven: {
    odd: number[]
    even: number[]
  }
  multiple: {
    bigOdd: number[]
    bigEven: number[]
    smallOdd: number[]
    smallEven: number[]
  }
}

export enum QuancheNavId {
  numbers = 'numbers',
  shuangmian = 'shuangmian',
  express = 'express',
}

export enum TemaNavId {
  numbers = 'numbers',
  shuangmian = 'shuangmian',
  express = 'express',
}

export enum ZhengmaNavId {
  ballPicker = 'ballPicker',
  shuangmian = 'shuangmian',
  express = 'express',
}

export enum QiuseNavId {
  ballPicker = 'ballPicker',
  red = QiuseColors.red,
  blue = QiuseColors.blue,
  green = QiuseColors.green,
}
