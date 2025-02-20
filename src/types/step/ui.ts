import type { PlayControlCommonOption } from './common'

// 此 interface 為前端渲染用介面
export interface PlayControlRenderOption extends PlayControlCommonOption {
  number: string // 球號
}
