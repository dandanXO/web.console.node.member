<script setup lang="ts">
defineProps<{
  hideClearAll?: boolean
  hidePlaceBet?: boolean
  clearAllClass?: ClassValue
  placeBetClass?: ClassValue
  disablePlaceBet?: boolean
}>()

const emit = defineEmits(['clearAll', 'placeBet'])

const handleClearAll = () => {
  emit('clearAll')
}

const handlePlaceBet = () => {
  emit('placeBet')
}
</script>

<template>
  <div class="flex items-center justify-center gap-[5px]" :class="clearAllClass">
    <button
      v-if="!hideClearAll"
      class="btn h-6 min-h-fit rounded-[100px] border-none bg-[#666] px-[12px] py-[4px] text-[13px] font-[700] leading-tight text-white hover:bg-txt-card-tit"
      :class="clearAllClass"
      @click="handleClearAll"
    >
      {{ $t('numberPickerDashboard.clearAll') }}
    </button>

    <button
      v-if="!hidePlaceBet"
      class="btn btn-primary h-6 min-h-fit rounded-[100px] border-none px-[12px] py-[4px] text-[13px] font-[700] leading-tight text-white"
      :class="placeBetClass"
      :disabled="disablePlaceBet"
      @click="handlePlaceBet"
    >
      {{ $t('numberPickerDashboard.placeBet') }}
    </button>
  </div>
</template>
