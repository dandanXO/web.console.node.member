export interface SpanEditorInfo {
  id: string
  username: string
  name: string
}

export enum SpanStatus {
  canceled = 0, // 已取消
  created = 1, // 已建盤
  opened = 2, // 已開盤
  closed = 3, // 已關盤
  closedWithResult = 4, // 已關盤 + 已開獎
  closedAndRedeeming = 5, // 已關盤 + 兌獎中
  closedAndRedeemed = 6, // 已關盤 + 已兌獎
  closedAndBackuping = 7, // 已關盤 + 歸檔中
  closedAndBackuped = 8, // 已關盤 + 已歸檔
}

export interface SpanInfo {
  id: string // 期別代碼
  site_id?: string // 站台代碼
  game_id: string // 遊戲代碼
  code: string // 期別編號
  data?: any // 期別設定 // TODO: Need to confirm data structure with Sean
  result?: any // 開獎結果 // TODO: Need to confirm data structure with Sean
  status_1: SpanStatus // 成本盤期別狀態
  status_2: SpanStatus // 賠率盤期別狀態
  opened_at_1: string
  opened_at_2: string
  opened_by_1?: SpanEditorInfo
  opened_by_2?: SpanEditorInfo
  closed_at_1: string
  closed_at_2: string
  closed_by_1?: SpanEditorInfo
  closed_by_2?: SpanEditorInfo
  claimed_at_1?: string
  claimed_at_2?: string
  claimed_by_1?: SpanEditorInfo
  claimed_by_2?: SpanEditorInfo
  redeem_started_at_1?: string
  redeem_started_at_2?: string
  redeem_started_by_1?: SpanEditorInfo
  redeem_stopped_at_1?: string
  redeem_stopped_by_1: SpanEditorInfo
  redeem_started_by_2?: SpanEditorInfo
  redeem_stopped_at_2?: string
  redeem_stopped_by_2: SpanEditorInfo
  backup_started_at?: string // timestamp
  backup_started_by?: SpanEditorInfo
  backup_stopped_at?: string // timestamp
  backup_stopped_by?: SpanEditorInfo
  created_at?: string // timestamp
  created_by?: SpanEditorInfo
  started_at?: string // timestamp
  started_by?: SpanEditorInfo
  stopped_at?: string // timestamp
  stopped_by?: SpanEditorInfo
  shifted_at?: string // timestamp
  shifted_by?: SpanEditorInfo
}
