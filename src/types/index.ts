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
