<script setup lang="ts">
import dayjs from 'dayjs'

const props = defineProps<{
  summary: {
    betAmount: number
    return: string
    result: string
  }
  currentDetail: {
    date: string
    weekDay: number
    betAmount: number
    return: string
    result: string
  } | null
}>()
</script>

<template>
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
        {{ props.summary.betAmount }}
      </div>
    </div>
    <div class="flex flex-1 items-center justify-center">
      <div class="mr-[15px] font-noto-sans-tc text-[11px] font-[500] text-white">
        {{ $t('gameOrders.return') }}
      </div>
      <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
        {{ props.summary.return }}
      </div>
    </div>
    <div class="flex flex-1 items-center justify-center">
      <div class="mr-[15px] font-noto-sans-tc text-[11px] font-[500] text-white">
        {{ $t('gameOrders.result') }}
      </div>
      <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
        {{ props.summary.result }}
      </div>
    </div>
  </div>
  <div v-else class="flex items-center justify-between bg-[#7E7E7E] px-[15px] py-[10px]">
    <div class="flex-1 text-left">
      <div class="font-noto-sans-tc text-[14px] font-[700] text-white">
        {{ dayjs(props.currentDetail?.date).format('MM-DD') }}
        {{ $t(`gameOrders.weekDay${props.currentDetail?.weekDay}`) }} |
        {{ $t('gameOrders.sum') }}
      </div>
    </div>
    <div class="flex flex-1 items-center justify-center">
      <div class="mr-[15px] font-noto-sans-tc text-[11px] font-[500] text-white">
        {{ $t('gameOrders.betAmount') }}
      </div>
      <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
        {{ props.currentDetail?.betAmount }}
      </div>
    </div>
    <div class="flex flex-1 items-center justify-center">
      <div class="mr-[15px] font-noto-sans-tc text-[11px] font-[500] text-white">
        {{ $t('gameOrders.return') }}
      </div>
      <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
        {{ props.currentDetail?.return }}
      </div>
    </div>
    <div class="flex flex-1 items-center justify-center">
      <div class="mr-[15px] font-noto-sans-tc text-[11px] font-[500] text-white">
        {{ $t('gameOrders.result') }}
      </div>
      <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
        {{ props.currentDetail?.result }}
      </div>
    </div>
  </div>
</template>
