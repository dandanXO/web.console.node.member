import type {
  PlayControlRetainOption,
  PlayControlRewardOption,
  PlayControlSummaryOption,
} from './common'
import type { ControlMode, ControlType, ControlUserGroup } from '../user'

export interface ZhengmaStepPlaySerialData<T> {
  [key: string]: {
    number: {
      [key: string]: T
    }
  }
}

export type ZhengmaStepPlayData = {
  CF0: {
    serial: ZhengmaStepPlaySerialData<{ enabled: boolean }>
  }
} & {
  [key in ControlMode]: {
    [key in ControlType]: {
      amount: string
    } & {
      [key in ControlUserGroup]: {
        serial: ZhengmaStepPlaySerialData<{
          reward_rate: PlayControlRewardOption // TODO: 後端尚未回傳
          retain_rate: PlayControlRetainOption
          summary: PlayControlSummaryOption
        }>
      }
    }
  }
}
