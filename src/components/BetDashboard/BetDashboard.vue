<script setup lang="ts">
import { ref } from 'vue'

const userId = ref('testzzzp01')
const userName = ref('測試站台直屬會員01')
</script>
<template>
  <!-- TODO: Remove bg at top level container -->
  <div class="flex min-w-[200px] flex-col whitespace-nowrap rounded-[20px] text-txt-base">
    <!-- 會員資訊 -->
    <div
      class="flex w-full flex-col gap-1 rounded-t-[20px] bg-[#363636] px-[15px] py-[10px] text-[14px] text-white"
    >
      <div class="flex items-center gap-1">
        <img class="min-h-[28px] min-w-[28px]" src="/src/assets/images/user-icon.svg" alt="User" />
        <div class="font-[700]">
          {{ userId }}
        </div>
      </div>
      <div class="mb-3 font-[400] text-[#D9D9D9]">
        <span class="mr-1">[</span>{{ userName }}<span class="ml-1">]</span>
      </div>

      <div class="flex items-center gap-2 font-[400]">
        <div>下注金額</div>
        <div class="font-[700] text-main-400">0</div>
      </div>
      <div class="flex items-center gap-2 font-[400]">
        <div>總和額度</div>
        <div class="font-[700] text-main-400">1000000</div>
      </div>
      <div class="flex items-center gap-2 font-[400]">
        <div>剩餘額度</div>
        <div class="font-[700] text-main-400">997350</div>
      </div>
      <div class="flex items-center gap-2 font-[400]">
        <div>單筆上限</div>
        <div class="font-[700] text-main-400">20000</div>
      </div>
      <div class="flex items-center gap-2 font-[400]">
        <div>單筆下限</div>
        <div class="font-[700] text-main-400">0</div>
      </div>
    </div>

    <div class="flex-1 bg-white">下注明細</div>

    <!-- TODO: "分組序號"尚未明確功能性 -->
    <div class="mt-auto bg-[#ECECEC] py-2 text-center text-[13px] font-[500] text-txt-card-tit">
      {{ $t('betDashboard.groupNumber') }}
      <span class="text-[13px] font-[500] text-txt-card-base">
        ({{ $t('betDashboard.groupNumberHint') }})
      </span>
    </div>

    <div class="flex flex-col gap-2 rounded-b-[20px] bg-[#ECECEC] py-2">
      <div class="flex items-center justify-center gap-1">
        <div class="text-[13px] font-[500] text-txt-card-base">
          {{ $t('betDashboard.select') }}
        </div>
        <div class="text-[13px] font-[500] text-main-900">
          {{ $t('betDashboard.sendBet') }}
        </div>
        <div class="text-[13px] font-[500] text-txt-card-base">
          {{ $t('betDashboard.toFinishBet') }}
        </div>
      </div>

      <div class="flex items-center justify-center gap-2 px-5">
        <button
          class="btn btn-ghost h-fit min-h-fit flex-1 rounded-[100px] bg-[#ACACAC] px-[12px] py-[4px] text-[13px] font-[700] text-white hover:bg-gray-500"
        >
          {{ $t('betDashboard.clear') }}
        </button>
        <button
          class="btn btn-primary h-fit min-h-fit flex-1 rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
        >
          {{ $t('betDashboard.sendBet') }}
        </button>
      </div>
    </div>
  </div>
</template>
