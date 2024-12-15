<script setup lang="ts">
import { useGameStore } from '@/stores'
import { MobileBottomSheet } from '@/components/MobileBottomSheet'

defineProps<{ open: boolean }>()

defineEmits(['confirm'])

const gameStore = useGameStore()
</script>

<template>
  <MobileBottomSheet :open="open">
    <div class="align-center flex gap-1.5 bg-bw-200 p-1.5">
      <button
        class="btn h-10 rounded-lg border-none px-[15px] py-[10px] font-noto-sans-tc font-bold"
        :class="{
          'bg-bw-300 text-white': gameStore.selectedPillarNumbers.length > 0,
          'bg-txt-attention-disable text-[#CCCCCC]': gameStore.selectedPillarNumbers.length === 0,
        }"
        @click="gameStore.clearAllPillarsNumbers()"
      >
        {{ $t('mobileSheet.clearSelection') }}
      </button>

      <button
        v-if="gameStore.selectedPillarNumbers.length > 0"
        class="btn h-10 flex-1 rounded-lg border-none bg-main-700 px-[15px] py-[10px] font-noto-sans-tc font-bold text-white"
        @click="$emit('confirm')"
      >
        <div class="flex w-full justify-between">
          <div class="font-bold">
            {{ $t('mobileSheet.selectTotally') }}
            <span class="font-bold text-wave-blue">
              {{ gameStore.selectedPillarNumbers.length }}
            </span>
            {{ $t('mobileSheet.ball') }}
          </div>

          <div class="font-bold">
            {{ $t('mobileSheet.confirmToSubmit') }}
          </div>
        </div>
      </button>
    </div>
  </MobileBottomSheet>
</template>
