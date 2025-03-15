import { useI18n } from 'vue-i18n'
import type { Order, OrderDataType } from '@/types'

export const usePlayTypeText = () => {
  const { t } = useI18n()

  const getXingpengPlayTypeText = (order: Order<OrderDataType>) => {
    const playId = order.data?.play_id!
    const [xing, peng] = playId.split('_')
    return t(`play.${xing}`) + ' - ' + t(`xingpengSubPlay.${peng}`)
  }

  const getPlayTypeText = (order: Order<OrderDataType>) => {
    const playId = order.data?.play_id
    if (!playId) return '-'

    if (playId?.startsWith('XINGPENG')) return getXingpengPlayTypeText(order)

    if (order.slips[0].data?.data?.serial)
      return `${t(`play.${playId}`)} - ${t(`gameOrders.serial.${order.slips[0].data?.data?.serial}`)}`

    return t(`play.${playId}`)
  }

  return {
    getPlayTypeText,
  }
}
