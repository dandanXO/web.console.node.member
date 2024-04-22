<script setup lang="ts"></script>
<template>
  <!-- TODO: use i18n -->

  <div class="flex min-w-[171px] flex-col gap-3 whitespace-nowrap text-[14px] text-txt-base">
    <!-- 組數倍數 Dashboard -->
    <div class="flex flex-col rounded-[20px] bg-white">
      <!-- Title -->
      <div class="rounded-t-[20px] bg-[#363636] px-[15px] py-[10px] font-[700] text-white">
        組數倍數
      </div>

      <!-- Hint -->
      <div
        class="flex flex-col items-center gap-2 px-[15px] py-[5px] font-[500] text-txt-card-base"
      >
        <div>單筆上限<span class="mx-1 text-[16px] font-[700] text-txt-attention">3</span>倍</div>
        <div class="font-[900] text-txt-attention"><span class="mr-1 font-[900]">30</span>車</div>
      </div>

      <!-- Title -->
      <div class="bg-[#363636] px-[15px] py-[10px] font-[700] text-white">配比拒收</div>

      <!-- Hint -->
      <div
        class="flex flex-col items-center gap-1 rounded-b-[20px] px-[15px] py-[5px] text-txt-attention"
      >
        <div class="flex items-center justify-center font-[900]">
          警示
          <div class="mx-1 flex h-[15px] w-[15px] items-center justify-center">
            <img class="h-full w-full" src="/src/assets/images/warning-icon.svg" alt="Warning" />
          </div>
          的球號
        </div>
        <div class="font-[900]">超過<span>2</span>顆(含)拒收</div>
      </div>
    </div>

    <!-- 配比包牌 Dashboard -->
    <div class="flex flex-1 flex-col rounded-[20px] bg-white">
      <!-- Title -->
      <div class="rounded-t-[20px] bg-[#363636] px-[15px] py-[10px] font-[700] text-white">
        配比包牌
      </div>

      <!-- TODO: 配比包牌對應 rows -->

      <!-- 送出注單按鈕 -->
      <div class="mt-auto rounded-b-[20px] bg-[#D7D7D7] px-[15px] py-[7px]">
        <button
          class="btn btn-primary h-fit min-h-fit w-full rounded-[100px] px-[12px] py-[4px] text-white"
        >
          送出注單
        </button>
      </div>
    </div>
  </div>
</template>
