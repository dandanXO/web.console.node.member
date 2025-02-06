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
