import type { QiuseColors, QiuseTypes } from '@/types'
import type { Order } from '@/types/order'
import type { DetailPlayType } from '@/types/play'
import BigNumber from 'bignumber.js'

export const isQuancheTemaZhengmaOrder = (order: Order) => {
  return order.play_id === 'QUANCHE' || order.play_id === 'TEMA' || order.play_id === 'ZHENGMA'
}

export const isShuangmianPlayType = (playId: DetailPlayType) => {
  return (
    playId === 'QUANCHE_SHUANGMIAN' ||
    playId === 'TEMA_SHUANGMIAN' ||
    playId === 'ZHENGMA_SHUANGMIAN'
  )
}

export const isPlayTypeWithSymbol = (playId: DetailPlayType) => {
  return (
    playId === 'TAIHAO' ||
    playId === 'TEWEI3' ||
    playId === 'QIUSE' ||
    playId === 'QUANCHE_SHUANGMIAN' ||
    playId === 'TEMA_SHUANGMIAN' ||
    playId === 'ZHENGMA_SHUANGMIAN'
  )
}

export const isShengxiaoPlayType = (playId: DetailPlayType) => {
  return (
    playId === 'SHENGXIAO_SHUANGMIAN' ||
    playId === 'SHENGXIAO_TEMA' ||
    playId === 'SHENGXIAO_LIANZHONG_BUZHONG'
  )
}

export const getQiuseFullBetType = ({ color, type }: { color: QiuseColors; type: QiuseTypes }) =>
  `${color}-${type}`

export const isTaihaoTewei3 = (playId: string | DetailPlayType): boolean => {
  return ['TAIHAO', 'TEWEI3'].includes(playId)
}

export const formatXingpengRate = (value: string) => {
  /*
    當星碰的數值超過5位數的時候, 隱藏小數點 
   */

  const valueBn = new BigNumber(value)

  if (valueBn.isGreaterThanOrEqualTo(10000)) {
    return valueBn.integerValue(BigNumber.ROUND_DOWN).toString()
  }

  return value
}
