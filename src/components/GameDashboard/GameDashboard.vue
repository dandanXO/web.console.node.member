<script setup lang="ts">
import { ref, watch } from 'vue'

import ExpressPicker from '@/components/ExpressPicker'
import BallPickers from '@/components/BallPickers'

const totalBets = ref(new Map<number, number>())

watch(
  totalBets,
  (newTotalBets) => {
    console.log('[Store Action] New Bets:', Object.fromEntries([...newTotalBets]))
  },
  { deep: true },
)
</script>
<template>
  <!-- TODO: Add i18n config for all text -->
  <div class="w-full flex-1 p-[20px]">
    <div class="flex flex-1 gap-2">
      <!-- [SFC] 收單區: Name TBD -->
      <div class="flex flex-col rounded-[20px] bg-white px-[15px] py-[10px] text-txt-base">
        <div>會員資訊</div>
        <div>下注明細</div>
        <div>分組序號</div>
        <div>送出注單按鈕</div>
      </div>

      <!-- [SFC] 選球模組: BallPickerDashboard -->
      <!-- TODO: Remove bg at this level -->
      <div class="flex-1 text-txt-base">
        <!-- Title bar -->
        <div class="flex items-center justify-between rounded-t-[20px] bg-white">
          <h1>Game type: {{ $t(`games.${$route.params.gameId}`) }}</h1>

          <div>
            <button class="btn">一般下注</button>
            <button class="btn">快速下注</button>
          </div>
        </div>

        <div class="flex">
          <!-- 快選區 -->
          <ExpressPicker />

          <!-- 選球區 -->
          <div class="flex flex-col rounded-br-[20px] bg-[#ECECEC]">
            <!-- 選球器組件 -->
            <BallPickers />

            <div>清除 & 加入注單按鈕</div>
          </div>
        </div>
      </div>

      <!-- [SFC] 包牌區: Name TBD -->
      <div class="flex flex-col rounded-[20px] bg-white px-[15px] py-[10px] text-txt-base">
        <div>組數倍數</div>
        <div>配比包牌</div>
      </div>
    </div>
  </div>
</template>
