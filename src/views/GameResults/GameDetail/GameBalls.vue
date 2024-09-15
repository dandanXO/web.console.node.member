<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { getBallColorByNumber, getZodiacByNumber } from '@/utils/game'
import { padLeadingZero } from '@/utils/numbers'
interface Props {
  result: {
    general: number[]
    special: number[] // 特碼只有一個號碼, 後端為了彈性所以用陣列包起來
  }
}

const { t } = useI18n()

defineProps<Props>()
</script>

<template>
  <div class="flex">
    <div class="ball-general">
      <div v-for="ball in result.general" :key="ball" class="mr-2.5 flex flex-col items-center">
        <div
          :class="[
            'ball font-[arial] text-[20px] font-bold text-white',
            `bg-wave-${getBallColorByNumber(ball)}`,
          ]"
        >
          {{ padLeadingZero(ball, 2) }}
        </div>
        <div class="zodiac mt-1 text-[12px] text-txt-base">
          {{ t(`zodiac.${getZodiacByNumber(ball)}`) }}
        </div>
      </div>
    </div>
    <div class="ball-special">
      <div v-for="ball in result.special" :key="ball" class="mr-2.5 flex flex-col items-center">
        <div
          :class="[
            'ball font-[arial] text-[20px] font-bold text-white',
            `bg-wave-${getBallColorByNumber(ball)}`,
          ]"
        >
          {{ padLeadingZero(ball, 2) }}
        </div>
        <div class="zodiac mt-1 text-[12px] text-txt-base">
          {{ t(`zodiac.${getZodiacByNumber(ball)}`) }}
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ball {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 35px;
  border-radius: 50%;
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.25);
}

.ball-general {
  display: flex;
  border-right: 1px solid theme('colors.bw-200');
  margin-right: 10px;
}
</style>
ㄌ
