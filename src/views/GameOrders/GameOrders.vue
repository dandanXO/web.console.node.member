<script setup lang="ts">
import { ref, computed, watch, watchEffect, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

import { useGameStore, useOrderStore } from '@/stores'
import { OrderStatus, type CategorizedItem, type GameTypeId } from '@/types'
import BoundedContentCard from '@/components/BoundedContentCard'
import TablePagination from '@/components/TablePagination'

import InstantOrders from './InstantOrders.vue'
import CategorizedOrders from './CategorizedOrders.vue'

const gameStore = useGameStore()
const orderStore = useOrderStore()
const { t } = useI18n()
const route = useRoute()

const currentPage = ref(1)
const pageSize = ref(20)
const total = ref(0)
const activeOrderTab = ref('instantOrders')
const spanStatusTab = ref<OrderStatus | 'ALL'>('ALL')
const pageSizeOptions = [20, 30, 50]
const currentDetail = ref<CategorizedItem | null>(null)
const gameFilterId = ref<GameTypeId | 'ALL'>(
  route.name === 'lobby-orders' ? 'ALL' : (route.params.gameId as GameTypeId),
)

const isShowingDetail = computed(() => currentDetail.value !== null)

watchEffect(() => {
  if (route.name !== 'lobby-orders' && !gameStore.currentSpanInfo) {
    return
  }
  const spanId = route.name === 'lobby-orders' ? undefined : gameStore.currentSpanInfo?.id
  const status = spanStatusTab.value === 'ALL' ? undefined : spanStatusTab.value
  orderStore.getOrdersFromWs({
    page: currentPage.value,
    size: pageSize.value,
    gameId: gameFilterId.value === 'ALL' ? undefined : gameFilterId.value,
    spanId,
    status,
  })
})

const gameFilterList = computed(() => {
  return [
    {
      id: 'ALL',
      name: t('games.ALL'),
    },
    ...gameStore.availableGames,
  ]
})

const ordersTabs = [
  {
    label: t('gameOrders.instantOrders'),
    value: 'instantOrders',
    visible: true,
  },
  {
    label: t('gameOrders.categorizedOrders'),
    value: 'categorizedOrders',
    visible: false,
  },
]

const statusTabs: {
  label: string
  value: 'ALL' | OrderStatus.CREATED | OrderStatus.REDEEMED
}[] = [
  {
    label: t('gameOrders.showAll'),
    value: 'ALL',
  },
  {
    label: t('gameOrders.settled'),
    value: OrderStatus.REDEEMED,
  },
  {
    label: t('gameOrders.unsettled'),
    value: OrderStatus.CREATED,
  },
]

const handleClickTab = (tab: { value: string; label: string }) => {
  activeOrderTab.value = tab.value
}

const handleClickStatusTab = (tab: {
  label: string
  value: 'ALL' | OrderStatus.CREATED | OrderStatus.REDEEMED
}) => {
  spanStatusTab.value = tab.value
}

const handleChangePageSize = (size: number) => {
  pageSize.value = size
  currentPage.value = 1 // 換頁後回到第一頁
  const elm = document.activeElement as HTMLElement
  elm?.blur()
}

const handleClickFilter = () => {
  // 點擊 filter
}

const handleRefresh = () => {
  // 刷新資料
}

const updateGameFilter = (game: { id: string; name: string }) => {
  gameFilterId.value = game.id as GameTypeId

  const elm = document.activeElement as HTMLElement
  elm?.blur()
}

watch(activeOrderTab, (newVal: string) => {
  if (newVal === 'instantOrders') {
    currentDetail.value = null
  }
})

watch(
  () => orderStore.gameOrderPageInfo,
  (newVal) => {
    if (newVal) {
      total.value = newVal.total
    }
  },
  { immediate: true, deep: true },
)

onMounted(() => {
  gameStore.getGamesFromWs()
})
</script>

<template>
  <BoundedContentCard class="w-full max-w-[1400px] pt-[20px]">
    <template #header>
      <template v-if="!isShowingDetail">
        <div class="result-tabs tabs-m tabs-bordered flex items-center gap-[10px]" role="tablist">
          <button
            v-for="tab in ordersTabs"
            v-show="tab.visible"
            :key="tab.value"
            role="tab"
            class="tab text-[13px] font-[700]"
            :class="{ 'tab-active': activeOrderTab === tab.value }"
            @click="() => handleClickTab(tab)"
          >
            {{ tab.label }}
          </button>
        </div>
        <div class="flex items-center gap-[8px]">
          <template v-if="route.name === 'lobby-orders'">
            <div class="mr-[8px] font-noto-sans-tc text-[13px] font-[500] text-white">
              {{ $t('gameOrders.game') }}
            </div>
            <div class="dropdown dropdown-end h-[30px]">
              <label
                tabindex="0"
                role="button"
                class="btn h-full min-h-0 rounded-[3px] border-none bg-bw-100 text-txt-base hover:bg-bw-100"
              >
                <span class="min-w-[50px] text-left font-normal">
                  {{ $t(`games.${gameFilterId}`) }}
                </span>
                <div class="arrow-down-icon ml-[5px] h-[16px] w-[16px]"></div>
              </label>
              <ul
                tabindex="0"
                class="menu dropdown-content z-10 w-full rounded-[3px] bg-base-100 p-2 shadow"
              >
                <li v-for="game in gameFilterList" :key="game.id">
                  <a @click="updateGameFilter(game)"> {{ game.name }} </a>
                </li>
              </ul>
            </div>
            <div class="mx-[8px] h-[17px] w-[2px] bg-[#C0C0C0]"></div>
          </template>
          <template v-if="activeOrderTab === 'instantOrders'">
            <div
              v-if="statusTabs && statusTabs.length > 0"
              class="result-tabs tabs-m tabs-boxed tabs ml-auto flex h-[30px] items-center gap-0 rounded-[3px] bg-bw-100 p-[1px]"
              role="tablist"
            >
              <button
                v-for="tab in statusTabs"
                :key="tab.value"
                role="tab"
                class="tab h-full min-w-[85px] text-[13px] font-[400]"
                :class="{ 'tab-active': spanStatusTab === tab.value }"
                @click="() => handleClickStatusTab(tab)"
              >
                {{ tab.label }}
              </button>
            </div>
            <div class="dropdown dropdown-end h-[30px]">
              <label
                tabindex="0"
                role="button"
                class="btn h-full min-h-0 rounded-[3px] border-none bg-bw-100 text-txt-base hover:bg-bw-100"
              >
                <span class="min-w-[50px] text-left font-normal">
                  {{ pageSize }}{{ t('gameOrders.pageSize') }}
                </span>
                <div class="arrow-down-icon ml-[5px] h-[16px] w-[16px]"></div>
              </label>
              <ul
                tabindex="0"
                class="menu dropdown-content z-10 w-full rounded-[3px] bg-base-100 p-2 shadow"
              >
                <li v-for="option in pageSizeOptions" :key="option">
                  <a @click="handleChangePageSize(option)">
                    {{ option }}{{ t('gameOrders.pageSize') }}
                  </a>
                </li>
              </ul>
            </div>
          </template>

          <button
            @click="handleClickFilter"
            class="btn h-[30px] min-h-0 rounded-[3px] border-none bg-main-700 font-[Montserrat] text-[13px] font-[700] text-white hover:bg-main-900"
          >
            {{ t('gameOrders.filter') }}
          </button>
        </div>
      </template>
      <template v-else>
        <div class="font-[Montserrat] text-[14px] text-white">
          {{ t('gameOrders.title') }}
        </div>
        <div class="flex items-center gap-[8px]">
          <button
            @click="handleRefresh"
            class="btn h-[30px] min-h-0 rounded-[3px] border-none bg-main-700 font-[Montserrat] text-[13px] font-[700] text-white hover:bg-main-900"
          >
            {{ t('gameOrders.refresh') }}
          </button>
          <button
            @click="currentDetail = null"
            class="btn flex h-[30px] min-h-0 items-center justify-center rounded-[3px] border-none bg-wave-blue hover:bg-[#5690E9]"
          >
            <img src="@/assets/images/go-back.svg" alt="go-back" class="h-[16px] w-[16px]" />
            <span class="font-[Montserrat] text-[13px] font-[700] text-white">
              {{ t('gameOrders.goBack') }}</span
            >
          </button>
        </div>
      </template>
    </template>
    <InstantOrders v-if="activeOrderTab === 'instantOrders'" />
    <CategorizedOrders
      v-if="activeOrderTab === 'categorizedOrders'"
      v-model:currentDetail="currentDetail"
    />

    <template #footer>
      <TablePagination
        v-if="activeOrderTab === 'instantOrders' && total > 0"
        v-model:currentPage="currentPage"
        dark
        :pageSize="pageSize"
        :totalCount="total"
      />
      <div v-else class="flex h-[45px] w-full items-center"></div>
    </template>
  </BoundedContentCard>
</template>
<style lang="scss" scoped>
.arrow-down-icon {
  mask: url('@/assets/images/arrow-down-icon.svg');
  mask-size: cover;
  mask-position: center;
  background-color: #848484;
}
.delete-icon {
  mask: url('@/assets/images/delete-bet-icon.svg');
  mask-size: cover;
  mask-position: center;
  background-color: theme('colors.bw-200');

  &:hover {
    background-color: theme('colors.bw-800');
  }
}
</style>

<style lang="scss">
.result-tabs {
  &.tabs-bordered {
    & > button.tab {
      border-color: transparent;
      color: theme('colors.bw-200');
      border-bottom-width: 2px;
    }
  }

  & > button.tab.tab-active {
    color: white !important;
    border-color: theme('colors.main-400') !important;
    border-radius: 0;
  }
}
</style>
