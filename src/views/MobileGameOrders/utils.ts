import { OrderStatus } from '@/types'
import { useI18n } from 'vue-i18n'

export const getOrderStatusText = (status: number) => {
  const { t } = useI18n()

  switch (status) {
    case OrderStatus.CREATED:
      return t('gameOrders.unsettled')
    case OrderStatus.REDEEMED:
      return t('gameOrders.settled')
    default:
      return '-'
  }
}

export const getOrderStatusClass = (status: number) => {
  switch (status) {
    case OrderStatus.CREATED:
      return 'text-wave-red'
    case OrderStatus.REDEEMED:
      return 'text-wave-green'
  }
}
