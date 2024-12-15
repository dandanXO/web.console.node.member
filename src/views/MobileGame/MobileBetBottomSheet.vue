<script setup lang="ts">
import { useGameStore } from '@/stores'
import { MobileBottomSheet } from '@/components/MobileBottomSheet'

withDefaults(
  defineProps<{
    open: boolean
    numberCount?: number
    disableClear?: boolean
    showConfirm?: boolean
    confirmText?: string
  }>(),
  { showConfirm: true },
)

defineEmits(['clear', 'confirm'])

const gameStore = useGameStore()
</script>

<template>
  <MobileBottomSheet open>
    <!-- 固定顯示的內容：如星碰的賠率切換 -->
    <slot name="prepend-show" />

    <div v-show="open" class="align-center flex gap-1.5 bg-bw-200 p-1.5">
      <button
        class="btn h-10 min-h-0 rounded-lg border-none px-[15px] py-[10px] font-noto-sans-tc font-bold"
        :class="{
          'bg-bw-300 text-white': !disableClear,
          'bg-txt-attention-disable text-[#CCCCCC]': disableClear,
        }"
        @click="gameStore.clearSelectedNumbers(), $emit('clear')"
      >
        {{ $t('mobileSheet.clearSelection') }}
      </button>

      <button
        v-if="showConfirm"
        class="btn h-10 min-h-0 flex-1 rounded-lg border-none bg-main-700 px-[15px] py-[10px] font-noto-sans-tc font-bold text-white"
        @click="$emit('confirm')"
      >
        <div class="flex w-full justify-between">
          <div class="font-bold">
            {{ $t('mobileSheet.selectTotally') }}
            <span class="font-bold text-wave-blue">{{
              numberCount ?? gameStore.selectedNumbersSet.size
            }}</span>
            {{ $t('mobileSheet.ball') }}
          </div>

          <div class="font-bold">
            {{ confirmText ?? $t('mobileSheet.confirmToSubmit') }}
          </div>
        </div>
      </button>
    </div>
  </MobileBottomSheet>
</template>
