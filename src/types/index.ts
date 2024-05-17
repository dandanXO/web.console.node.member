/**
 * Separate types/interfaces into different files after types grow too complex
 */
export interface ErrorMsg {
  code: number
  data: any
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

export interface UserInfo {
  id: string
  category: number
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
  created = 1, // 已建盤
  opened = 2, // 已開盤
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

export interface GameInfo {
  id: string
  gametype_id: string
  name: string
  span?: SpanInfo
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
