import type { PlayControlCommonOption } from './common'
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
    serial: ZhengmaStepPlaySerialData<{ linked: boolean }>
  }
} & {
  [key in ControlMode]: {
    [key in ControlType]: {
      [key in ControlUserGroup]: {
        serial: ZhengmaStepPlaySerialData<PlayControlCommonOption>
      }
    }
  }
}
