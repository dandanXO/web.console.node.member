import type { ControlMode, ControlType, ControlUserGroup } from '../user'
import type { PlayControlCommonOption } from './common'

type ShuangmianOption = {
  SHUANGMIAN: {
    set: Record<string, PlayControlCommonOption>
  }
}

export interface ZhengmaStepPlaySerialData<T> {
  [indexKey: string]: {
    number: Record<string, T>
    play?: ShuangmianOption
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
