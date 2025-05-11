import type { DetailPlayType, DuoxuanPlayType, TiandipengPlayType, XingpengPlayType } from '../play'
import type { QuancheTemaPlayData } from './quanche-tema'
import type { QiuseStepPlayData } from './qiuse'
import type { TiandipengStepPlayData } from './tiandipeng'
import type { XingpengStepPlayData } from './xingpeng'
import type { ZhengmaStepPlayData } from './zhengma'
import type { Tewei3StepPlayData } from './teiwei3'
import type { TaihaoStepPlayData } from './taihao'
import type { DuoxuanStepPlayData } from './duoxuan'

export * from './ui'
export * from './common'
// 單碼
export * from './zhengma'
export * from './qiuse'
export * from './taihao'
export * from './teiwei3'
export * from './quanche-tema'
// 連碼
export * from './xingpeng'
export * from './tiandipeng'
export * from './duoxuan'

/** 特製盤面資料 */
export type CustomStepPlayDataMap = {
  ZHENGMA?: ZhengmaStepPlayData
  QIUSE?: QiuseStepPlayData
  TEWEI3?: Tewei3StepPlayData
  TAIHAO?: TaihaoStepPlayData
}

/** 星碰盤面資料 */
export type XingpengStepPlayDataMap = {
  [key in XingpengPlayType]?: XingpengStepPlayData
}

/** 天碰盤面資料 */
export type TiandipengStepPlayDataMap = {
  [key in TiandipengPlayType]?: TiandipengStepPlayData
}

/** 多選盤面資料 */
export type DuoxuanStepPlayDataMap = {
  [key in DuoxuanPlayType]?: DuoxuanStepPlayData
}

/** 使用非通用盤面資料的玩法 */
export type NonCommonStepDataPlayType =
  | keyof CustomStepPlayDataMap
  | XingpengPlayType
  | TiandipengPlayType
  | DuoxuanPlayType

/** 使用通用盤面資料的玩法如：全車 */
export type CommonStepDataPlayType = Exclude<DetailPlayType, NonCommonStepDataPlayType>

export type CommonStepPlayDataMap = {
  [key in CommonStepDataPlayType]?: QuancheTemaPlayData
}

export interface StepData {
  option: {
    play: CustomStepPlayDataMap &
      XingpengStepPlayDataMap &
      TiandipengStepPlayDataMap &
      DuoxuanStepPlayDataMap &
      CommonStepPlayDataMap
  }
}

export interface Step {
  id: string
  game_id: string
  span_id: string
  play_id: string
  data: StepData
  created_at: string
}
