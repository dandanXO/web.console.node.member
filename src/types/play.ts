export type MainPlayNav = 'HOT' | 'DANMA' | 'LIANMA' | 'DUOXUAN' | 'SHENGXIAO'

export type MainPlayType =
  | 'QUANCHE' // 全車
  | 'TEMA' // 特碼
  | 'ZHENGMA' // 正碼
  | 'XINGPENG' // 星碰
  | 'QIUSE' // 球色
  | 'TAIHAO' // 台號
  | 'TIANDIPENG' // 天地碰
  | 'TEWEI3' // 特尾三
  | 'TAOCAN' // 套餐
  | 'DUOXUANBUZHONG' // 多選不中
  | 'DUOXUANBUZHONG_FUXUAN' // 多選不中- 複選(前端暫定)
  | 'DUOXUANBUZHONG_DUOZU' // 多選不中-多組(前端暫定)
  | 'DUOXUANZHONG' // 多選中一
  | 'DUOXUANZHONG_FUXUAN' // 多選不中- 複選(前端暫定)
  | 'DUOXUANZHONG_DUOZU' // 多選不中-多組(前端暫定)
  | 'EXPRESS_INPUT' // 快速輸入
  | 'GUOGUAN' // 過關
  | 'SHENGXIAO_SHUANGMIAN' // 生肖雙面(前端暫定)
  | 'SHENGXIAO_TEMA' // 生肖特碼(前端暫定)
  | 'SHENGXIAO_LIANZHONG_BUZHONG' // 生肖連中/不中(前端暫定)

/** 星碰玩法類型 */
export type XingpengPlayType =
  | 'XINGPENG2' // 二星
  | 'XINGPENG3' // 三星
  | 'XINGPENG4' // 四星
  | 'XINGPENG5' // 五星

/** 星碰 WS 下注 Play ID */
export type XingpengPlayId =
  | 'XINGPENG2_LIANPENG'
  | 'XINGPENG3_LIANPENG'
  | 'XINGPENG4_LIANPENG'
  | 'XINGPENG5_LIANPENG'
  | 'XINGPENG2_ZHUPENG'
  | 'XINGPENG3_ZHUPENG'
  | 'XINGPENG4_ZHUPENG'
  | 'XINGPENG5_ZHUPENG'
  | 'XINGPENG3_LIANZHUPENG'
  | 'XINGPENG4_SHUANGLIANPENG'

/** 星碰子玩法類型 */
export type XingpengSubPlayType =
  | 'LIANPENG' // 連碰
  | 'ZHUPENG' // 柱碰
  | 'LIANZHUPENG' // 連柱碰
  | 'SHUANGXINGLIANZHUPENG' // 雙星連柱碰
  | 'SHUANGLIANPENG' // 雙連碰
  | 'THREE_ZHONG_TWO' // 三中二
  | 'TWO_ZHONG_TE' // 二中特

/** 星碰碰數計算類型 */
export type XingpengBetCountType =
  | XingpengPlayType
  | '3ZHONG2' // 三中二
  | '3ZHONG3' // 三中三
  | '2ZHONG_TE' // 二中特
  | '2ZHONG2' // 二中二

/** 天碰玩法類型 */
export type TiandipengPlayType =
  | 'TIANDIPENG2' // 天碰二
  | 'TIANDIPENG3' // 天碰三
  | 'TIANDIPENG4' // 天碰四

/** 天碰子玩法類型 */
export type TiandipengSubPlayType =
  | 'TIANLIANPENG' // (天)連碰
  | 'TIANZHUPENG' // (天)柱碰
  | 'TECHUANLIANPENG' // 特串連碰
  | 'TECHUANZHUPENG' // 特串柱碰

/** 天地碰 WS 下注 Play ID */
export type TiandipengPlayId =
  | 'TIANDIPENG2' // 天碰 2 單碰, 保留此 Play ID, 成本盤可能需要。
  | 'TIANDIPENG2_LIANPENG' // 天碰 2 連碰
  | 'TIANDIPENG3' // 天碰 3 單碰
  | 'TIANDIPENG3_LIANPENG' // 天碰 3 連碰
  | 'TIANDIPENG3_ZHUPENG' // 天碰 3 柱碰

