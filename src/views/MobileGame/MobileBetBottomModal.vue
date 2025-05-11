<script setup lang="ts">
import { computed } from 'vue'

import { useBetStore, useGameStore } from '@/stores'
import { MobileModal } from '@/components/MobileModal'

const props = defineProps<{ count?: number; amount?: number | string }>()

defineEmits(['clear', 'confirm'])

const open = defineModel<boolean>('open', { required: true })

const gameStore = useGameStore()
const betStore = useBetStore()

const slipCount = computed(() => props.count ?? gameStore.selectedNumbersSet.size) // 預設筆數為選球數

const betAmount = computed(() => props.amount ?? betStore.totalDanmaBetsUnits) // 預設下注金額為選球器總額
</script>

<template>
  <MobileModal type="bottom" class="bet-bottom-modal" v-model="open">
    <template #title>
      {{ gameStore.currentGameSetting?.name }}
      <span class="mx-1 font-bold text-wave-blue">
        {{ gameStore.currentGameSetting?.span?.code }}
      </span>
      {{ $t('gameNav.span') }}
    </template>

    <template #subtitle>
      <!-- 每個玩法顯示不同的副標題 -->
      <slot name="subtitle" />
    </template>

    <div class="flex-1 overflow-y-auto bg-white">
      <slot name="bet-number-list" />

      <!-- 每個玩法呈現不同的下注輸入 -->
      <slot name="bet-input-list" />
    </div>

    <div class="border-t-bw-200 bg-bw-100 p-1">
      <slot name="bet-numpad" />
    </div>

    <div class="flex min-h-8 items-center bg-[#494949] p-1.5 font-arial text-sm">
      <div class="flex items-center gap-1">
        <span class="font-bold text-white">{{ $t('mobileModal.slipCount') }}</span>
        <span class="font-bold text-[#888]">|</span>
        <span class="font-bold text-[#83B4FF]">{{ slipCount }}</span>
      </div>

      <div class="flex-1"></div>

      <div class="flex items-center gap-1">
        <span class="font-bold text-white">{{ $t('mobileModal.betAmount') }}</span>
        <span class="font-bold text-[#888]">|</span>
        <span class="font-bold text-main-400">{{ betAmount }}</span>
      </div>
    </div>

    <template #footer>
      <div class="align-center flex gap-1.5 p-1.5">
        <button
          class="btn h-10 rounded-lg border-none bg-bw-300 px-[15px] py-[10px] font-noto-sans-tc font-bold text-white"
          @click="$emit('clear')"
        >
          {{ $t('mobileModal.clear') }}
        </button>

        <button
          class="btn h-10 flex-1 rounded-lg border-none bg-main-700 px-[15px] py-[10px] font-noto-sans-tc font-bold text-white"
          @click="$emit('confirm')"
        >
          {{ $t('mobileModal.confirmToBet') }}
        </button>
      </div>
    </template>
  </MobileModal>
</template>
