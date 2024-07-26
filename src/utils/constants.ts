import { type SpanEditorInfo, type SpanInfo, type GameInfo, type NavLink, SpanStatus } from '@/types'

export const localStorageKeys = {
  userInfo: 'userInfo',
  authToken: 'authToken',
  userSettingsTheme: 'userSettingsTheme',
}

export const playIdMap = {
  QUANCHE: 'QUANCHE', // 全車
}

export const DEFAULT_BALLS_COUNT = 49

export const ballColorSets = {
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
export const MOCK_GAMES: GameInfo[] = [
  {
    id: 'LOTTOSIX',
    gametype_id: 'LOTTOSIX',
    name: '六合彩',
    span: MOCK_OPENED_SPAN_INFO,
  },
  {
    id: 'LOTTO649',
    gametype_id: 'LOTTO649',
    name: '大樂透',
    span: MOCK_UNOPENED_SPAN_INFO,
  },
  {
    id: 'LOTTO539',
    gametype_id: 'LOTTO539',
    name: '539',
    span: MOCK_UNOPENED_SPAN_INFO,
  },
  {
    id: 'SYUANRD',
    gametype_id: 'SYUANRD',
    name: '迦納彩',
    span: MOCK_UNOPENED_SPAN_INFO,
  },
  {
    id: 'LOTTO638',
    gametype_id: 'LOTTO638',
    name: '威力彩',
    span: MOCK_UNOPENED_SPAN_INFO,
  },
]

export const NAV_LINKS: NavLink[] = [
  {
    id: 'kickOff',
    url: '/game-1',
    iconUrl: '/src/assets/images/kickoff-icon.svg',
    text: 'kickOffResult',
  },
  {
    id: 'reports',
    url: '/game-1',
    iconUrl: '/src/assets/images/reports-icon.svg',
    text: 'reports',
  },
  {
    id: 'ledger',
    url: '/game-1',
    iconUrl: '/src/assets/images/ledger-icon.svg',
    text: 'ledger',
  },
  {
    id: 'rules',
    url: '/game-1',
    iconUrl: '/src/assets/images/rules-icon.svg',
    text: 'gameRules',
  },
  {
    id: 'announcements',
    url: '/game-1',
    iconUrl: '/src/assets/images/announcements-icon.svg',
    text: 'announcements',
  },
  {
    id: 'profile',
    url: '/game-1',
    iconUrl: '/src/assets/images/profile-icon.svg',
    text: 'personalInfo',
  }
]