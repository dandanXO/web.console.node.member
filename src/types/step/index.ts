import type { DetailPlayType, TiandipengPlayType, XingpengPlayType } from '../play'
import type { CommonStepPlayData } from './common'
import type { QiuseStepPlayData } from './qiuse'
import type { TiandipengStepPlayData } from './tiandipeng'
import type { XingpengStepPlayData } from './xingpeng'
import type { ZhengmaStepPlayData } from './zhengma'

export * from './ui'
export * from './common'
export * from './zhengma'
export * from './xingpeng'
export * from './tiandipeng'
export * from './qiuse'

export type XingpengStepPlayDataMap = {
  [key in XingpengPlayType]?: XingpengStepPlayData
}

export type TiandipengStepPlayDataMap = {
  [key in TiandipengPlayType]?: TiandipengStepPlayData
}

export type CommonStepPlayDataMap = {
  [key in Exclude<DetailPlayType, 'ZHENGMA' | 'QIUSE' | XingpengPlayType>]?: CommonStepPlayData
}

export interface StepData {
  option: {
    play: {
      ZHENGMA?: ZhengmaStepPlayData
      QIUSE?: QiuseStepPlayData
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
