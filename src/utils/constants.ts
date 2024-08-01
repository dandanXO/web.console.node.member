import type { NavLink, GameTypeId, DetailPlayType, MainPlayType } from '@/types'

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
  },
]

export const gameTypeIdTitleMap: { [key in GameTypeId]: string } = {
  LOTTOSIX: '六合彩',
  LOTTO649: '大樂透',
  LOTTO539: '539',
  LOTTOCA5: '天天樂',
  LOTTO638: '威力彩',
  SYUANRD: '迦納彩',
}

export const playTypeTitleMap: { [key in DetailPlayType]?: string } = {
  QUANCHE: '全車',
  TEMA: '特碼',
  TAIHAO: '台號',
  TEWEI3: '特尾三',
  '2XING': '二星',
  '3XING': '三星',
  '4XING': '四星',
  '5XING': '五星',
  TIANPENG2: '天碰二',
  TIANPENG3: '天碰三',
  TIANPENG4: '天碰四',
  '5BUZHONG': '五不中',
  '6BUZHONG': '六不中',
  '7BUZHONG': '七不中',
  '8BUZHONG': '八不中',
  '9BUZHONG': '九不中',
  '10BUZHONG': '十不中',
  '11BUZHONG': '十一不中',
  '12BUZHONG': '十二不中',
}

export const PLAY_NAV_LIST: { id: MainPlayType; title: string }[] = [
  {
    id: 'QUANCHE',
    title: '全車',
  },
  {
    id: 'TEMA',
    title: '特碼',
  },
  {
    id: 'XINGPENG',
    title: '二三四五星',
  },
  // TODO: 球色
  {
    id: 'TAIHAO',
    title: '台號',
  },
  {
    id: 'TIANPENG',
    title: '天地碰',
  },
  {
    id: 'TEWEI3',
    title: '特尾三',
  },
  {
    id: 'BUZHONG',
    title: '多選不中',
  },
  // TODO: 多選中一
]
