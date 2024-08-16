<script setup lang="ts">
import { useGameStore } from '@/stores'
import ShuangmianNumberPicker from './ShuangmianNumberPicker.vue'

const gameStore = useGameStore()

const handleClearNumberPickers = () => {
  gameStore.resetNumberPickers()
}
</script>
<template>
  <div class="flex min-w-[200px] flex-col font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        <template v-if="gameStore.currentPlayId === 'QUANCHE'">
          {{ $t('shuangmianDashboard.quancheTitle') }}
        </template>
        <template v-if="gameStore.currentPlayId === 'TEMA'">
          {{ $t('shuangmianDashboard.temaTitle') }}
        </template>
      </div>
    </div>

    <!-- Inputs -->
    <div class="flex flex-1 flex-col bg-white py-[10px]">
      <template v-if="gameStore.currentPlayId === 'QUANCHE'">
        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.quancheBiggerThan')"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.quancheSmallerThan')"
        />
      </template>

      <template v-if="gameStore.currentPlayId === 'TEMA'">
        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.temaBiggerThan')"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.temaSmallerThan')"
        />

        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.sumBig')"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.sumSmall')"
        />

        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.sumOdd')"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.sumEven')"
        />
      </template>

      <ShuangmianNumberPicker
        title-color="wave-red"
        :title-text="$t('shuangmianDashboard.oddNumber')"
      />

      <ShuangmianNumberPicker
        title-color="wave-blue"
        :title-text="$t('shuangmianDashboard.evenNumber')"
      />
    </div>

    <!-- Buttons -->
    <div
      class="flex items-center justify-center gap-[5px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <button
        class="btn h-fit min-h-fit rounded-[100px] border-none bg-txt-card-base px-[12px] py-[4px] text-[13px] font-[700] text-white hover:bg-gray-500"
        @click="handleClearNumberPickers"
      >
        {{ $t('shuangmianDashboard.clearAll') }}
      </button>

      <!-- TODO: Add sendBet function -->
      <button
        class="btn btn-primary h-fit min-h-fit rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
        @click="() => {}"
      >
        {{ $t('shuangmianDashboard.sendBets') }}
      </button>
    </div>
  </div>
</template>
