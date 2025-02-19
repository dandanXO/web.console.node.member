import type { ControlMode, ControlType, ControlUserGroup } from '../user'
import type {
  PlayControlRetainOption,
  PlayControlSummaryOption,
  PlayControlCommonOption,
} from './common'

// TODO: 待後端更新
export type TiandipengStepPlayData = {
  CF0: {
    number: {
      [key: string]: {
        linked: boolean // 是否連動控盤換算
      }
    }
  }
  [ControlMode.cost]: {
    [key in ControlType]: {
      [ControlUserGroup.main]: {
        number: {
          [key: string]: PlayControlCommonOption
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
          [key: string]: PlayControlCommonOption
        }
      }
      [ControlUserGroup.sub]: undefined
    }
  }
}
