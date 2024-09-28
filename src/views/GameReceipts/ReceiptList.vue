<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import { useGameStore } from '@/stores'
import { SpanStatus } from '@/types'
import BoundedContentCard from '@/components/BoundedContentCard'
import TablePagination from '@/components/TablePagination'
import { usePagination } from '@/composables/usePagination'

import CollapsibleSlips from './CollapsibleSlips.vue'

const gameStore = useGameStore()
const { t } = useI18n()
const { currentPage, pageSize, total, setTotal, changePageSize } = usePagination(1, 20)

const activeReceiptTab = ref('recentReceipts')
const activeStatusTab = ref<SpanStatus | 'ALL'>('ALL')
const pageSizeOptions = [20, 30, 50]

setTotal(gameStore.gameReceipts?.length ?? 0) // TODO: Remove this after API is ready

watch(
  [currentPage, activeStatusTab, pageSize],
  ([newCurrentPage, newActiveStatusTab, newPageSize]) => {
    gameStore.getOrdersFromWs({
      page: newCurrentPage,
      size: newPageSize,
      gameId: gameStore.currentGameId,
      spanId: gameStore.currentSpanId,
      ...(newActiveStatusTab !== 'ALL' && { status: newActiveStatusTab }),
    })
  },
  {
    immediate: true,
  },
)

const receiptTabs = [
  {
    label: t('gameReceipts.recentReceipts'),
    value: 'recentReceipts',
  },
  {
    label: t('gameReceipts.categorizedReceipts'),
    value: 'categorizedReceipts',
  },
  {
    label: t('gameReceipts.historyReceipts'),
    value: 'historyReceipts',
  },
]

const statusTabs: {
  label: string
  value: 'ALL' | SpanStatus.created | SpanStatus.closedAndRedeemed
}[] = [
  {
    label: t('gameReceipts.showAll'),
    value: 'ALL',
  },
  {
    label: t('gameReceipts.settled'),
    value: SpanStatus.closedAndRedeemed,
  },
  {
    label: t('gameReceipts.unsettled'),
    value: SpanStatus.created,
  },
]

const handleClickTab = (tab: { value: string; label: string }) => {
  activeReceiptTab.value = tab.value
}

const handleClickStatusTab = (tab: {
  label: string
  value: 'ALL' | SpanStatus.created | SpanStatus.closedAndRedeemed
}) => {
  activeStatusTab.value = tab.value
}

const handleChangePageSize = (size: number) => {
  changePageSize(size)

  const elm = document.activeElement as HTMLElement
  elm?.blur()
}

const handleFilterClick = () => {
  // TODO: Implement filter
  console.log('filter')
}

const handlePageChange = (page: number) => {
  currentPage.value = page
}
</script>

<template>
  <BoundedContentCard class="pt-[20px]">
    <template #headerContent>
      <div class="font-[Montserrat] text-[14px] text-white">
        {{ t('gameReceipts.betReceipts') }}
      </div>
      <div class="flex items-center gap-[8px]">
        <div class="result-tabs tabs-m tabs-bordered flex items-center gap-[10px]" role="tablist">
          <button
            v-for="tab in receiptTabs"
            :key="tab.value"
            role="tab"
            class="tab text-[13px] font-[700]"
            :class="{ 'tab-active': activeReceiptTab === tab.value }"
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
            <span class="min-w-[50px] text-left">
              {{ pageSize }}{{ t('gameReceipts.pageSize') }}
            </span>
            <div class="arrow-down-icon ml-[5px] h-[16px] w-[16px]"></div>
          </label>
          <ul
            tabindex="0"
            class="menu dropdown-content z-10 w-full rounded-[3px] bg-base-100 p-2 shadow"
          >
            <li v-for="option in pageSizeOptions" :key="option">
              <a @click="handleChangePageSize(option)">
                {{ option }}{{ t('gameReceipts.pageSize') }}
              </a>
            </li>
          </ul>
        </div>

        <button
          @click="handleFilterClick"
          class="btn h-[30px] min-h-0 rounded-[3px] border-none bg-main-700 text-[13px] font-[700] text-white hover:bg-main-900"
        >
          {{ t('gameReceipts.filter') }}
        </button>
      </div>
    </template>
    <template #bodyContent>
      <div class="flex-col">
        <div class="bg-white p-0">
          <table class="table table-sm">
            <thead>
              <tr class="border-none bg-bw-100">
                <th>
                  <!-- Order -->
                </th>
                <th class="text-[13px] font-[500] text-txt-tit">
                  {{ $t('gameReceipts.betInfo') }}
                </th>
                <th class="text-[13px] font-[500] text-txt-tit">
                  {{ $t('gameReceipts.betContent') }}
                </th>
                <th class="text-[13px] font-[500] text-txt-tit">
                  {{ $t('gameReceipts.betAmount') }}
                </th>
                <th class="text-[13px] font-[500] text-txt-tit">
                  {{ $t('gameReceipts.balanceAfterBet') }}
                </th>
                <th class="text-[13px] font-[500] text-txt-tit">
                  {{ $t('gameReceipts.potentialWin') }}
                </th>
                <th class="text-[13px] font-[500] text-txt-tit">{{ $t('gameReceipts.result') }}</th>
                <th class="text-[13px] font-[500] text-txt-tit">{{ $t('gameReceipts.return') }}</th>
                <th>
                  <!-- Delete button -->
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(item, index) in gameStore.gameReceipts"
                :key="item.id"
                class="border-bw-100 hover:bg-txt-attention-lightest"
              >
                <th class="w-[60px]">{{ index + 1 }}</th>

                <!-- 注單訊息 -->
                <!-- NOTE: Set width to 1px for shrinking the cell to min-content (ref: https://stackoverflow.com/a/43615091) -->
                <th class="w-[260px] text-nowrap pr-[60px] text-[13px] font-[500] text-txt-tit">
                  <div>{{ $t('gameReceipts.bet') }}: 08-26 14:26:46</div>
                  <div>
                    {{ $t('gameReceipts.payout') }}:
                    <span
                      :class="
                        item.status !== SpanStatus.closedAndRedeemed
                          ? 'text-wave-red'
                          : 'text-wave-blue'
                      "
                    >
                      {{
                        item.status !== SpanStatus.closedAndRedeemed
                          ? $t('gameReceipts.unsettled')
                          : $t('gameReceipts.settled')
                      }}
                    </span>
                  </div>
                  <div>{{ $t('gameReceipts.orderNumber') }}: {{ item.id }}</div>
                </th>

                <!-- 投注內容 -->
                <th class="w-[290px] text-[13px] font-[500] text-txt-tit">
                  <!-- TODO: Change to game name after Sean update WS -->
                  <div class="font-[700]">{{ item.game_id }}</div>

                  <div>{{ item.slips[0].play_id }}</div>

                  <CollapsibleSlips :order="item" />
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
    </template>
    <template #footerContent>
      <TablePagination
        :currentPage="currentPage"
        :totalCount="total"
        :pageSize="pageSize"
        @page-change="handlePageChange"
      />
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
    border-color: theme('colors.main-400');
    border-radius: 0;
  }
}
</style>
