/**
 * Separate types/interfaces into different files after types grow too complex
 */
export interface BaseResponse<T> {
  err: number
  msg: T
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

interface SpanEditorInfo {
  id: string
  username: string
  name: string
}

interface SpanInfo {
  id: string
  code: string
  status: number
  opened_at: Date
  opened_by: SpanEditorInfo
  closed_at: Date
  closed_by: SpanEditorInfo
  claimed_at?: Date
  claimed_by?: SpanEditorInfo
  started_at?: Date
  started_by?: SpanEditorInfo
  stopped_at?: Date
  stopped_by?: SpanEditorInfo
  shifted_at?: Date
  shifted_by?: SpanEditorInfo
  created_at: Date
  created_by: SpanEditorInfo
}

export interface GamePreviewInfo {
  id: string
  gametype_id: string
  name: string
  span: SpanInfo
}
