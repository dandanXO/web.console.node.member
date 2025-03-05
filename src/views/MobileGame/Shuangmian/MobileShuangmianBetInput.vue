<script setup lang="ts">
interface Props {
  symbol: string
  focused: boolean
  rate: string
  betUnits: number
}

defineProps<Props>()

defineEmits(['input-focus', 'input-click'])
</script>

<template>
  <div class="flex h-9 items-center gap-[5px] p-[5px]">
    <div class="flex items-center gap-[3px] p-[5px] font-arial text-base">
      <span class="font-bold text-wave-blue">
        {{ $t(`shuangmian.${symbol}`) }}
      </span>

      <span class="text-txt-card-base">@</span>

      <span class="text-wave-red">
        {{ rate }}
      </span>
    </div>

    <input
      readonly
      type="number"
      placeholder="0"
      class="input input-sm min-w-0 flex-1 rounded-[3px] border-bw-200 px-2.5 py-2 font-arial text-sm text-txt-base placeholder:text-txt-base/70 focus:border-bw-200 focus:outline-none disabled:border-none disabled:bg-bw-300"
      :class="{ 'font-bold': !!betUnits, '!border-wave-blue': focused }"
      :value="betUnits"
      @focus="$emit('input-focus')"
      @click="$emit('input-click')"
    />
  </div>
</template>
