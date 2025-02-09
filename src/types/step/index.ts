import type { DetailPlayType, TianpengPlayType, XingpengPlayType } from '../play'
import type { CommonStepPlayData } from './common'
import type { QiuseStepPlayData } from './qiuse'
import type { TianpengStepPlayData } from './tianpeng'
import type { XingpengStepPlayData } from './xingpeng'
import type { ZhengmaStepPlayData } from './zhengma'

export * from './ui'
export * from './common'
export * from './zhengma'
export * from './xingpeng'
export * from './tianpeng'
export * from './qiuse'

export type XingpengStepPlayDataMap = {
  [key in XingpengPlayType]?: XingpengStepPlayData
}

export type TianpengStepPlayDataMap = {
  [key in TianpengPlayType]?: TianpengStepPlayData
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
      TianpengStepPlayDataMap &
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
