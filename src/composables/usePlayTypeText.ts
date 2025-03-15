import { useI18n } from 'vue-i18n'
import type { Order, OrderDataType } from '@/types'

export const usePlayTypeText = () => {
  const { t } = useI18n()

  const getPengPlayTypeText = (order: Order<OrderDataType>) => {
    const playId = order.data?.play_id!
    const [play, subPlay] = playId.split('_')
    return t(`play.${play}`) + ' - ' + t(`subPlay.${subPlay}`)
  }

  const getPlayTypeText = (order: Order<OrderDataType>) => {
    const playId = order.data?.play_id
    if (!playId) return '-'

    if (playId?.startsWith('XINGPENG') || playId?.startsWith('TIANDIPENG'))
      return getPengPlayTypeText(order)

    if (order.slips[0].data?.data?.serial)
      return `${t(`play.${playId}`)} - ${t(`gameOrders.serial.${order.slips[0].data?.data?.serial}`)}`

    return t(`play.${playId}`)
  }

  return {
    getPlayTypeText,
  }
}
