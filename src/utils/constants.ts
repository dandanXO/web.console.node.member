import { QiuseTypes } from '@/types'

import type {
  GameTypeId,
  XingpengPlayType,
  TiandipengPlayType,
  DuoxuanBuzhongPlayType,
  XingpengPlayId,
  MobileShuangmianBetItem,
  MainPlayType,
  DuoxuanPlayType,
  XingpengSubPlayType,
  TiandipengSubPlayType,
} from '@/types'

export const localStorageKeys = {
  userInfo: 'userInfo',
  authToken: 'authToken',
  userSettingsTheme: 'userSettingsTheme',
}

export const playIdMap = {
  QUANCHE: 'QUANCHE', // 全車
}

export const DEFAULT_NUMBERS_COUNT = 49

export const MIN_ZHU_PILLAR_COUNT = 9

export const MAX_ZHU_PILLAR_COUNT = 49

export const MOBILE_MIN_ZHU_PILLAR_COUNT = 8

export const MOBILE_MAX_ZHU_PILLAR_COUNT = 49

export const MIN_TIAN_ZHU_PILLAR_COUNT = 8 // 不包含特碼柱

export const MAX_TIAN_ZHU_PILLAR_COUNT = 48

export const MOBILE_MIN_TIAN_ZHU_PILLAR_COUNT = 8 // 不包含特碼柱

export const MOBILE_MAX_TIAN_ZHU_PILLAR_COUNT = 48

export const DUOXUANBUZHONG_DUOZU_PILLAR_COUNT = 8

export const MIN_SHOWING_SLIPS_COUNT = 3

export const fallbackXiaosSets = {
  LONG: new Set([1, 13, 25, 37, 49]),
  TU: new Set([2, 14, 26, 38]),
  HU: new Set([3, 15, 27, 39]),
  NIU: new Set([4, 16, 28, 40]),
  SHU: new Set([5, 17, 29, 41]),
  ZHU: new Set([6, 18, 30, 42]),
  GOU: new Set([7, 19, 31, 43]),
  JI: new Set([8, 20, 32, 44]),
  HOU: new Set([9, 21, 33, 45]),
  YANG: new Set([10, 22, 34, 46]),
  MA: new Set([11, 23, 35, 47]),
  SHE: new Set([12, 24, 36, 48]),
}

export const xiaosNumbersOrder = [
  new Set([1, 13, 25, 37, 49]),
  new Set([2, 14, 26, 38]),
  new Set([3, 15, 27, 39]),
  new Set([4, 16, 28, 40]),
  new Set([5, 17, 29, 41]),
  new Set([6, 18, 30, 42]),
  new Set([7, 19, 31, 43]),
  new Set([8, 20, 32, 44]),
  new Set([9, 21, 33, 45]),
  new Set([10, 22, 34, 46]),
  new Set([11, 23, 35, 47]),
  new Set([12, 24, 36, 48]),
]

export const qiuseSets49 = {
  red: new Set([1, 2, 7, 8, 12, 13, 18, 19, 23, 24, 29, 30, 34, 35, 40, 45, 46]),
  blue: new Set([3, 4, 9, 10, 14, 15, 20, 25, 26, 31, 36, 37, 41, 42, 47, 48]),
  green: new Set([5, 6, 11, 16, 17, 21, 22, 27, 28, 32, 33, 38, 39, 43, 44, 49]),
}

export const qiuseSets39 = {
  red: new Set([1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34, 37]),
  blue: new Set([2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35, 38]),
  green: new Set([3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39]),
}

export const gameTypeIdTitleMap: { [key in GameTypeId]: string } = {
  LOTTOSIX: '六合彩',
  LOTTO649: '大樂透',
  LOTTO539: '539',
  LOTTOCA5: '天天樂',
  LOTTO638: '威力彩',
  SYUANRD: '迦納彩',
}

export const qiuseBetTypeToSymbolMap: Record<QiuseTypes, string> = {
  [QiuseTypes.single]: '', // 颜色使用 R/G/B
  [QiuseTypes.big]: '_L',
  [QiuseTypes.small]: '_S',
  [QiuseTypes.odd]: '_O',
  [QiuseTypes.even]: '_E',
  [QiuseTypes.bigOdd]: '_L_O',
  [QiuseTypes.bigEven]: '_L_E',
  [QiuseTypes.smallOdd]: '_S_O',
  [QiuseTypes.smallEven]: '_S_E',
}

