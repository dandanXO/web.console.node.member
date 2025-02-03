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

export type CommonStepPlayData = {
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
