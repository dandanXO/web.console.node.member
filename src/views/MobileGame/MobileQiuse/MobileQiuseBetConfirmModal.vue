<script setup lang="ts">
import { ref } from 'vue'

import { useBetStore } from '@/stores'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'
import { MobileModal } from '@/components/MobileModal'

defineEmits<{ (e: 'cancel'): void; (e: 'confirm'): void }>()

const open = ref(false)

const betStore = useBetStore()

const showModal = () => {
  open.value = true
}

const close = () => {
  open.value = false
}

const getSlipTextColor = (slip: {
  reward_rate: string
  amount: string
  serial?: string
  symbol?: string
}) => {
  const colorSymbol = slip.symbol?.split('_')[0] || 'R'
  const colorMap = {
    ['R']: 'text-wave-red',
    ['B']: 'text-wave-blue',
    ['G']: 'text-wave-green',
  }
  return colorMap[colorSymbol as keyof typeof colorMap]
}

defineExpose({ showModal, close })
</script>

<template>
  <MobileModal
    ref="modal"
    confirm-locale-key="confirmToBet"
    v-model="open"
    :show-confirm-loading="betStore.isConfirmBetLoading"
    @cancel="$emit('cancel')"
    @confirm="$emit('confirm')"
    @after-close="$emit('cancel')"
  >
    <template #title>
      <slot name="title" />
    </template>

    <template #subtitle>
      <slot name="subtitle" />
    </template>

    <div class="max-h-[calc(85dvh-105px)] overflow-y-auto">
      <div
        v-for="slip in betStore.testBetConfirmSlips"
        :key="slip.play_id"
        class="mb-[15px] mt-[30px] flex flex-col"
      >
        <div class="grid w-full grid-cols-2 content-between items-center justify-between">
          <div
            v-for="info in slip.slipInfo"
            :key="info.number"
            class="flex items-center gap-[5px] p-[5px]"
          >
            <span :class="[getSlipTextColor(info), 'text-[15px] font-[700]']">{{
              $t(`qiuse.${info.symbol}`)
            }}</span>
            <span>@</span>
            <span class="text-[15px] font-[400] text-wave-red">{{
              toFixedWithoutTrailingZero(info.reward_rate, 2)
            }}</span>
            <span class="text-[14px] font-[700] text-txt-base">${{ info.amount }}</span>
          </div>
        </div>

        <div
          v-show="
            slip.play_id !==
            betStore.testBetConfirmSlips[betStore.testBetConfirmSlips.length - 1].play_id
          "
          class="divider my-[5px] before:h-[1px] before:bg-[#E8E8E8] after:h-[1px] after:bg-[#E8E8E8]"
        ></div>
      </div>

      <div class="flex min-h-8 items-center bg-[#494949] p-1.5 font-arial text-sm">
        <div class="flex items-center gap-1">
          <span class="font-bold text-white">{{ $t('mobileModal.slipCount') }}</span>
          <span class="font-bold text-[#888]">|</span>
          <span class="font-bold text-[#83B4FF]">{{ betStore.testBetConfirmTotalSlips }}</span>
        </div>

        <div class="flex-1"></div>

        <div class="flex items-center gap-1">
          <span class="font-bold text-white">{{ $t('mobileModal.betAmount') }}</span>
          <span class="font-bold text-[#888]">|</span>
          <span class="font-bold text-main-400">{{ betStore.testBetConfirmTotalAmount }}</span>
        </div>
      </div>
    </div>
  </MobileModal>
</template>
