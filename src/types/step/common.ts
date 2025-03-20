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

export interface PlayControlCommonOption {
  enabled: boolean // true: 啟用, false: 停用 (封號)
  retain_rate?: PlayControlRetainOption
  reward_rate?: PlayControlRewardOption
  summary: PlayControlSummaryOption
  // amount: string // 風險限額, 後端尚未實作
}

/* 組數用: ex 台號, 特尾三 */
export interface PlayControlSetOption {
  linked: boolean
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

export interface PlayControlSummaryOption {
  amount: string
  retain_amount: string
}

export type CommonStepPlayData = {
  CF0: {
    number: {
      [key: string]: {
        linked: boolean // 是否連動控盤換算
      }
    }
  }
  CF1: {
    CTA: {
      CGM: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
      CGS: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
    }
    CTB: {
      CGM: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
      CGS: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
    }
  }
  CF2: {
    CTA: {
      CGM: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
      CGS: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
    }
    CTB: {
      CGM: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
      CGS: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
    }
  }
}

export interface PageInfo {
  index: number
  size: number
  total: number
}
