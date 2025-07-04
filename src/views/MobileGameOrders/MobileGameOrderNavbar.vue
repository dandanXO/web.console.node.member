<script setup lang="ts">
import { computed } from 'vue'

const currentOrderType = defineModel<number>({
  required: true,
})

const menus = [
  {
    label: 'gameOrders.instantOrders',
    value: 0,
  },
  {
    label: 'gameOrders.categorizedOrders',
    value: 1,
  },
]

const labelToSwitch = computed(() => {
  return menus.find((menu) => menu.value !== currentOrderType.value)?.label || ''
})

const currentLabel = computed(() => {
  return menus.find((menu) => menu.value === currentOrderType.value)?.label || ''
})

const toggleMenu = () => {
  currentOrderType.value = currentOrderType.value === 0 ? 1 : 0
}
</script>

<template>
  <div class="mt-[10px] flex items-center justify-between px-[10px]">
    <div class="text-[#FFEC87]">
      <span class="font-poppins text-[17px] font-semibold">{{ $t('gameOrders.title') }}</span>
      <span class="font-poppins text-[14px]"> | {{ $t(currentLabel) }}</span>
    </div>
    <!-- TODO: 隱藏分類項目, 等待實作完成後再顯示 -->
    <div
      v-show="false"
      @click="toggleMenu"
      class="flex h-[31px] w-[91px] items-center justify-center rounded-full bg-[#686767] px-[10px] py-[5px] text-white"
    >
      <img
        class="h-[15px] w-[15px]"
        src="@/assets/images/mobile/arrow-right-active-icon.svg"
        alt="arrow-right"
      />
      <span class="font-poppins text-[14px] font-semibold"> {{ $t(labelToSwitch) }} </span>
    </div>
  </div>
</template>
