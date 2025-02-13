import type { PlayControlCommonOption, PlayControlSetOption } from './common'

// 此 interface 為前端渲染用介面
export interface PlayControlRenderOption extends PlayControlCommonOption {
  number: string // 球號
}

export interface PlayControlSetRenderOption extends PlayControlSetOption {
  number: string // 球號
}
