import type { DetailPlayType } from '../play'
import type { CommonStepPlayData } from './common'
import type { QiuseStepPlayData } from './qiuse'
import type { ZhengmaStepPlayData } from './zhengma'

export * from './base'
export * from './common'
export * from './zhengma'
export * from './qiuse'

export interface StepData {
  option: {
    play: {
      ZHENGMA?: ZhengmaStepPlayData
      QIUSE?: QiuseStepPlayData
    } & {
      [key in Exclude<DetailPlayType, 'ZHENGMA' | 'QIUSE'>]?: CommonStepPlayData
    }
  }
}

export interface Step {
  id: string
  game_id: string
  span_id: string
  play_id: string
  data: StepData
}
