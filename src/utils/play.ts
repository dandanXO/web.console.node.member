import type { Order } from '@/types/order'

export const isQuancheTemaZhengmaOrder = (order: Order) => {
  return order.play_id === 'QUANCHE' || order.play_id === 'TEMA' || order.play_id === 'ZHENGMA'
}

export const isShuangmianOrder = (order: Order) => {
  return (
    order.play_id === 'QUANCHE_SHUANGMIAN' ||
    order.play_id === 'TEMA_SHUANGMIAN' ||
    order.play_id === 'ZHENGMA_SHUANGMIAN'
  )
}
