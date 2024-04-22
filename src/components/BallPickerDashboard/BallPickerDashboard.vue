<script setup lang="ts">
import ExpressPicker from '@/components/ExpressPicker'
import BallPickers from '@/components/BallPickers'
</script>
<template>
  <div class="text-txt-base">
    <!-- Title bar -->
    <!-- TODO: CSS -->
    <div class="flex items-center justify-between rounded-t-[20px] bg-white">
      <h1>Game type: {{ $t(`games.${$route.params.gameId}`) }}</h1>

      <!-- TODO: button CSS -->
      <div>
        <button class="btn">{{ $t('ballPickerDashboard.regularBet') }}</button>
        <button class="btn">{{ $t('ballPickerDashboard.expressBet') }}</button>
      </div>
    </div>

    <div class="flex">
      <!-- 快選區 -->
      <ExpressPicker />

      <!-- 選球區 -->
      <div class="flex flex-col">
        <!-- 選球器組件 -->
        <BallPickers />

        <!-- Bet Buttons -->
        <div
          class="flex items-center justify-end gap-2 rounded-br-[20px] bg-[#D7D7D7] py-[7px] pr-4"
        >
          <button
            class="btn h-fit min-h-fit rounded-[100px] border-none bg-[#666] px-[12px] py-[4px] text-white hover:bg-gray-500"
          >
            {{ $t('ballPickerDashboard.clear') }}
          </button>
          <button
            class="btn btn-primary h-fit min-h-fit rounded-[100px] px-[12px] py-[4px] text-white"
          >
            {{ $t('ballPickerDashboard.sendBet') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
