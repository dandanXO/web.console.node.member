<template>
  <div
    class="flex w-full items-center justify-start bg-main-900 px-[10px] py-1 font-arial text-[13px]"
  >
    <div class="flex items-center">
      <div class="font-[700] text-[#FDFFAB]">A24044{{ $t('gameResults.span') }}</div>

      <div class="mx-[5px] h-[13px] border-r border-[#FFEC87]"></div>
    </div>

    <div class="font-[700] text-white">2024-04-18 21:30:00</div>
    <div class="ml-auto flex items-center">
      <img class="mr-[6px]" src="@/assets/images/mobile/money-icon.svg" />
      <div class="mr-[10px] font-arial text-[15px] font-[700] text-[#FDFFAB]">2355</div>

      <div
        class="flex h-[14px] w-[14px] cursor-pointer items-center rounded-full bg-[#6E6E6E] bg-gradient-to-t from-[#FFD156] to-[#FFD156]"
      >
        <img src="@/assets/images/mobile/arrow-down.svg" />
      </div>
    </div>
  </div>
</template>
