import { type SpanEditorInfo, type SpanInfo, type GamePreviewInfo, SpanStatus } from '@/types'

export const localStorageKeys = {
  userInfo: 'userInfo',
  authToken: 'authToken',
  userSettingsTheme: 'userSettingsTheme',
}

export const gameTypeIdMap = {
  LOTTOSIX: '1', // 六合彩
  LOTTO649: '2', // 大樂透
  LOTTO539: '3', // 539
  SYUANRD: '4', // 迦納彩 // FIXME: Match production ids and names
  LOTTO638: '5', // 威力彩
}

export const DEFAULT_BALLS_COUNT = 49

export const quickSelectSets = {
  red: new Set([1, 2, 7, 8, 12, 13, 18, 19, 23, 24, 29, 30, 34, 35, 40, 45, 46]),
  blue: new Set([3, 4, 9, 10, 14, 15, 20, 25, 26, 31, 36, 37, 41, 42, 47, 48]),
  green: new Set([5, 6, 11, 16, 17, 21, 22, 27, 28, 32, 33, 38, 39, 43, 44, 49]),
}

// FIXME: mock data, remove later
const MOCK_SPAN_EDITOR: SpanEditorInfo = {
  id: '1',
  name: 'dave',
  username: 'Dave',
}

// FIXME: mock data, remove later
const MOCK_OPENED_SPAN_INFO: SpanInfo = {
  id: '001',
  code: '001',
  status: SpanStatus.opened,
  opened_at: '1711376433000',
  opened_by: MOCK_SPAN_EDITOR,
  closed_at: '1711462833000',
  closed_by: MOCK_SPAN_EDITOR,
  created_at: '1711203633000',
  created_by: MOCK_SPAN_EDITOR,
}

// FIXME: mock data, remove later
const MOCK_UNOPENED_SPAN_INFO: SpanInfo = {
  id: '001',
  code: '001',
  status: SpanStatus.created,
  opened_at: '1721635633000',
  opened_by: MOCK_SPAN_EDITOR,
  closed_at: '1714314033000',
  closed_by: MOCK_SPAN_EDITOR,
  created_at: '1711203633000',
  created_by: MOCK_SPAN_EDITOR,
}

// FIXME: mock data, remove later
export const MOCK_GAMES: GamePreviewInfo[] = [
  {
    id: '1',
    gametype_id: gameTypeIdMap.LOTTOSIX,
    name: '六合彩',
    span: MOCK_OPENED_SPAN_INFO,
  },
  {
    id: '2',
    gametype_id: gameTypeIdMap.LOTTO649,
    name: '大樂透',
    span: MOCK_UNOPENED_SPAN_INFO,
  },
  {
    id: '3',
    gametype_id: gameTypeIdMap.LOTTO539,
    name: '539',
    span: MOCK_UNOPENED_SPAN_INFO,
  },
  {
    id: '4',
    gametype_id: gameTypeIdMap.SYUANRD,
    name: '迦納彩',
    span: MOCK_UNOPENED_SPAN_INFO,
  },
  {
    id: '5',
    gametype_id: gameTypeIdMap.LOTTO638,
    name: '威力彩',
    span: MOCK_UNOPENED_SPAN_INFO,
  },
]
