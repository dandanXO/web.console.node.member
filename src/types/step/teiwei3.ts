import type { ControlMode, ControlType, ControlUserGroup } from '../user'
import type {
  PlayControlRetainOption,
  PlayControlRewardOption,
  PlayControlSetOption,
} from './common'

export type Tewei3StepPlayData = {
  CF0: {
    set: {
      [key: string]: PlayControlSetOption
    }
  }
  [ControlMode.cost]: {
    [key in ControlType]: {
      [ControlUserGroup.main]: {
        set: {
          [key: string]: {
            retain_rate: PlayControlRetainOption
          }
        }
      }
      [ControlUserGroup.sub]: undefined
    }
  }
  [ControlMode.odds]: {
    [key in ControlType]: {
      [ControlUserGroup.main]: {
        set: {
          [key: string]: {
            retain_rate: PlayControlRewardOption
          }
        }
      }
      [ControlUserGroup.sub]: undefined
    }
  }
}
