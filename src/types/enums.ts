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

export enum TianDiPengSetType {
  /** 天地碰二 */
  TIANDIPENG2 = 'TIANDIPENG2',
  /** 天地碰三 */
  TIANDIPENG3 = 'TIANDIPENG3',
}

export enum QiuSeSetType {
  /** 藍 */
  B = 'B',
  /** 紅 */
  R = 'R',
  /** 綠 */
  G = 'G',
  /** 藍大 */
  B_L = 'B_L',
  /** 藍小 */
  B_S = 'B_S',
  /** 紅大 */
  R_L = 'R_L',
  /** 紅小 */
  R_S = 'R_S',
  /** 綠大 */
  G_B = 'G_L',
  /** 綠小 */
  G_S = 'G_S',
  /** 藍單 */
  B_O = 'B_O',
  /** 藍雙 */
  B_E = 'B_E',
  /** 紅單 */
  R_O = 'R_O',
  /** 紅雙 */
  R_E = 'R_E',
  /** 綠單 */
  G_O = 'G_O',
  /** 綠雙 */
  G_E = 'G_E',
  /** 藍大單 */
  B_L_O = 'B_L_O',
  /** 藍大雙 */
  B_L_E = 'B_L_E',
  /** 紅大單 */
  R_L_O = 'R_L_O',
  /** 紅大雙 */
  R_L_E = 'R_L_E',
  /** 綠大單 */
  G_L_O = 'G_L_O',
  /** 綠大雙 */
  G_L_E = 'G_L_E',
  /** 藍小單 */
  B_S_O = 'B_S_O',
  /** 藍小雙 */
  B_S_E = 'B_S_E',
  /** 紅小單 */
  R_S_O = 'R_S_O',
  /** 紅小雙 */
  R_S_E = 'R_S_E',
  /** 綠小單 */
  G_S_O = 'G_S_O',
  /** 綠小雙 */
  G_S_E = 'G_S_E',
}
