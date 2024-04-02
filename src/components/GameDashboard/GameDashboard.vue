<script setup lang="ts">
import { ref, watch } from 'vue'

import BallPicker from '@/components/BallPicker'
import { DEFAULT_BALLS_COUNT } from '@/utils/constants'

const totalBets = ref(new Map<number, number>())

const handleUpdateBallBet = ({ units, ballIndex }: { units: number; ballIndex: number }) => {
  totalBets.value.set(ballIndex, units)
}

watch(
  totalBets,
  (newTotalBets) => {
    console.log('New Bets:', Object.fromEntries([...newTotalBets]))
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
      <div class="flex-1 rounded-[20px] bg-white px-[15px] py-[10px] text-txt-base">
        <!-- Title bar -->
        <div class="flex items-center justify-between">
          <h1>Game type: {{ $t(`games.${$route.params.gameId}`) }}</h1>

          <div>
            <button class="btn">一般下注</button>
            <button class="btn">快速下注</button>
          </div>
        </div>

        <div class="flex">
          <!-- 快選區: ExpressPicker -->
          <div class="flex flex-col">
            <div>全車累計</div>
            <div>快速選號</div>
            <div>十位數</div>
            <div>個位數</div>
            <div>十位數與個位數相加</div>
            <div>加注車數</div>
            <div>加注按鈕</div>
          </div>

          <!-- 選球區 -->
          <div class="flex flex-col">
            <!-- 選球器組件 Loop -->
            <div class="grid grid-flow-col grid-rows-10 gap-[1px]">
              <!-- [SFC] 選球器組件: BallPicker -->
              <div
                v-for="index in DEFAULT_BALLS_COUNT"
                :key="index"
                class="flex items-center justify-center bg-gray-400 p-1 text-white"
              >
                <BallPicker :ball-index="index" @update-bet-units="handleUpdateBallBet" />
              </div>
            </div>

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
