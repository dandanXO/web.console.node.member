import type { DetailPlayType, TiandipengPlayType, XingpengPlayType } from '../play'
import type { CommonStepPlayData } from './common'
import type { QiuseStepPlayData } from './qiuse'
import type { TiandipengStepPlayData } from './tiandipeng'
import type { XingpengStepPlayData } from './xingpeng'
import type { ZhengmaStepPlayData } from './zhengma'
import type { Tewei3StepPlayData } from './teiwei3'
import type { TaihaoStepPlayData } from './taihao'

export * from './ui'
export * from './common'
export * from './zhengma'
export * from './xingpeng'
export * from './tiandipeng'
export * from './qiuse'
export * from './teiwei3'

export type XingpengStepPlayDataMap = {
  [key in XingpengPlayType]?: XingpengStepPlayData
}

export type TiandipengStepPlayDataMap = {
  [key in TiandipengPlayType]?: TiandipengStepPlayData
}

export type CommonStepPlayDataMap = {
  [key in Exclude<
    DetailPlayType,
    'ZHENGMA' | 'QIUSE' | XingpengPlayType | 'TEWEI3'
  >]?: CommonStepPlayData
}

export interface StepData {
  option: {
    play: {
      ZHENGMA?: ZhengmaStepPlayData
      QIUSE?: QiuseStepPlayData
      TEWEI3?: Tewei3StepPlayData
      TAIHAO?: TaihaoStepPlayData
    } & XingpengStepPlayDataMap &
      TiandipengStepPlayDataMap &
      CommonStepPlayDataMap
  }
}

export interface Step {
  id: string
  game_id: string
  span_id: string
  play_id: string
  data: StepData
}
