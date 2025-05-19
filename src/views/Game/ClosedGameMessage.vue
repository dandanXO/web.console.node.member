<template>
  <div class="flex-1 px-[20px] pb-[20px]">
    <div
      class="flex min-h-[658px] w-full items-center justify-center rounded-[10px] bg-white px-[20px] py-[20px]"
    >
      <div>
        <img src="@/assets/images/game-closeGame.svg" />
        <p class="mt-[20px] text-center text-[18px] font-bold">
          {{ $t('gameStatus.thisGame')
          }}<span class="text-[#166EC0]">{{ $t('gameStatus.closed') }}</span>
        </p>
      </div>
    </div>
  </div>
</template>
