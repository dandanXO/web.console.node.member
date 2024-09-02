<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import { useGameStore } from '@/stores'
import { SpanStatus } from '@/types'

const gameStore = useGameStore()
const { t } = useI18n()

const activeReceiptTab = ref(t('gameReceipts.recentReceipts'))
const activeStatusTab = ref<'ALL' | SpanStatus.created | SpanStatus.closedAndRedeemed>('ALL')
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

const mockList = [
  {
    date: '08-26 14:26:46',
    status: 1,
    id: '8263472890904385029',
    gameId: 'LOTTO649',
    slips: [
      {
        id: '1',
        span_id: '1',
        number: '1',
        unit: '1',
        reward_rate: '7.98',
      },
      {
        id: '2',
        span_id: '1',
        number: '2',
        unit: '1',
        reward_rate: '7.98',
      },
    ],
    amount: 7500,
    retain_amount: 1000,
    winable: 2500,
    result: 1,
    return: 1000,
  },
  {
    date: '08-26 14:26:46',
    status: 1,
    id: '8263472890904385029',
    gameId: 'LOTTO649',
    slips: [
      {
        id: '1',
        span_id: '1',
        number: '1',
        unit: '1',
        reward_rate: '7.98',
      },
      {
        id: '2',
        span_id: '1',
        number: '2',
        unit: '1',
        reward_rate: '7.98',
      },
    ],
    amount: 7500,
    retain_amount: 1000,
    winable: 2500,
    result: 1,
    return: 1000,
  },
]

const receiptTabs = [
  t('gameReceipts.recentReceipts'),
  t('gameReceipts.categorizedReceipts'),
  t('gameReceipts.historyReceipts'),
]
const statusTabs: {
  label: string
  status: 'ALL' | SpanStatus.created | SpanStatus.closedAndRedeemed
}[] = [
  {
    label: t('gameReceipts.showAll'),
    status: 'ALL',
  },
  {
    label: t('gameReceipts.settled'),
    status: SpanStatus.closedAndRedeemed,
  },
  {
    label: t('gameReceipts.unsettled'),
    status: SpanStatus.created,
  },
]

const changeReceiptTab = (tab: string) => {
  activeReceiptTab.value = tab
}

const changeStatusTab = (tab: 'ALL' | SpanStatus.created | SpanStatus.closedAndRedeemed) => {
  activeStatusTab.value = tab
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
      <div
        class="flex w-full items-center rounded-t-[var(--rounded-box)] bg-bw-800 px-[15px] py-[8px]"
      >
        <div class="flex flex-1 items-center gap-[8px]">
          <div class="receipt-tab tabs-m tabs-bordered flex items-center gap-[10px]" role="tablist">
            <button
              v-for="tab in receiptTabs"
              :key="tab"
              role="tab"
              class="tab text-[13px] font-[700]"
              :class="{ 'tab-active': activeReceiptTab === tab }"
              @click="changeReceiptTab(tab)"
            >
              {{ tab }}
            </button>
          </div>

          <div
            class="receipt-tab tabs-m tabs-boxed tabs ml-auto flex h-[30px] items-center gap-0 rounded-[3px] bg-bw-100 p-[1px]"
            role="tablist"
          >
            <button
              v-for="tab in statusTabs"
              :key="tab.status"
              role="tab"
              class="tab h-full min-w-[85px] text-[13px] font-[700]"
              :class="{ 'tab-active': activeStatusTab === tab.status }"
              @click="changeStatusTab(tab.status)"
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
                <a @click="changePageSize(option)">
                  {{ option }}{{ t('gameReceipts.pageSize') }}
                </a>
              </li>
            </ul>
          </div>

          <button
            class="btn h-[30px] min-h-0 rounded-[3px] border-none bg-main-700 text-[13px] font-[700] text-white hover:bg-main-900"
          >
            {{ t('gameReceipts.filter') }}
          </button>
        </div>
      </div>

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
                <!-- TODO: Change to game name after Sean update WS -->
                <div class="font-[700]">{{ item.game_id }}</div>

                <div>{{ item.slips[0].play_id }}</div>

                <!-- TODO: Make into SFC for folding UI -->
                <div class="flex flex-col">
                  <div
                    v-for="slip in item.slips"
                    :key="slip.id"
                    class="inline-grid grid-cols-[repeat(4,min-content)] gap-[3px]"
                  >
                    <span class="min-w-[20px] text-[15px] font-[500] text-wave-blue">
                      {{ slip.data.number }}
                    </span>
                    <span class="">@</span>
                    <!-- TODO: Change to retention or reward rate after Sean update WS -->
                    <span class="text-[15px] font-[500] text-wave-red">7.98</span>
                    <span class="text-[14px] font-[500] text-txt-base">
                      ${{ slip.data.amount }}
                    </span>
                  </div>
                </div>

                <!-- 遊戲名稱 -->
                <!-- 玩法 -->
                <!-- Slips -->
                <!-- Slips 過長展開按鈕 -->
                <!-- 共幾注 -->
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
  mask: url('/src/assets/images/arrow-down-icon.svg');
  mask-size: cover;
  mask-position: center;
  background-color: #848484;
}
.delete-icon {
  mask: url('/src/assets/images/delete-bet-icon.svg');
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
