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
    class="bg-txt-card-base flex min-w-[200px] flex-col rounded-bl-[20px] px-[10px] py-[8px] text-white"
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

    <div>十位數 (頭數)</div>

    <div>個位數 (尾數)</div>

    <hr class="my-2 border-wave-gray" />

    <div class="mb-auto">十位數與個位數相加</div>

    <hr class="my-2 border-wave-gray" />

    <div>加注車數</div>
    <div>加注按鈕</div>
  </div>
</template>
