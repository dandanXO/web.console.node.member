<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import { useGameStore } from '@/stores'
import { SpanStatus } from '@/types'
import BoundedContentCard from '@/components/BoundedContentCard'
import TablePagination from '@/components/TablePagination'

import CollapsibleSlips from './CollapsibleSlips.vue'

const gameStore = useGameStore()
const { t } = useI18n()

const currentPage = ref(1) // 之後要串接WS
const pageSize = ref(20) // 之後要串接WS
const total = ref(50) // 之後要串接WS
const activeOrderTab = ref('instantOrders')
const activeStatusTab = ref<SpanStatus | 'ALL'>('ALL')
const pageSizeOptions = [20, 30, 50]

watch(
  [currentPage, activeStatusTab, pageSize],
  ([newCurrentPage, newActiveStatusTab, newPageSize]) => {
    if (!gameStore.currentSpanInfo?.id || !gameStore.currentGameId) return

    gameStore.getOrdersFromWs({
      page: newCurrentPage,
      size: newPageSize,
      gameId: gameStore.currentGameId,
      spanId: gameStore.currentSpanInfo.id,
      ...(newActiveStatusTab !== 'ALL' && { status: newActiveStatusTab }),
    })
  },
  {
    immediate: true,
  },
)

const ordersTabs = [
  {
    label: t('gameOrders.instantOrders'),
    value: 'instantOrders',
  },
  {
    label: t('gameOrders.categorizedOrders'),
    value: 'categorizedOrders',
  },
  {
    label: t('gameOrders.historyOrders'),
    value: 'historyOrders',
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

watch(currentPage, (newVal: number) => {
  handlePageChange(newVal)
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
      <div class="flex items-center gap-[8px]">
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

        <button
          @click="handleClickFilter"
          class="btn h-[30px] min-h-0 rounded-[3px] border-none bg-main-700 text-[13px] font-[700] text-white hover:bg-main-900"
        >
          {{ t('gameOrders.filter') }}
        </button>
      </div>
    </template>

    <div class="flex-col">
      <div class="bg-white p-0">
        <table class="table table-sm">
          <thead>
            <tr class="border-none bg-bw-100">
              <th>
                <!-- Order -->
              </th>
              <th class="text-[13px] font-[500] text-txt-tit">
                {{ $t('gameOrders.betInfo') }}
              </th>
              <th class="text-[13px] font-[500] text-txt-tit">
                {{ $t('gameOrders.betContent') }}
              </th>
              <th class="text-[13px] font-[500] text-txt-tit">
                {{ $t('gameOrders.betAmount') }}
              </th>
              <th class="text-[13px] font-[500] text-txt-tit">
                {{ $t('gameOrders.balanceAfterBet') }}
              </th>
              <th class="text-[13px] font-[500] text-txt-tit">
                {{ $t('gameOrders.potentialWin') }}
              </th>
              <th class="text-[13px] font-[500] text-txt-tit">{{ $t('gameOrders.result') }}</th>
              <th class="text-[13px] font-[500] text-txt-tit">{{ $t('gameOrders.return') }}</th>
              <th>
                <!-- Delete button -->
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in gameStore.gameOrders"
              :key="item.id"
              class="border-bw-100 hover:bg-txt-attention-lightest"
            >
              <th class="w-[60px]">{{ index + 1 }}</th>

              <!-- 注單訊息 -->
              <!-- NOTE: Set width to 1px for shrinking the cell to min-content (ref: https://stackoverflow.com/a/43615091) -->
              <th class="w-[260px] text-nowrap pr-[60px] text-[13px] font-[500] text-txt-tit">
                <div>{{ $t('gameOrders.bet') }}: 08-26 14:26:46</div>
                <div>
                  {{ $t('gameOrders.payout') }}:
                  <span
                    :class="
                      item.status !== SpanStatus.closedAndRedeemed
                        ? 'text-wave-red'
                        : 'text-wave-blue'
                    "
                  >
                    {{
                      item.status !== SpanStatus.closedAndRedeemed
                        ? $t('gameOrders.unsettled')
                        : $t('gameOrders.settled')
                    }}
                  </span>
                </div>
                <div>{{ $t('gameOrders.orderNumber') }}: {{ item.id }}</div>
              </th>

              <!-- 投注內容 -->
              <th class="w-[290px] text-[13px] font-[500] text-txt-tit">
                <template v-if="item.slips.length > 0">
                  <!-- TODO: Change to game name after Sean update WS -->
                  <div class="font-[700]">{{ item.game_id }}</div>

                  <div>{{ $t(`play.${item.slips[0].play_id}`) }}</div>

                  <CollapsibleSlips :order="item" />
                </template>
              </th>
              <th class="w-[150px] text-[13px] font-[700] text-wave-blue">{{ item.amount }}</th>
              <th class="w-[150px] text-[13px] font-[500] text-txt-tit">725.38</th>
              <th class="w-[150px] text-[13px] font-[500] text-txt-tit">4465.00</th>
              <th class="w-[150px] text-[13px] font-[500] text-txt-tit">0.00</th>
              <th class="w-[150px] text-[13px] font-[500] text-txt-tit">0.00</th>
              <th>
                <div class="delete-icon h-[18px] w-[18px] cursor-pointer"></div>
              </th>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- TODO: Tune table style -->
      <!-- Footer Section -->
      <div class="flex w-full items-center bg-main-300 py-[5px]">
        <table class="table table-sm">
          <tfoot>
            <tr>
              <th class="w-[60px]">
                <!-- Blank for order -->
              </th>
              <th class="w-[260px]">
                <!-- Blank for 注單訊息 -->
              </th>
              <th class="w-[290px] text-right text-[13px] font-[700] text-txt-tit">合計</th>

              <th class="w-[150px] text-[13px] font-[700] text-wave-blue">35</th>
              <th class="w-[150px] text-[13px] font-[700] text-txt-base">6757.00</th>
              <th class="w-[150px] text-[13px] font-[700] text-txt-base">0.00</th>
              <th class="w-[150px] text-[13px] font-[700] text-txt-base">0.00</th>
              <th class="w-[150px] text-[13px] font-[700] text-txt-base">0.00</th>
              <th>
                <!-- Blank for delete button -->
              </th>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>

    <template #footer>
      <TablePagination v-model:currentPage="currentPage" :pageSize="pageSize" :totalCount="total" />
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
