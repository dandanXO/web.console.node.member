<script setup lang="ts">
import { OrderStatus } from '@/types'
import { useI18n } from 'vue-i18n'

const currentTab = defineModel<OrderStatus | 'ALL'>('currentTab', { required: true })

const { t } = useI18n()

const tabs: {
  title: string
  type: OrderStatus | 'ALL'
}[] = [
  {
    title: t('gameOrders.showAll'),
    type: 'ALL',
  },
  {
    title: t('gameOrders.settled'),
    type: OrderStatus.REDEEMED,
  },
  {
    title: t('gameOrders.unsettled'),
    type: OrderStatus.CREATED,
  },
]

const getTabClass = (tabType: OrderStatus | 'ALL') => {
  return currentTab.value === tabType ? 'border-b-[3px] border-main-400 pt-[3px]' : 'border-0'
}

const handleClickTab = (tabType: OrderStatus | 'ALL') => {
  currentTab.value = tabType
}
</script>

<template>
  <div
    role="tablist"
    class="mobile-play-navbar tabs w-full overflow-x-auto whitespace-nowrap text-white"
  >
    <button
      v-for="tab in tabs"
      :key="tab.type"
      role="tab"
      class="tab w-[33.33vw] bg-gradient-to-b from-[#1010101a] to-[#ffec875e]"
      :class="getTabClass(tab.type)"
      @click="handleClickTab(tab.type)"
    >
      {{ tab.title }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.mobile-play-navbar {
  &::-webkit-scrollbar {
    display: none;
  }

  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
