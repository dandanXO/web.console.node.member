<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import { useGameStore } from '@/stores'
import { SpanStatus } from '@/types'
import FilterNav from '@/components/FilterNav'
import CollapsibleSlips from './CollapsibleSlips.vue'

const gameStore = useGameStore()
const { t } = useI18n()

const activeReceiptTab = ref('recentReceipts')
const activeStatusTab = ref('ALL')
const currentPage = ref(1)
const pageSize = ref(20)
const pageSizeOptions = [20, 30, 50]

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

const changeReceiptTab = (tab: { label: string; value: string }) => {
  activeReceiptTab.value = tab.value
}

const changeStatusTab = (tab: { label: string; value: string }) => {
  activeStatusTab.value = tab.value
}

const handleFilterClick = () => {
  // TODO: Implement filter
  console.log('filter')
}

const changePageSize = (size: number) => {
  pageSize.value = size

  const elm = document.activeElement as HTMLElement
  elm?.blur()
}
</script>

<template>
  <div class="w-full flex-1 p-[20px]">
    <div class="card flex-1">
      <!-- Header Section -->
      <!-- NOTE: var(--rounded-box) from daisyUI card border radius -->
      <FilterNav
        :title="t('gameReceipts.betReceipts')"
        :tabs="receiptTabs"
        :activeTab="activeReceiptTab"
        :statusTabs="statusTabs as Array<{ label: string; value: string }>"
        :activeStatusTab="activeStatusTab"
        :onTabChange="changeReceiptTab"
        :onStatusTabChange="changeStatusTab"
        :onFilterClick="handleFilterClick"
      />

      <!-- Body Section -->
      <div class="card-body bg-white p-0">
        <table class="table table-sm">
          <thead>
            <tr class="border-none bg-bw-100">
              <th>
                <!-- Order -->
              </th>
              <th class="text-[13px] font-[500] text-txt-tit">{{ $t('gameReceipts.betInfo') }}</th>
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
                <template v-if="item.slips.length > 0">
                  <!-- TODO: Change to game name after Sean update WS -->
                  <div class="font-[700]">{{ item.game_id }}</div>

                  <div>{{ item.slips[0].play_id }}</div>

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
      <div class="flex w-full items-center rounded-b-[var(--rounded-box)] bg-main-300 py-[5px]">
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

    <!-- TODO: Pagination -->
  </div>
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
/* Override daisyUI tabs CSS */
.receipt-tab.tabs-bordered {
  & > button.tab {
    border-color: transparent;
    color: theme('colors.bw-200');
    border-bottom-width: 2px;
  }

  & > button.tab.tab-active {
    color: white;
    border-color: theme('colors.main-400');
  }
}

/* Override daisyUI tabs-boxed CSS */
.receipt-tab.tabs-boxed {
  & > button.tab {
    color: theme('colors.txt-base');
    border-radius: 3px;
  }

  & > button.tab.tab-active {
    color: white;
    background-color: theme('colors.main-900');

    &:hover {
      color: white;
    }
  }
}

/* Add these styles for the dropdown */
.dropdown .btn {
  font-size: 13px;
  font-weight: 700;
}

.dropdown-content {
  font-size: 13px;
}
</style>
