import type { ControlMode, ControlType, ControlUserGroup } from '../user'
import type {
  PlayControlRetainOption,
  PlayControlSummaryOption,
  PlayControlRewardOption,
} from './common'

export type DuoxuanStepPlayData = {
  CF0: {
    number: {
      [key: string]: {
        enabled: boolean
        linked: boolean
      }
    }
  }
  [ControlMode.cost]: {
    [key in ControlType]: {
      [ControlUserGroup.main]: {
        number: {
          [key: string]: {
            enabled: boolean
            retain_rate: PlayControlRetainOption
            summary: PlayControlSummaryOption
          }
        }
      }
      [ControlUserGroup.sub]: undefined
    }
  }
  [ControlMode.odds]: {
    [key in ControlType]: {
      [ControlUserGroup.main]: {
        number: {
          [key: string]: {
            enabled: boolean
            reward_rate: PlayControlRewardOption
            summary: PlayControlSummaryOption
          }
        }
      }
      [ControlUserGroup.sub]: undefined
    }
  }
}
