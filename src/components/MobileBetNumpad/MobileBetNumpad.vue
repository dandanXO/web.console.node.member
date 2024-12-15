<script setup lang="ts">
import { computed, ref } from 'vue'
import BigNumber from 'bignumber.js'

import MobileNumpad from './MobileNumpad.vue'
import MobileChips from './MobileChips.vue'

const props = withDefaults(
  defineProps<{
    min?: number | string
    max?: number | string
    focused: boolean
    externalValue: string
  }>(),
  {
    min: 0,
    max: 10000,
  },
)

const emit = defineEmits<{
  (e: 'update', value: string): void
  (e: 'input-focus'): void
  (e: 'input-click'): void
}>()

const placeholder = computed(() => `${props.min} - ${props.max}`)

const internalValue = ref('') // 下注金額，只會在內部改變

const displayValue = computed(() => (internalValue.value !== '0' ? internalValue.value : ''))

const currentValue = computed(() => (props.focused ? internalValue.value : props.externalValue))

const validateMinMax = (newValue: string) => {
  const v = new BigNumber(newValue)
  if (v.isLessThan(props.min)) {
    return new BigNumber(props.min).toString()
  } else if (v.isGreaterThan(props.max)) {
    return new BigNumber(props.max).toString()
  } else {
    const v = new BigNumber(newValue).toString()
    return v === 'NaN' ? '' : v
  }
}

const update = (newValue: string) => {
  const v = validateMinMax(newValue)
  if (props.focused) internalValue.value = v // 在focus狀態下才會更新內部值
  emit('update', v) // 向外傳值
}

const handleChipClick = (chipValue: number) => {
  const v = new BigNumber(currentValue.value || 0).plus(chipValue).toString()
  update(v)
}

defineExpose({
  clear() {
    internalValue.value = ''
  },
})
</script>

<template>
  <div class="flex flex-col gap-2.5 px-2.5 py-1">
    <div class="flex h-11 items-center gap-[5px]">
      <div class="font-arial font-arial text-[15px] text-txt-card-tit">
        {{ $t('numberPicker.betAmount') }}
      </div>

      <input
        readonly
        type="number"
        class="input input-sm w-[100px] rounded-[3px] border-bw-200 px-2.5 py-2 font-arial text-sm text-txt-base placeholder:text-txt-base/70 focus:border-bw-200 focus:outline-none disabled:border-none disabled:bg-bw-300"
        :class="{ 'font-bold': !!displayValue, '!border-wave-blue': focused }"
        :value="displayValue"
        :placeholder="placeholder"
        @focus="$emit('input-focus')"
        @click="$emit('input-click')"
      />
    </div>

    <MobileNumpad :model-value="currentValue" @update:model-value="update" />

    <MobileChips @chip:click="handleChipClick" />
  </div>
</template>
