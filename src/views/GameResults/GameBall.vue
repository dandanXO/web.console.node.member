<script setup lang="ts">
import { getBallColorByNumber } from '@/utils/game'
import { padLeadingZero } from '@/utils/numbers'
import { useAppStore } from '@/stores'

const appStore = useAppStore()

defineProps<{
  number: string
}>()
</script>

<template>
  <div class="flex flex-col items-center px-[5px]">
    <div
      v-if="number"
      :class="[
        'flex h-[24px] w-[24px] items-center justify-center rounded-full font-montserrat text-[15px] font-bold text-white',
        `bg-wave-${getBallColorByNumber(parseInt(number, 10))}`,
      ]"
    >
      {{ padLeadingZero(number, 2) }}
    </div>
    <div v-else class="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-bw-600">
      <img
        class="h-[18px] w-[18px]"
        src="@/assets/images/question-mark-icon.svg"
        alt="question-mark"
      />
    </div>
    <div v-if="number" class="font-noto-sans-tc text-[12px] text-txt-card-tit">
      {{ $t(`zodiac.${appStore.getZodiacByNumber(parseInt(number, 10))}`) }}
    </div>
  </div>
</template>
