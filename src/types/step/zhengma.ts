import type { ControlMode, ControlType, ControlUserGroup } from '../user'
import type { PlayControlCommonOption } from './common'

export interface ZhengmaStepPlaySerialData<T> {
  [key: string]: {
    number: Record<string, T>
  }
}

type ShuangmianOption = {
  SHUANGMIAN: {
    serial: Record<
      string,
      {
        set: Record<string, PlayControlCommonOption>
      }
    >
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
        play?: ShuangmianOption
      }
    }
  }
}
