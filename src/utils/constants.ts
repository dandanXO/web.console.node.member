import { BigNumber } from 'bignumber.js'

import { i18n } from '@/utils/i18n'
import { QiuseTypes } from '@/types'
import type {
  GameTypeId,
  XingpengPlayType,
  TiandipengPlayType,
  BuzhongSubPlayType,
  XingpengPlayId,
  MobileShuangmianBetItem,
} from '@/types'

const { t } = i18n.global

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

export const TIANZHUPENG_PILLAR_COUNT = 9

export const BUZHONG_DUOZU_PILLAR_COUNT = 8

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

export const betErrorMap: { [key: number]: string } = {
  90101: '號碼不存在',
  90102: '號碼已停用（封牌）',
  90103: '號碼已超出系統單號限額',
  90104: '號碼已超出會員單號限額',
  90105: '號碼下注金額超出系統限額範圍',
  90605: '球色: 玩法下注金額超出系統限額範圍',
  90701: '球色: 下注球號不存在',
  90702: '球色: 玩法不存在',
  90703: '球色: 玩法已停用',
  90705: '球色: 玩法下注金額超出系統限額範圍',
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

export const lianpengPlayIdMap: Record<string, XingpengPlayId> = {
  XINGPENG2: 'XINGPENG2_LIANPENG',
  XINGPENG3: 'XINGPENG3_LIANPENG',
  XINGPENG4: 'XINGPENG4_LIANPENG',
  XINGPENG5: 'XINGPENG5_LIANPENG',
}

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

export const buzhongSubPlays: BuzhongSubPlayType[] = [
  '5BUZHONG',
  '6BUZHONG',
  '7BUZHONG',
  '8BUZHONG',
  '9BUZHONG',
  '10BUZHONG',
  // '11BUZHONG',
  // '12BUZHONG',
]

export const quancheShuangmianPickerItems: MobileShuangmianBetItem[] = [
  {
    label: 'quancheBiggerThan',
    symbol: 'NS_L',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'red',
  },
  {
    label: 'quancheSmallerThan',
    symbol: 'NS_S',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'blue',
  },
  {
    label: 'oddNumber',
    symbol: 'NS_O',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'red',
  },
  {
    label: 'evenNumber',
    symbol: 'NS_E',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'blue',
  },
]

export const temaZhengmaShuangmianPickerItems: MobileShuangmianBetItem[] = [
  {
    label: 'temaBiggerThan',
    symbol: 'L',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'red',
  },
  {
    label: 'temaSmallerThan',
    symbol: 'S',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'blue',
  },
  {
    label: 'sumBig',
    symbol: 'DS_L',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'red',
  },
  {
    label: 'sumSmall',
    symbol: 'DS_S',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'blue',
  },
  {
    label: 'sumOdd',
    symbol: 'DS_O',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'red',
  },
  {
    label: 'sumEven',
    symbol: 'DS_E',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'blue',
  },
  {
    label: 'oddNumber',
    symbol: 'O',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'red',
  },
  {
    label: 'evenNumber',
    symbol: 'E',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'blue',
  },
]
export const getGameHistoryDetailTitleMap = () => {
  return {
    tedanshuang: t('gameResults.tedanshuang'), //特單雙
    tedaxiao: t('gameResults.tedaxiao'), //特大小
    zhengyi: t('gameResults.zhengyi'), //正一
    zhenger: t('gameResults.zhenger'), //正二
    zhengsan: t('gameResults.zhengsan'), //正三
    zhengsi: t('gameResults.zhengsi'), //正四
    zhengwu: t('gameResults.zhengwu'), //正五
    zhengliu: t('gameResults.zhengliu'), //正六
    taiyi: t('gameResults.taiyi'), //台一
    taier: t('gameResults.taier'), //台二
    taisan: t('gameResults.taisan'), //台三
    taisi: t('gameResults.taisi'), //台四
    taiwu: t('gameResults.taiwu'), //台五
    teweisan: t('gameResults.teweisan'), //特尾三
    total: t('gameResults.total'), //總分
  }
}
