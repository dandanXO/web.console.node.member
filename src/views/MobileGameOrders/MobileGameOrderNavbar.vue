<script setup lang="ts">
const currentOrderType = defineModel<number>({
  required: true,
})

const menus = [
  {
    label: 'gameOrders.instantOrders',
    value: 'instantOrders',
  },
  {
    label: 'gameOrders.categorizedOrders',
    value: 'historyOrders',
  },
]

const toggleMenu = () => {
  currentOrderType.value = currentOrderType.value === 0 ? 1 : 0
}
</script>

<template>
  <div class="mt-[10px] flex items-center justify-between px-[10px]">
    <div class="text-[#FFEC87]">
      <span class="font-poppins text-[17px] font-semibold">{{ $t('gameOrders.title') }}</span>
      <span class="font-poppins text-[14px]"> | {{ $t(menus[currentOrderType].label) }}</span>
    </div>
    <div
      @click="toggleMenu"
      class="flex h-[31px] w-[91px] items-center justify-center rounded-full bg-[#686767] px-[10px] py-[5px] text-white"
    >
      <img
        class="h-[15px] w-[15px]"
        src="@/assets/images/mobile/arrow-right-active-icon.svg"
        alt="arrow-right"
      />
      <span class="font-poppins text-[14px] font-semibold">
        {{
          currentOrderType === 0
            ? $t('gameOrders.categorizedOrders')
            : $t('gameOrders.instantOrders')
        }}
      </span>
    </div>
  </div>
</template>
