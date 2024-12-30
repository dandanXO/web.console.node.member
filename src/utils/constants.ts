import type { GameTypeId, DetailPlayType, XingpengPlayId } from '@/types'
import { QiuseTypes } from '@/types'

export const localStorageKeys = {
  userInfo: 'userInfo',
  authToken: 'authToken',
  userSettingsTheme: 'userSettingsTheme',
}

export const playIdMap = {
  QUANCHE: 'QUANCHE', // 全車
}

export const DEFAULT_NUMBERS_COUNT = 49

export const ZHENGMA_BALLS_COUNT = 6

export const ZHUPENG_PILLAR_COUNT = 10

export const zodiacSets = {
  dragon: new Set([1, 13, 25, 37, 49]),
  rabbit: new Set([2, 14, 26, 38]),
  tiger: new Set([3, 15, 27, 39]),
  ox: new Set([4, 16, 28, 40]),
  rat: new Set([5, 17, 29, 41]),
  pig: new Set([6, 18, 30, 42]),
  dog: new Set([7, 19, 31, 43]),
  rooster: new Set([8, 20, 32, 44]),
  monkey: new Set([9, 21, 33, 45]),
  goat: new Set([10, 22, 34, 46]),
  horse: new Set([11, 23, 35, 47]),
  snake: new Set([12, 24, 36, 48]),
}

export const qiuseSets = {
  red: new Set([1, 2, 7, 8, 12, 13, 18, 19, 23, 24, 29, 30, 34, 35, 40, 45, 46]),
  blue: new Set([3, 4, 9, 10, 14, 15, 20, 25, 26, 31, 36, 37, 41, 42, 47, 48]),
  green: new Set([5, 6, 11, 16, 17, 21, 22, 27, 28, 32, 33, 38, 39, 43, 44, 49]),
}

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

export const betErrorMap: { [key: number]: string } = {
  90101: '號碼不存在',
  90102: '號碼已停用（封牌）',
  90103: '號碼已超出系統單號限額',
  90104: '號碼已超出會員單號限額',
  90105: '號碼下注金額超出系統限額範圍',
  90701: '球色: 下注球號不存在',
  90702: '球色: 玩法不存在',
  90703: '球色: 玩法已停用',
  90705: '球色: 玩法下注金額超出系統限額範圍',
}

export const qiuseBetTypeToSymbolMap: Record<QiuseTypes, string> = {
  [QiuseTypes.single]: '', // 颜色使用 R/G/B
  [QiuseTypes.big]: '_B',
  [QiuseTypes.small]: '_S',
  [QiuseTypes.odd]: '_O',
  [QiuseTypes.even]: '_E',
  [QiuseTypes.bigOdd]: '_B_O',
  [QiuseTypes.bigEven]: '_B_E',
  [QiuseTypes.smallOdd]: '_S_O',
  [QiuseTypes.smallEven]: '_S_E',
}

export const lianpengPlayIdMap: Record<string, XingpengPlayId> = {
  '2XING': 'XINGPENG_2_LIANPENG',
  '3XING': 'XINGPENG_3_LIANPENG',
  '4XING': 'XINGPENG_4_LIANPENG',
  '5XING': 'XINGPENG_5_LIANPENG',
}

export const zhupengPlayIdMap: Record<string, XingpengPlayId> = {
  '2XING': 'XINGPENG_2_ZHUPENG',
  '3XING': 'XINGPENG_3_ZHUPENG',
  '4XING': 'XINGPENG_4_ZHUPENG',
  '5XING': 'XINGPENG_5_ZHUPENG',
}
