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
  one_total_amount: string
  one_taken_amount: string
}

export interface PlayControlSetSummaryOption extends PlayControlSummaryOption {
  set_total_amount: string
  set_taken_amount: string
}

export interface PlayControlCommonOption {
  enabled: boolean // true: 啟用, false: 停用 (封號)
  retain_rate?: PlayControlRetainOption
  reward_rate?: PlayControlRewardOption
  summary: PlayControlSummaryOption
  // amount: string // 風險限額, 後端尚未實作
}

/* 2/13 組數使用: ex 台號, 特尾三 */
export interface PlayControlSetOption {
  linked: boolean
}

export interface Pagination {
  index: number
  size: number
  total: number
}
