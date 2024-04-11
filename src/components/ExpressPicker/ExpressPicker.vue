<script setup lang="ts">
import { QuickSelectionType } from '@/types'
import { useGameStore } from '@/stores'

const { quickSelectBallIndexes } = useGameStore()

const quickSelectionList = Object.keys(QuickSelectionType)

const getQuickSelectClasses = (selectType: QuickSelectionType) => {
  if (selectType === QuickSelectionType.red) {
    return 'text-wave-red'
  } else if (selectType === QuickSelectionType.blue) {
    return 'text-wave-blue'
  } else if (selectType === QuickSelectionType.green) {
    return 'text-wave-green'
  } else {
    return 'text-txt-card-base'
  }
}
</script>
<template>
  <div
    class="flex min-w-[200px] flex-col rounded-bl-[20px] bg-txt-card-base px-[10px] py-[8px] text-white"
  >
    <div class="flex flex-col gap-2 border-b border-[#686868]">
      <div class="flex justify-between">
        <div>{{ $t('expressPicker.fullUnit') }}</div>
        <div>{{ $t('expressPicker.confirmWithEnter') }}</div>
      </div>

      <div class="flex">
        <div>{{ $t('expressPicker.number') }}</div>
        <div>{{ $t('expressPicker.units') }}</div>
      </div>
    </div>

    <hr class="my-2 border-wave-gray" />

    <div>
      <div>{{ $t('expressPicker.quickSelection') }}</div>

      <div class="my-2 grid grid-cols-4 justify-items-center gap-3">
        <div
          v-for="item in quickSelectionList"
          :key="item"
          class="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full bg-[#D7D7D7] text-[14px] font-[500]"
          :class="getQuickSelectClasses(item as QuickSelectionType)"
          @click="quickSelectBallIndexes(item as QuickSelectionType)"
        >
          {{ $t(`expressPicker.${item}`) }}
        </div>
      </div>
    </div>

    <hr class="my-2 border-wave-gray" />

    <div>
      <div>{{ $t('expressPicker.tensDigits') }}</div>

      <!-- TODO: Add click event logic -->
      <div class="my-2 flex gap-2">
        <div
          v-for="item in 5"
          :key="item"
          class="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full bg-[#D7D7D7] text-[14px] font-[500] text-txt-card-base"
        >
          {{ item - 1 }}
        </div>
      </div>
    </div>

    <div>
      <div>{{ $t('expressPicker.singleDigit') }}</div>

      <!-- TODO: Add click event logic -->
      <div class="my-2 grid grid-cols-5 justify-items-center gap-2">
        <div
          v-for="item in 10"
          :key="item"
          class="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full bg-[#D7D7D7] text-[14px] font-[500] text-txt-card-base"
        >
          {{ item - 1 }}
        </div>
      </div>
    </div>

    <hr class="my-2 border-wave-gray" />

    <div class="mb-auto">{{ $t('expressPicker.tensPlusSingleDigits') }}</div>

    <hr class="my-2 border-wave-gray" />

    <div>{{ $t('expressPicker.addUnits') }}</div>
    <div>{{ $t('expressPicker.addUnits') }} Button</div>
  </div>
</template>
