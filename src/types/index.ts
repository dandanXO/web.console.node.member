/**
 * Separate types/interfaces into different files after types grow too complex
 */
export interface ErrorMsg {
  code: number
  data: any
}

export enum ErrorCode {
  'success' = 0,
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
  id: string
  code: string
  status: SpanStatus
  opened_at: string // time format: 2024-05-18T01:00:00
  opened_by: SpanEditorInfo
  closed_at: string // time format: 2024-05-18T01:00:00
  closed_by: SpanEditorInfo
  claimed_at?: string // time format: 2024-05-18T01:00:00
  claimed_by?: SpanEditorInfo
  started_at?: string // time format: 2024-05-18T01:00:00
  started_by?: SpanEditorInfo
  stopped_at?: string // time format: 2024-05-18T01:00:00
  stopped_by?: SpanEditorInfo
  shifted_at?: string // time format: 2024-05-18T01:00:00
  shifted_by?: SpanEditorInfo
  created_at: string // time format: 2024-05-18T01:00:00
  created_by: SpanEditorInfo
}

export type GameTypeId =
  | 'LOTTOSIX' // 六合彩
  | 'LOTTO649' // 大樂透
  | 'LOTTO539' // 539
  | 'LOTTOCA5' // 天天樂
  | 'LOTTO638' // 威力彩
  | 'SYUANRD' // 迦納彩

export interface GameInfo {
  id: GameTypeId
  gametype_id: GameTypeId
  name: string
  span?: SpanInfo
  status: SpanStatus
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

export interface NavLink {
  id: string
  url: string
  iconUrl: string
  text: string
}

export type MainPlayType =
  | 'QUANCHE' // 全車
  | 'TEMA' // 特碼
  | 'ZHENGMA' // 正碼
  | 'XINGPENG' // 星碰
  | 'TAIHAO' // 台號
  | 'TIANPENG' // 天碰
  | 'TEWEI3' // 特尾三
  | 'TAOCAN' // 套餐
  | 'BUZHONG' // 自選不中
  | 'EXPRESS_INPUT' // 快速輸入

export type DetailPlayType =
  | Partial<MainPlayType>
  | 'QUANCHE_PEIBI' // 全車配比包牌
  | 'QUANCHE_SHUANGMIAN' // 全車雙面包牌
  | 'ZHENGMA_PEIBI' // 正碼配比包牌
  | 'ZHENGMA_SHUANGMIAN' // 正碼雙面包牌
  | 'TEMA_PEIBI' // 特碼配比包牌
  | 'TEMA_SHUANGMIAN' // 特碼雙面包牌
  | '2XING' // 二星
  | '3XING' // 三星
  | '4XING' // 四星
  | '5XING' // 五星
  | 'TIANPENG2' // 天碰二
  | 'TIANPENG3' // 天碰三
  | 'TIANPENG4' // 天碰四
  | '5BUZHONG' // 五不中
  | '6BUZHONG' // 六不中
  | '7BUZHONG' // 七不中
  | '8BUZHONG' // 八不中
  | '9BUZHONG' // 九不中
  | '10BUZHONG' // 十不中
  | '11BUZHONG' // 十一不中
  | '12BUZHONG' // 十二不中
