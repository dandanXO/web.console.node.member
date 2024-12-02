<script setup lang="ts">
import { ref } from 'vue'

import { useGameStore } from '@/stores'
import { SpanStatus } from '@/types'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const gameStore = useGameStore()

const activeRowId = ref<string | undefined>(undefined)

const handleRowClick = (index: string | undefined) => {
  if (activeRowId.value === index) {
    activeRowId.value = undefined
  } else {
    activeRowId.value = index
  }
}

const parseOrderData = (data: string | undefined) => {
  return JSON.parse(data ?? 'null')
}

const getOrderStatusText = (status: number) => {
  switch (status) {
    case SpanStatus.created:
      return t('gameOrders.unsettled')
    case SpanStatus.closedAndRedeemed:
      return t('gameOrders.settled')
    default:
      return ''
  }
}
</script>

<template>
  <div class="px-[5px] py-[10px]">
    <!-- Summary -->
    <div class="rounded-[8px] border border-[rgb(100,100,100)] bg-bw-800">
      <div class="flex items-center justify-start bg-black/20 pb-[7px] pl-[8px] pt-[10px]">
        <span class="font-noto-sans-tc text-[12px] text-white">合計</span>
      </div>
      <div class="flex items-center justify-between bg-black/20 px-[8px] pb-[11px]">
        <div class="flex flex-1 items-center justify-start">
          <span class="pr-[5px] text-[11px] font-[500] text-white"
            >{{ $t('gameOrders.betAmount') }}
          </span>
          <span class="font-roboto text-[12px] font-[500] text-[#FFEC87]">1000</span>
        </div>
        <div class="flex flex-1 items-center justify-center">
          <span class="pr-[5px] text-[11px] font-[500] text-white"
            >{{ $t('gameOrders.potentialWin') }}
          </span>
          <span class="font-roboto text-[12px] font-[500] text-white">1000</span>
        </div>
        <div class="flex flex-1 items-center justify-end">
          <span class="pr-[5px] text-[11px] font-[500] text-white"
            >{{ $t('gameOrders.return') }}
          </span>
          <span class="text-txt-plateB font-roboto text-[12px] font-[500]">0.00</span>
        </div>
        <div class="flex flex-1 items-center justify-end">
          <span class="pr-[5px] text-[11px] font-[500] text-white"
            >{{ $t('gameOrders.result') }}
          </span>
          <span class="text-txt-plateB font-roboto text-[12px] font-[500]">0.00</span>
        </div>
      </div>
      <!-- 投注列表 header -->
      <div
        class="border-3 px[3px] flex border-b border-[#FFEC87] bg-[#646464] py-[6px] font-noto-sans-tc"
      >
        <div class="w-[24px] px-[5px]"></div>
        <div class="flex-1 shrink-0 px-[5px] text-left text-[12px] text-white">
          {{ $t('gameOrders.betAmount') }}
        </div>
        <div class="min-w-[70px] flex-1 shrink-0 basis-0 text-center text-[12px] text-white">
          {{ $t('gameOrders.balanceAfterBet') }}
        </div>
        <div class="flex-1 shrink-0 px-[5px] text-right text-[12px] text-white">
          {{ $t('gameOrders.potentialWin') }}
        </div>
        <div class="flex-1 shrink-0 px-[5px] text-right text-[12px] text-white">
          {{ $t('gameOrders.return') }}
        </div>
        <div class="flex-1 shrink-0 px-[5px] text-right text-[12px] text-white">
          {{ $t('gameOrders.result') }}
        </div>
      </div>
      <!-- 投注列表 body -->
      <div class="flex flex-col bg-[#494949] font-roboto text-[12px] text-white">
        <template v-for="(order, index) in gameStore.gameOrders" :key="order.id">
          <div
            :class="{ 'border-b-0 bg-[#202020]': order.id === activeRowId }"
            class="flex items-center justify-between border-b border-[#646464] bg-black/20 px-[3px] py-[8px]"
            @click="handleRowClick(order.id)"
          >
            <div class="w-[24px] px-[5px] text-bw-300">{{ index + 1 }}</div>

            <div class="flex-1 shrink-0 px-[3px] text-bw-100">
              <div class="flex items-center justify-between">
                <div class="font-roboto font-bold">
                  {{ parseOrderData(order.data)?.span_id }}
                </div>
                <div class="text-wave-red">
                  {{ order.status === 1 ? $t('gameOrders.unsettled') : '' }}
                </div>
              </div>
              <div class="flex">
                <div class="flex-1 shrink-0 text-left text-[#FFEC87]">
                  {{ order.amount }}
                </div>

                <div class="min-w-[70px] flex-1 shrink-0 basis-0 text-right text-bw-100">
                  {{ order.balance_after_created }}
                </div>
                <div class="flex-1 shrink-0 pl-[10px] text-right text-bw-100">1000</div>
                <div class="text-txt-plateB flex-1 shrink-0 pl-[10px] text-right font-roboto">
                  0.00
                </div>
                <div class="text-txt-plateB flex-1 shrink-0 pl-[10px] text-right font-roboto">
                  0.00
                </div>
              </div>
            </div>
          </div>
          <div v-show="activeRowId === order?.id" class="bg-[#262626] py-[8px] pl-[27px] pr-[8px]">
            <div class="flex flex-col">
              <div class="flex justify-between py-[5px]">
                <div class="font-noto-sans-tc text-[12px] text-white">
                  {{ $t(`games.${parseOrderData(order.data)?.game_id}`) }}

                  <span class="font-roboto font-[700] text-[#FFF7CD]">
                    {{ parseOrderData(order.data)?.span_id }}
                    {{ $t('gameOrders.period') }}
                  </span>
                </div>
                <div class="font-roboto text-[11px] text-bw-300">08-26 14:26:46</div>
              </div>

              <div class="flex-1 shrink-0 px-[3px] text-bw-100">
                <div class="flex justify-start">
                  {{ $t(`play.${parseOrderData(order.data)?.slips[0]?.play_id}`) }}
                </div>
                <div
                  v-for="(slip, slipIndex) in parseOrderData(order.data)?.slips"
                  :key="slipIndex"
                  class="flex items-center justify-between"
                >
                  <!-- TODO: WS is missing odds -->
                  <div class="font-roboto text-[12px] font-semibold">
                    <span class="text-txt-plateB"> {{ slip.data?.number }}</span>
                    @ <span class="text-wave-red"> {{ slip.data?.odds || '0.78' }}</span>
                    <span class="text-txt-plateB"> ${{ slip.data?.amount }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
