<script setup lang="ts">
import { ref, computed, watch, watchEffect, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'

import { useGameStore } from '@/stores'
import { SpanStatus, type CategorizedItem } from '@/types'
import BoundedContentCard from '@/components/BoundedContentCard'
import TablePagination from '@/components/TablePagination'

import InstantOrders from './InstantOrders.vue'
import CategorizedOrders from './CategorizedOrders.vue'
import dayjs from 'dayjs'
const gameStore = useGameStore()
const { t } = useI18n()

const currentPage = ref(1) // 之後要串接WS
const pageSize = ref(20) // 之後要串接WS
const total = ref(50) // 之後要串接WS
const activeOrderTab = ref('instantOrders')
const activeStatusTab = ref<SpanStatus | 'ALL'>('ALL')
const pageSizeOptions = [20, 30, 50]
const currentDetail = ref<CategorizedItem | null>(null)

const isShowingDetail = computed(() => currentDetail.value !== null)

watchEffect(() => {
  if (!gameStore.currentSpanInfo?.id || !gameStore.currentGameId) return

  gameStore.getOrdersFromWs({
    page: currentPage.value,
    size: pageSize.value,
    gameId: gameStore.currentGameId,
    spanId: gameStore.currentSpanInfo.id,
    ...(activeStatusTab.value !== 'ALL' && { status: activeStatusTab.value }),
  })
})

const ordersTabs = [
  {
    label: t('gameOrders.instantOrders'),
    value: 'instantOrders',
  },
  {
    label: t('gameOrders.categorizedOrders'),
    value: 'categorizedOrders',
  },
]

const statusTabs: {
  label: string
  value: 'ALL' | SpanStatus.created | SpanStatus.closedAndRedeemed
}[] = [
  {
    label: t('gameOrders.showAll'),
    value: 'ALL',
  },
  {
    label: t('gameOrders.settled'),
    value: SpanStatus.closedAndRedeemed,
  },
  {
    label: t('gameOrders.unsettled'),
    value: SpanStatus.created,
  },
]

const mockSummary = {
  betAmount: 35,
  return: '0.00',
  result: '0.00',
}

const handleClickTab = (tab: { value: string; label: string }) => {
  activeOrderTab.value = tab.value
}

const handleClickStatusTab = (tab: {
  label: string
  value: 'ALL' | SpanStatus.created | SpanStatus.closedAndRedeemed
}) => {
  activeStatusTab.value = tab.value
}

const handleClickFilter = () => {
  const filterValue = {
    pageSize: pageSize.value,
    currentPage: currentPage.value,
  }
  console.log('filter event here...', filterValue)
}

const handleChangePageSize = (size: number) => {
  pageSize.value = size
  currentPage.value = 1 // 換頁後回到第一頁
  console.log('pageSize changed to:', pageSize.value)
  const elm = document.activeElement as HTMLElement
  elm?.blur()
}

const handlePageChange = (page: number) => {
  // 處理換頁事件, 串接 WS 取得資料
  console.log('page changed to:', page)
}

const handleRefresh = () => {
  console.log('refresh event here...')
}

watch(currentPage, (newVal: number) => {
  handlePageChange(newVal)
})

watch(activeOrderTab, (newVal: string) => {
  if (newVal === 'instantOrders') {
    currentDetail.value = null
  }
})

onMounted(() => {
  gameStore.getGamesFromWs()
})
</script>

<template>
  <BoundedContentCard class="pt-[20px]">
    <template #header>
      <div class="font-[Montserrat] text-[14px] text-white">
        {{ t('gameOrders.title') }}
      </div>
      <div class="flex items-center gap-[8px]">
        <div class="result-tabs tabs-m tabs-bordered flex items-center gap-[10px]" role="tablist">
          <button
            v-for="tab in ordersTabs"
            :key="tab.value"
            role="tab"
            class="tab text-[13px] font-[700]"
            :class="{ 'tab-active': activeOrderTab === tab.value }"
            @click="() => handleClickTab(tab)"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
      <div v-if="!isShowingDetail" class="flex items-center gap-[8px]">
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
              {{ $t(`games.${gameStore.currentGameInfo?.id}`) }}
            </span>
            <div class="arrow-down-icon ml-[5px] h-[16px] w-[16px]"></div>
          </label>
          <ul
            tabindex="0"
            class="menu dropdown-content z-10 w-full rounded-[3px] bg-base-100 p-2 shadow"
          >
            <li v-for="game in gameStore.gameInfoList" :key="game.id">
              <a @click="gameStore.currentGameId = game.id">
                {{ game.name }}
              </a>
            </li>
          </ul>
        </div>

        <template v-if="activeOrderTab === 'instantOrders'">
          <div class="mx-[8px] h-[17px] w-[2px] bg-[#C0C0C0]"></div>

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
              :class="{ 'tab-active': activeStatusTab === tab.value }"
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
      <div v-else class="flex items-center gap-[8px]">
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

    <div
      v-if="!currentDetail"
      class="flex items-center justify-between bg-[#7E7E7E] px-[15px] py-[10px]"
    >
      <div class="flex-1 text-left">
        <div class="font-noto-sans-tc text-[14px] font-[700] text-white">
          {{ $t('gameOrders.sum') }}
        </div>
      </div>
      <div class="flex flex-1 items-center justify-center">
        <div class="mr-[15px] font-noto-sans-tc text-[11px] font-[500] text-white">
          {{ $t('gameOrders.betAmount') }}
        </div>
        <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
          {{ mockSummary.betAmount }}
        </div>
      </div>
      <div class="flex flex-1 items-center justify-center">
        <div class="mr-[15px] font-noto-sans-tc text-[11px] font-[500] text-white">
          {{ $t('gameOrders.return') }}
        </div>
        <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
          {{ mockSummary.return }}
        </div>
      </div>
      <div class="flex flex-1 items-center justify-center">
        <div class="mr-[15px] font-noto-sans-tc text-[11px] font-[500] text-white">
          {{ $t('gameOrders.result') }}
        </div>
        <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
          {{ mockSummary.result }}
        </div>
      </div>
    </div>
    <div v-else class="flex items-center justify-between bg-[#7E7E7E] px-[15px] py-[10px]">
      <div class="flex-1 text-left">
        <div class="font-noto-sans-tc text-[14px] font-[700] text-white">
          {{ dayjs(currentDetail?.date).format('MM-DD') }}
          {{ $t(`gameOrders.weekDay${currentDetail?.weekDay}`) }} |
          {{ $t('gameOrders.sum') }}
        </div>
      </div>
      <div class="flex flex-1 items-center justify-center">
        <div class="mr-[15px] font-noto-sans-tc text-[11px] font-[500] text-white">
          {{ $t('gameOrders.betAmount') }}
        </div>
        <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
          {{ currentDetail?.betAmount }}
        </div>
      </div>
      <div class="flex flex-1 items-center justify-center">
        <div class="mr-[15px] font-noto-sans-tc text-[11px] font-[500] text-white">
          {{ $t('gameOrders.return') }}
        </div>
        <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
          {{ currentDetail?.return }}
        </div>
      </div>
      <div class="flex flex-1 items-center justify-center">
        <div class="mr-[15px] font-noto-sans-tc text-[11px] font-[500] text-white">
          {{ $t('gameOrders.result') }}
        </div>
        <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
          {{ currentDetail?.result }}
        </div>
      </div>
    </div>

    <template v-if="activeOrderTab === 'instantOrders'">
      <InstantOrders />
    </template>
    <template v-if="activeOrderTab === 'categorizedOrders'">
      <CategorizedOrders v-model:currentDetail="currentDetail" />
    </template>

    <template #footer>
      <TablePagination
        v-if="activeOrderTab === 'instantOrders'"
        v-model:currentPage="currentPage"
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
