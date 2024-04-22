<script setup lang="ts">
import { ref } from 'vue'

const userId = ref('testzzzp01')
const userName = ref('測試站台直屬會員01')
</script>
<template>
  <!-- TODO: Remove bg at top level container -->
  <div class="flex min-w-[171px] flex-col whitespace-nowrap rounded-[20px] text-txt-base">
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

    <div class="mt-auto bg-[#ECECEC]">分組序號</div>

    <div class="rounded-b-[20px] bg-[#ECECEC]">送出注單按鈕</div>
  </div>
</template>