/** 天碰碰數計算類型 */
export type TiandipengBetCountType =
  | TiandipengPlayType
  | 'TECHUAN2' // 特串二
  | 'TECHUAN3' // 特串三

export type DuoxuanZhongPlayType =
  | 'DUOXUANZHONG05' // 多選中五
  | 'DUOXUANZHONG06' // 多選中六
  | 'DUOXUANZHONG07' // 多選中七
  | 'DUOXUANZHONG08' // 多選中八
  | 'DUOXUANZHONG09' // 多選中九
  | 'DUOXUANZHONG10' // 多選中十
  | 'DUOXUANZHONG11' // 多選中十一
  | 'DUOXUANZHONG12' // 多選中十二

export type DuoxuanBuzhongPlayType =
  | 'DUOXUANBUZHONG05' // 多選不中五
  | 'DUOXUANBUZHONG06' // 多選不中六
  | 'DUOXUANBUZHONG07' // 多選不中七
  | 'DUOXUANBUZHONG08' // 多選不中八
  | 'DUOXUANBUZHONG09' // 多選不中九
  | 'DUOXUANBUZHONG10' // 多選不中十
  | 'DUOXUANBUZHONG11' // 多選不中十一
  | 'DUOXUANBUZHONG12' // 多選不中十二

export type DuoxuanPlayType = DuoxuanZhongPlayType | DuoxuanBuzhongPlayType

export type ShengxiaoPlayType =
  | 'SHENGXIAO_SHUANGMIAN' // 生肖雙面
  | 'SHENGXIAO_TEMA' // 生肖特碼
  | 'SHENGXIAO_LIANZHONG_BUZHONG' // 生肖連中/不中

export type ShengxiaoShuangmianPlayType =
  | 'TEMA'
  | '1stBALL'
  | '2ndBALL'
  | '3rdBALL'
  | '4thBALL'
  | '5thBALL'
  | '6thBALL'
  | 'ONE_TO_SIX_BALL'
  | 'PINGTEYIXIAO'
  | 'YIXIAOBUZHONG'

export type ShengxiaoTemaPlayType = 'ERXIAO' | 'SANXIAO' | 'SIXIAO' | 'WUXIAO' | 'LIUXIAO'

export type ShuangmianPlayType =
  | 'QUANCHE_SHUANGMIAN' // 全車雙面
  | 'ZHENGMA_SHUANGMIAN' // 正碼雙面
  | 'TEMA_SHUANGMIAN' // 特碼雙面

export type PeibiPlayType =
  | 'QUANCHE_PEIBI' // 全車配比包牌
  | 'ZHENGMA_PEIBI' // 正碼配比包牌
  | 'TEMA_PEIBI' // 特碼配比包牌

export type DetailPlayType =
  | MainPlayType
  | ShuangmianPlayType
  | PeibiPlayType
  | XingpengPlayType
  | TiandipengPlayType
  | DuoxuanBuzhongPlayType
  | DuoxuanZhongPlayType

export interface PeibiSet {
  symbol: number
  retain_rate: string
}

export type ShuangmianSymbol =
  | 'NS_L' // Number sum large 總和大
  | 'NS_S' // Number sum small 總和小
  | 'NS_O' // Number sum odd 總和單
  | 'NS_E' // Number sum even 總和雙
  | 'L' // Number large 數字大
  | 'S' // Number small 數字小
  | 'O' // Number odd 數字單
  | 'E' // Number even 數字雙
  | 'DS_L' // Digits sum large 數字合大
  | 'DS_S' // Digits sum small 數字合小
  | 'DS_O' // Digits sum odd 數字合單
  | 'DS_E' // Digits sum even 數字合雙
  | 'DT_L' // Digits tail large 數字尾大
  | 'DT_S' // Digits tail small 數字尾小

export interface MobileShuangmianBetItem {
  label: string
  symbol: ShuangmianSymbol
  color: string
}

/* 02.03 目前回應子玩法設定的類別 */
export type SubPlayTypes = 'SHUANGMIAN' | 'LIANPENG' | 'ZHUPENG'
