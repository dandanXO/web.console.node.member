import type {
  PlayControlCommonOption,
  PlayControlRetainOption,
  PlayControlRewardOption,
} from './base'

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
