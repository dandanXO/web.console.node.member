<script setup lang="ts">
import { useQiusePlayStore } from '@/stores'
import { MobileBottomSheet } from '@/components/MobileBottomSheet'

defineProps<{ open: boolean }>()

defineEmits(['confirm'])

const selfPlayStore = useQiusePlayStore()
</script>

<template>
  <MobileBottomSheet :open="open" :overlay="false">
    <div class="align-center flex gap-1.5 bg-bw-200 p-1.5">
      <button
        class="btn h-10 rounded-lg border-none bg-bw-300 px-[15px] py-[10px] font-noto-sans-tc font-bold text-white"
        @click="selfPlayStore.clearSelectedSymbols()"
      >
        {{ $t('mobileSheet.clearSelection') }}
      </button>

      <button
        class="btn h-10 flex-1 rounded-lg border-none bg-main-700 px-[15px] py-[10px] font-noto-sans-tc font-bold text-white"
        @click="$emit('confirm')"
      >
        <div class="flex w-full justify-between">
          <div class="font-bold">
            {{ $t('mobileSheet.selectTotally') }}
            <span class="font-bold text-wave-blue">{{
              selfPlayStore.sortedSelectedSymbols.length
            }}</span>
            {{ $t('mobileSheet.bet') }}
          </div>

          <div class="font-bold">
            {{ $t('mobileSheet.confirmToSubmit') }}
          </div>
        </div>
      </button>
    </div>
  </MobileBottomSheet>
</template>
