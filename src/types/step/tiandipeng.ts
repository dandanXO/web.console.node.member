import type { ControlMode, ControlType, ControlUserGroup } from '../user'
import type {
  PlayControlRetainOption,
  PlayControlRewardOption,
  PlayControlSummaryOption,
} from './common'

// TODO: 待後端更新
export type TiandipengStepPlayData = {
  CF0: {
    number: {
      [key: string]: {
        enabled: boolean
        line: boolean
      }
    }
  }
  [ControlMode.cost]: {
    [key in ControlType]: {
      [ControlUserGroup.main]: {
        number: {
          [key: string]: {
            retain_rate: PlayControlRetainOption
            summary: PlayControlSummaryOption
          }
        }
        set: Array<{
          [key: string]: {
            symbol: number
            play: {
              [key in 'DANPENG' | 'LIANPENG' | 'ZHUPENG']: {
                retain_rate: PlayControlRetainOption
                summary: PlayControlSummaryOption
              }
            }
          }
        }>
      }
      [ControlUserGroup.sub]: undefined
    }
  }
  [ControlMode.odds]: {
    [key in ControlType]: {
      [ControlUserGroup.main]: {
        number: {
          [key: string]: {
            reward_rate: PlayControlRewardOption
            summary: PlayControlSummaryOption
          }
        }
      }
      [ControlUserGroup.sub]: undefined
    }
  }
}