// 這是星碰下注命名沒確認的 tech debt
export const lianpengPlayIdMap: Record<string, XingpengPlayId> = {
  XINGPENG2: 'XINGPENG2_LIANPENG',
  XINGPENG3: 'XINGPENG3_LIANPENG',
  XINGPENG4: 'XINGPENG4_LIANPENG',
  XINGPENG5: 'XINGPENG5_LIANPENG',
}

// 這是星碰下注命名沒確認的 tech debt
export const zhupengPlayIdMap: Record<string, XingpengPlayId> = {
  XINGPENG2: 'XINGPENG2_ZHUPENG',
  XINGPENG3: 'XINGPENG3_ZHUPENG',
  XINGPENG4: 'XINGPENG4_ZHUPENG',
  XINGPENG5: 'XINGPENG5_ZHUPENG',
}

export const xingpengPlays: XingpengPlayType[] = [
  'XINGPENG2',
  'XINGPENG3',
  'XINGPENG4',
  'XINGPENG5',
]

export const tiandipengPlays: TiandipengPlayType[] = ['TIANDIPENG2', 'TIANDIPENG3', 'TIANDIPENG4']

export const duoxuanPlayNav: MainPlayType[] = [
  'DUOXUANBUZHONG_FUXUAN',
  'DUOXUANBUZHONG_DUOZU',
  'DUOXUANZHONG_FUXUAN',
  'DUOXUANZHONG_DUOZU',
]

export const duoxuanBuzhongPlays: DuoxuanBuzhongPlayType[] = [
  'DUOXUANBUZHONG05',
  'DUOXUANBUZHONG06',
  'DUOXUANBUZHONG07',
  'DUOXUANBUZHONG08',
  'DUOXUANBUZHONG09',
  'DUOXUANBUZHONG10',
  // 'DUOXUANBUZHONG11',
  // 'DUOXUANBUZHONG12',
]

export const xingpengSubPlays: XingpengSubPlayType[] = [
  'LIANPENG',
  'ZHUPENG',
  'SHUANGXINGLIANZHUPENG',
  // 'SHUANGLIANPENG',
  // NOTE: Hide below 2 plays for demo purpose
  // 'THREE_ZHONG_TWO',
  // 'TWO_ZHONG_TE',
]

export const tiandipengSubPlays: TiandipengSubPlayType[] = ['TIANLIANPENG', 'TIANZHUPENG']

export const quancheShuangmianPickerItems49: MobileShuangmianBetItem[] = [
  {
    label: 'quancheBiggerThan',
    symbol: 'NS_L',
    color: 'red',
  },
  {
    label: 'quancheSmallerThan',
    symbol: 'NS_S',
    color: 'blue',
  },
  {
    label: 'oddNumber',
    symbol: 'NS_O',
    color: 'red',
  },
  {
    label: 'evenNumber',
    symbol: 'NS_E',
    color: 'blue',
  },
]

export const quancheShuangmianPickerItems39: MobileShuangmianBetItem[] = [
  {
    label: 'quancheBiggerThan39',
    symbol: 'NS_L',
    color: 'red',
  },
  {
    label: 'quancheSmallerThan39',
    symbol: 'NS_S',
    color: 'blue',
  },
  {
    label: 'oddNumber',
    symbol: 'NS_O',
    color: 'red',
  },
  {
    label: 'evenNumber',
    symbol: 'NS_E',
    color: 'blue',
  },
]

export const temaZhengmaShuangmianPickerItems49: MobileShuangmianBetItem[] = [
  {
    label: 'temaBiggerThan',
    symbol: 'L',
    color: 'red',
  },
  {
    label: 'temaSmallerThan',
    symbol: 'S',
    color: 'blue',
  },
  {
    label: 'sumBig',
    symbol: 'DS_L',
    color: 'red',
  },
  {
    label: 'sumSmall',
    symbol: 'DS_S',
    color: 'blue',
  },
  {
    label: 'sumOdd',
    symbol: 'DS_O',
    color: 'red',
  },
  {
    label: 'sumEven',
    symbol: 'DS_E',
    color: 'blue',
  },
  {
    label: 'oddNumber',
    symbol: 'O',
    color: 'red',
  },
  {
    label: 'evenNumber',
    symbol: 'E',
    color: 'blue',
  },
  {
    label: 'tailBig',
    symbol: 'DT_L',
    color: 'red',
  },
  {
    label: 'tailSmall',
    symbol: 'DT_S',
    color: 'blue',
  },
]

