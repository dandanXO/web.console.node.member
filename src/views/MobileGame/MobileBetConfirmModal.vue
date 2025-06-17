<script setup lang="ts">
import { ref } from 'vue'

import { useBetStore, usePlayStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import { MobileModal } from '@/components/MobileModal'
import { isShuangmianPlayType, isTaihaoTewei3 } from '@/utils/play'
import type { DetailPlayType } from '@/types/play'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

defineEmits<{ (e: 'cancel'): void; (e: 'confirm'): void }>()

const open = ref(false)

const playStore = usePlayStore()
const betStore = useBetStore()

const showModal = () => {
  open.value = true
}

const close = () => {
  open.value = false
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

    <div class="min-h-0 flex-1 overflow-y-auto bg-white p-5">
      <div v-show="betStore.testBetConfirmSlips[0]?.slipInfo" class="grid grid-cols-2">
        <div
          v-for="slip in betStore.testBetConfirmSlips[0]?.slipInfo"
          class="flex h-9 items-center gap-[5px] p-[5px]"
          :key="slip.number"
        >
          <div class="flex items-center gap-[3px] p-[5px] font-arial text-base">
            <span
              v-if="isTaihaoTewei3(playStore.currentMainPlayId)"
              class="font-bold text-wave-blue"
            >
              {{ slip.symbol }}
            </span>
            <span
              v-else-if="isShuangmianPlayType(slip.play_id as DetailPlayType)"
              class="text-[15px] font-[700] text-wave-blue"
            >
              {{ $t(`shuangmian.${slip.symbol}`) }}
            </span>
            <span v-else class="font-bold text-wave-blue">
              {{ slip.number ? padLeadingZero(slip.number, 2) : '' }}
            </span>

            <span class="text-txt-card-base">@</span>

            <span class="text-wave-red">
              {{ toFixedWithoutTrailingZero(slip.reward_rate, 2) }}
            </span>
          </div>

          <span class="font-arial font-bold text-txt-base">{{ slip.amount }}</span>
        </div>
      </div>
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
  </MobileModal>
</template>
