<script setup lang="ts">
import dayjs from 'dayjs'

import { SpanStatus } from '@/types'
import { useGameStore } from '@/stores'

import CollapsibleSlips from './CollapsibleSlips.vue'

const gameStore = useGameStore()

const mockSummary = {
  betAmount: 35,
  return: '0.00',
  result: '0.00',
}
</script>

<template>
  <div class="flex-col">
    <div class="flex items-center justify-between bg-[#7E7E7E] px-[15px] py-[10px]">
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
            v-for="(order, index) in gameStore.gameOrders"
            :key="order.id"
            class="border-bw-100 hover:bg-txt-attention-lightest"
          >
            <th class="w-[60px]">{{ index + 1 }}</th>

            <!-- 注單訊息 -->
            <!-- NOTE: Set width to 1px for shrinking the cell to min-content (ref: https://stackoverflow.com/a/43615091) -->
            <th class="text-txt-cardBase w-[260px] text-nowrap pr-[60px] text-[13px] font-[500]">
              <div>
                {{ $t('gameOrders.bet') }}:
                {{ dayjs(order.slips[0]?.created_at || '').format('MM-DD HH:mm:ss') }}
              </div>
              <div>
                {{ $t('gameOrders.payout') }}:
                <span
                  :class="
                    order.status !== SpanStatus.closedAndRedeemed
                      ? 'text-txt-attention'
                      : 'text-wave-green'
                  "
                >
                  {{
                    order.status !== SpanStatus.closedAndRedeemed
                      ? $t('gameOrders.unsettled')
                      : $t('gameOrders.settled')
                  }}
                </span>
              </div>
              <div>{{ $t('gameOrders.orderNumber') }}: {{ order.id }}</div>
            </th>

            <!-- 投注內容 -->
            <th class="w-[290px] text-[13px] font-[500] text-txt-tit">
              <template v-if="order.slips.length > 0">
                <div class="text-txt-cardBase font-[500]">
                  {{ $t(`games.${order.game?.id}`) }}
                </div>
                <div class="text-txt-cardBase font-[500]">
                  {{ $t(`play.${order.slips[0].play_id}`) }}
                </div>

                <CollapsibleSlips :order="order" />
              </template>
            </th>
            <th class="w-[150px] text-[13px] font-[700] text-wave-blue">{{ order.amount }}</th>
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
