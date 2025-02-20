import type { ControlMode, ControlType, ControlUserGroup } from '../user'
import type { PlayControlSetOption, PlayControlCommonOption } from './common'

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
          [key: string]: PlayControlCommonOption
        }
      }
      [ControlUserGroup.sub]: undefined
    }
  }
  [ControlMode.odds]: {
    [key in ControlType]: {
      [ControlUserGroup.main]: {
        set: {
          [key: string]: PlayControlCommonOption
        }
      }
      [ControlUserGroup.sub]: undefined
    }
  }
}
