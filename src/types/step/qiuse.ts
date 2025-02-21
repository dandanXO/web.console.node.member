import type { PlayControlCommonOption } from './common'
import type { ControlMode, ControlType, ControlUserGroup } from '../user'

export interface QiuseStepPlaySerialData<T> {
  [key: string]: {
    number: {
      [key: string]: T
    }
  }
}

export type QiuseIndex =
  | 'general_1'
  | 'general_2'
  | 'general_3'
  | 'general_4'
  | 'general_5'
  | 'general_6'
  | 'special_1'

export type QiuseStepPlayData = {
  CF0: {
    serial: {
      [key in QiuseIndex]: {
        set: {
          [symbol: string]: {
            linked: boolean // 是否連動控盤換算
          }
        }
      }
    }
  }
} & {
  [key in ControlMode]: {
    [key in ControlType]: {
      [key in ControlUserGroup]: {
        serial: {
          [key in QiuseIndex]: {
            set: {
              [symbol: string]: PlayControlCommonOption
            }
          }
        }
      }
    }
  }
}
