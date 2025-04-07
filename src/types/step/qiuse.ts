import type { ControlMode, ControlType, ControlUserGroup } from '../user'
import type { PlayControlCommonOption } from './common'

export type QiuseIndex =
  | 'general_1'
  | 'general_2'
  | 'general_3'
  | 'general_4'
  | 'general_5'
  | 'general_6'
  | 'special_1'

export type QiuseStepPlaySerialData<T> = {
  [key in QiuseIndex]: {
    set: {
      [symbol: string]: T
    }
  }
}

export type QiuseStepPlayData = {
  CF0: {
    serial: QiuseStepPlaySerialData<{
      linked: boolean // 是否連動控盤換算
    }>
  }
} & {
  [key in ControlMode]: {
    [key in ControlType]: {
      [key in ControlUserGroup]: {
        serial: QiuseStepPlaySerialData<PlayControlCommonOption>
      }
    }
  }
}
