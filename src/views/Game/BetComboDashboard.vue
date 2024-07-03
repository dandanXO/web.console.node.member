<script setup lang="ts">
const mockComboRatios = [
  {
    ratio: '1:24',
    retainRate: '73.6',
    isCurrentRatio: true,
    isRetainRateUpdated: false,
  },
  {
    ratio: '1:20',
    retainRate: '73.6',
    isCurrentRatio: false,
    isRetainRateUpdated: false,
  },
  {
    ratio: '1:17',
    retainRate: '73.6',
    isCurrentRatio: false,
    isRetainRateUpdated: false,
  },
  {
    ratio: '1:15',
    retainRate: '75',
    isCurrentRatio: false,
    isRetainRateUpdated: false,
  },
  {
    ratio: '1:10',
    retainRate: '75',
    isCurrentRatio: false,
    isRetainRateUpdated: true,
  },
]
</script>
<template>
  <div class="flex min-w-[171px] flex-col gap-3 whitespace-nowrap text-[14px] text-txt-base">
    <!-- 組數倍數 Dashboard -->
    <div class="flex flex-col rounded-[20px]">
      <!-- Title -->
      <div class="rounded-t-[20px] bg-[#363636] px-[15px] py-[10px] font-[700] text-white">
        {{ $t('betComboDashboard.comboMultiplier') }}
      </div>

      <!-- Hint -->
      <div
        class="flex flex-col items-center gap-2 bg-white px-[15px] py-[5px] font-[500] text-txt-card-base"
      >
        <div>
          {{ $t('betComboDashboard.singleBetCap') }}
          <span class="mx-1 text-[16px] font-[700] text-txt-attention">3</span>
          {{ $t('betComboDashboard.times') }}
        </div>
        <div class="font-[900] text-txt-attention">
          <span class="mr-1 font-[900]">30</span>
          {{ $t('betComboDashboard.unit') }}
        </div>
      </div>

      <!-- Title -->
      <div class="bg-[#363636] px-[15px] py-[10px] font-[700] text-white">
        {{ $t('betComboDashboard.rejectCombo') }}
      </div>

      <!-- Hint -->
      <div
        class="flex flex-col items-center gap-1 rounded-b-[20px] bg-white px-[15px] py-[5px] text-txt-attention"
      >
        <div class="flex items-center justify-center font-[900]">
          {{ $t('betComboDashboard.warning') }}
          <div class="mx-1 flex h-[15px] w-[15px] items-center justify-center">
            <img class="h-full w-full" src="/src/assets/images/warning-icon.svg" alt="Warning" />
          </div>
          {{ $t('betComboDashboard.ballNumber') }}
        </div>
        <div class="font-[900]">
          {{ $t('betComboDashboard.exceed') }}
          <span class="mx-1 font-[900]">2</span>
          {{ $t('betComboDashboard.rejectNumbers') }}
        </div>
      </div>
    </div>

    <!-- 配比包牌 Dashboard -->
    <div class="flex flex-1 flex-col rounded-[20px]">
      <!-- Title -->
      <div class="rounded-t-[20px] bg-[#363636] px-[15px] py-[10px] font-[700] text-white">
        {{ $t('betComboDashboard.comboBet') }}
      </div>

      <div class="flex-1 bg-white">
        <!-- Header -->
        <div class="flex bg-[#ECECEC] py-1 text-[13px] text-txt-tit">
          <div class="flex w-[50%] items-center justify-center font-[500]">
            {{ $t('betComboDashboard.ratioRank') }}
          </div>
          <div class="flex w-[50%] items-center justify-center font-[500]">
            {{ $t('betComboDashboard.retentionRate') }}
          </div>
        </div>

        <!-- Ratio List -->
        <div
          v-for="(item, index) in mockComboRatios"
          :key="index"
          class="flex border-b border-[#ECECEC] py-1 text-[13px]"
          :class="item.isCurrentRatio && 'bg-txt-attention-light'"
        >
          <div class="flex w-[50%] items-center justify-center font-[500] text-txt-base">
            {{ item.ratio }}
          </div>
          <div
            class="flex w-[50%] items-center justify-center font-[500]"
            :class="item.isRetainRateUpdated ? 'text-wave-red' : 'text-wave-blue'"
          >
            {{ item.retainRate }}
          </div>
        </div>
      </div>

      <!-- 送出注單按鈕 -->
      <div class="mt-auto rounded-b-[20px] bg-[#D7D7D7] px-[15px] py-[7px]">
        <button
          class="btn btn-primary h-fit min-h-fit w-full rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
        >
          {{ $t('betComboDashboard.sendBet') }}
        </button>
      </div>
    </div>
  </div>
</template>
