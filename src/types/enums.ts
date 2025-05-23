export enum ZodiacType {
  LONG = 'LONG', // 龍
  TU = 'TU', // 兔
  HU = 'HU', // 虎
  NIU = 'NIU', // 牛
  SHU = 'SHU', // 鼠
  ZHU = 'ZHU', // 豬
  GOU = 'GOU', // 狗
  JI = 'JI', // 雞
  HOU = 'HOU', // 猴
  YANG = 'YANG', // 羊
  MA = 'MA', // 馬
  SHE = 'SHE', // 蛇
}

export enum QuickSelectionType {
  red = 'red',
  blue = 'blue',
  green = 'green',
  all = 'all',
  odd = 'odd',
  even = 'even',
  big = 'big',
  small = 'small',
}

export enum SumSelectionType {
  sumOdd = 'sumOdd',
  sumEven = 'sumEven',
  sumBig = 'sumBig',
  sumSmall = 'sumSmall',
}

export enum QiuseColors {
  red = QuickSelectionType.red,
  blue = QuickSelectionType.blue,
  green = QuickSelectionType.green,
}

export enum QiusePickType {
  general = 'general',
  special = 'special',
}

export enum QiuseTypes {
  single = 'single', // 單色, 無大小單雙
  big = 'big',
  small = 'small',
  odd = 'odd',
  even = 'even',
  bigOdd = 'bigOdd',
  bigEven = 'bigEven',
  smallOdd = 'smallOdd',
  smallEven = 'smallEven',
}

export enum QuancheNavId {
  numbers = 'numbers',
  shuangmian = 'shuangmian',
  express = 'express',
}

export enum TemaNavId {
  numbers = 'numbers',
  shuangmian = 'shuangmian',
  express = 'express',
}

export enum ZhengmaNavId {
  ballPicker = 'ballPicker',
  shuangmian = 'shuangmian',
  express = 'express',
}

export enum QiuseNavId {
  ballPicker = 'ballPicker',
  red = QiuseColors.red,
  blue = QiuseColors.blue,
  green = QiuseColors.green,
}

export enum BetResultOrderStatus {
  pending = 'pending',
  success = 'success',
  error = 'error',
}