export const temaZhengmaShuangmianPickerItems39: MobileShuangmianBetItem[] = [
  {
    label: 'temaBiggerThan39',
    symbol: 'L',
    color: 'red',
  },
  {
    label: 'temaSmallerThan39',
    symbol: 'S',
    color: 'blue',
  },
  {
    label: 'sumBig',
    symbol: 'DS_L',
    color: 'red',
  },
  {
    label: 'sumSmall',
    symbol: 'DS_S',
    color: 'blue',
  },
  {
    label: 'sumOdd',
    symbol: 'DS_O',
    color: 'red',
  },
  {
    label: 'sumEven',
    symbol: 'DS_E',
    color: 'blue',
  },
  {
    label: 'oddNumber',
    symbol: 'O',
    color: 'red',
  },
  {
    label: 'evenNumber',
    symbol: 'E',
    color: 'blue',
  },
  {
    label: 'tailBig',
    symbol: 'DT_L',
    color: 'red',
  },
  {
    label: 'tailSmall',
    symbol: 'DT_S',
    color: 'blue',
  },
]

export const MAX_RECONNECT_ATTEMPTS = 2
export const RECONNECT_INTERVAL = 2 * 1000
export const PING_INTERVAL = 15 * 1000
export const PONG_TIMEOUT = 3 * 1000

/** 多選玩法最少的球數才能計算碰數 */
export const DUOXUAN_MIN_NUMS: Record<DuoxuanPlayType, number> = {
  ['DUOXUANZHONG05']: 5,
  ['DUOXUANZHONG06']: 6,
  ['DUOXUANZHONG07']: 7,
  ['DUOXUANZHONG08']: 8,
  ['DUOXUANZHONG09']: 9,
  ['DUOXUANZHONG10']: 10,
  ['DUOXUANZHONG11']: 11,
  ['DUOXUANZHONG12']: 12,
  ['DUOXUANBUZHONG05']: 5,
  ['DUOXUANBUZHONG06']: 6,
  ['DUOXUANBUZHONG07']: 7,
  ['DUOXUANBUZHONG08']: 8,
  ['DUOXUANBUZHONG09']: 9,
  ['DUOXUANBUZHONG10']: 10,
  ['DUOXUANBUZHONG11']: 11,
  ['DUOXUANBUZHONG12']: 12,
}

/**
 * 多選玩法最多球數
 *
 * 競品顯示：
 * 五不中最多8球
 * 六不中最多8球
 * 七不中最多9球
 * 八不中最多10球
 * 九不中最多11球
 * 十不中最多12球
 * 十一不中、十二不中未出現在競品畫面上
 */
export const DUOXUAN_MAX_NUMS: Record<DuoxuanPlayType, number> = {
  ['DUOXUANZHONG05']: 8,
  ['DUOXUANZHONG06']: 8,
  ['DUOXUANZHONG07']: 9,
  ['DUOXUANZHONG08']: 10,
  ['DUOXUANZHONG09']: 11,
  ['DUOXUANZHONG10']: 12,
  ['DUOXUANZHONG11']: 13, // 不確定
  ['DUOXUANZHONG12']: 14, // 不確定
  ['DUOXUANBUZHONG05']: 8,
  ['DUOXUANBUZHONG06']: 8,
  ['DUOXUANBUZHONG07']: 9,
  ['DUOXUANBUZHONG08']: 10,
  ['DUOXUANBUZHONG09']: 11,
  ['DUOXUANBUZHONG10']: 12,
  ['DUOXUANBUZHONG11']: 13, // 不確定
  ['DUOXUANBUZHONG12']: 14, // 不確定
}

