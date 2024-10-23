<script setup lang="ts">
const props = defineProps<{
  onClearAll: () => void
  onPlaceBet: () => void
}>()

const handleClearAll = () => {
  props.onClearAll()
}

const handlePlaceBet = () => {
  props.onPlaceBet()
}
</script>

<template>
  <div class="flex items-center justify-center gap-[5px]">
    <button
      class="btn h-6 min-h-fit rounded-[100px] border-none bg-[#666] px-[12px] py-[4px] text-[13px] font-[700] text-white hover:bg-txt-card-tit"
      @click="handleClearAll"
    >
      {{ $t('numberPickerDashboard.clearAll') }}
    </button>

    <button
      class="btn btn-primary h-6 min-h-fit rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
      @click="handlePlaceBet"
    >
      {{ $t('numberPickerDashboard.placeBet') }}
    </button>
  </div>
</template>
