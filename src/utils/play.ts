import type { Order } from '@/types/order'
import type { DetailPlayType } from '@/types/play'

export const isQuancheTemaZhengmaOrder = (order: Order) => {
  return order.play_id === 'QUANCHE' || order.play_id === 'TEMA' || order.play_id === 'ZHENGMA'
}

export const isShuangmianOrder = (order: Order) => {
  return isShuangmianPlayType(order.play_id as DetailPlayType)
}

export const isShuangmianPlayType = (playId: DetailPlayType) => {
  return (
    playId === 'QUANCHE_SHUANGMIAN' ||
    playId === 'TEMA_SHUANGMIAN' ||
    playId === 'ZHENGMA_SHUANGMIAN'
  )
}

export const isPlayTypeOrderWithSymbol = (order: Order) => {
  return isPlayTypeWithSymbol(order.play_id as DetailPlayType)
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