export const DUOXUAN_DUOZU_NUMS: Record<DuoxuanPlayType, number> = {
  ['DUOXUANZHONG05']: 5,
  ['DUOXUANZHONG06']: 6,
  ['DUOXUANZHONG07']: 7,
  ['DUOXUANZHONG08']: 8,
  ['DUOXUANZHONG09']: 9,
  ['DUOXUANZHONG10']: 10,
  ['DUOXUANZHONG11']: 11,
  ['DUOXUANZHONG12']: 12,
  ['DUOXUANBUZHONG05']: 5,
  ['DUOXUANBUZHONG06']: 6,
  ['DUOXUANBUZHONG07']: 7,
  ['DUOXUANBUZHONG08']: 8,
  ['DUOXUANBUZHONG09']: 9,
  ['DUOXUANBUZHONG10']: 10,
  ['DUOXUANBUZHONG11']: 11,
  ['DUOXUANBUZHONG12']: 12,
}

export const gameResultCountFallbackMap: Record<
  GameTypeId,
  {
    general: number
    special: number
    taihao: number
  }
> = {
  LOTTOSIX: {
    general: 6,
    special: 1,
    taihao: 5,
  },
  LOTTO649: {
    general: 6,
    special: 1,
    taihao: 5,
  },
  LOTTO539: {
    general: 5,
    special: 0,
    taihao: 4,
  },
  LOTTOCA5: {
    general: 5,
    special: 0,
    taihao: 4,
  },
  LOTTO638: {
    general: 6,
    special: 1,
    taihao: 5,
  },
  SYUANRD: {
    general: 6,
    special: 1,
    taihao: 5,
  },
}

export const DEFAULT_GAME_RESULT = {
  general: [],
  special: [],
  QUANCHE_NS_OE: '',
  QUANCHE_NS_LS: '',
  ZHENGMA_OE: [],
  ZHENGMA_LS: [],
  ZHENGMA_DS_OE: [],
  ZHENGMA_DS_LS: [],
  TEMA_OE: [],
  TEMA_LS: [],
  TEMA_DS_OE: [],
  TEMA_DS_LS: [],
  TAIHAO: [],
  TEWEI3: '',
  QIUSE_GENERAL: [],
  QIUSE_SPECIAL: [],
  QIUSE_RGB: [],
  SHENGXIAO_GENERAL: [],
  SHENGXIAO_SPECIAL: [],
  TOTAL: '',
  NS: undefined,
}

export const TOLERANCE_CHANGE = 0.01

/** 特尾三倍數表 number:線數 multiple: 倍數 */
export const tailMultiples = [
  { number: 2, multiple: 220 },
  { number: 3, multiple: 220 },
  { number: 4, multiple: 220 },
  { number: 5, multiple: 220 },
  { number: 6, multiple: 220 },
  { number: 7, multiple: 250 },
  { number: 8, multiple: 250 },
  { number: 9, multiple: 250 },
  { number: 10, multiple: 250 },
  { number: 11, multiple: 250 },
  { number: 12, multiple: 220 },
  { number: 13, multiple: 220 },
  { number: 14, multiple: 220 },
  { number: 15, multiple: 220 },
  { number: 16, multiple: 220 },
  { number: 17, multiple: 220 },
  { number: 18, multiple: 220 },
]

export const LOBBY_NAV_VISIBILITY: Record<string, boolean> = {
  'lobby-game-results': true,
  reports: false,
  'lobby-orders': true,
  'lobby-rules': false,
  announcements: false,
  'lobby-personal-info': false,
}

export const GAME_NAV_VISIBILITY: Record<string, boolean> = {
  lobby: true,
  announcements: false,
  'contact-us': false,
  'game-rules': false,
  'personal-info': false,
  'change-password': false,
  'game-results': true,
  'game-orders': true,
  reports: false,
  game: true, // 返回遊戲為 conditionalItem, 由 route.name 控制, 這裏設定為 true
}

export const numOfGeneralBallsMap: Partial<Record<GameTypeId, number>> = {
  LOTTOSIX: 6,
  LOTTO539: 5,
  LOTTOCA5: 5,
  LOTTO649: 6,
}

export const numOfSpecialBallsMap: Partial<Record<GameTypeId, number>> = {
  LOTTOSIX: 1,
  LOTTO649: 1,
}
