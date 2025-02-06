import type {
  PlayControlCommonOption,
  PlayControlRetainOption,
  PlayControlRewardOption,
} from './common'

// 此 interface 為前端渲染用介面
export interface PlayControlRenderOption extends PlayControlCommonOption {
  number: string // 球號
  retain_rate?: PlayControlRetainOption
  reward_rate?: PlayControlRewardOption
}
