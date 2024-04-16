<script setup lang="ts">
import ExpressPicker from '@/components/ExpressPicker'
import BallPickers from '@/components/BallPickers'
</script>
<template>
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
</template>
