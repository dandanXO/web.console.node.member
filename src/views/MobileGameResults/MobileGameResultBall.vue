<script setup lang="ts">
import { useAppStore } from '@/stores'
import { getBallColorByNumber } from '@/utils/game'
import { padLeadingZero } from '@/utils/numbers'

const appStore = useAppStore()

defineProps<{
  ball: string | null
  showBottomMargin?: boolean
}>()

const getBallBorderClass = (ball: string) => {
  const color = getBallColorByNumber(parseInt(ball, 10))

  switch (color) {
    case 'blue':
      return 'border-[#4A9BF9]'
    case 'red':
      return 'border-[#FF7171]'
    case 'green':
      return 'border-[#60B39F]'
  }

  return ''
}
</script>

<template>
  <div class="flex flex-col items-center">
    <div
      v-if="ball"
      :class="[
        'flex h-[20px] w-[21px] items-center justify-center rounded-full border px-[1px] py-[3px] font-arial-black text-[12px] font-[900] text-white',
        `bg-wave-${getBallColorByNumber(parseInt(ball, 10))}`,
        getBallBorderClass(ball),
      ]"
    >
      {{ padLeadingZero(ball, 2) }}
    </div>
    <div
      v-else
      :class="{
        'mb-[20px]': showBottomMargin,
      }"
      class="flex h-[21px] w-[21px] items-center justify-center rounded-full bg-bw-600"
    >
      <img
        src="@/assets/images/question-mark-icon.svg"
        alt="question-mark"
        class="h-[15px] w-[15px]"
      />
    </div>
    <div v-if="ball" class="font-noto-sans-tc text-[12px] font-[400] text-white">
      {{ $t(`zodiac.${appStore.getZodiacByNumber(parseInt(ball, 10))}`) }}
    </div>
  </div>
</template>
