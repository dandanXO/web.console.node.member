<template>
  <div class="flex h-full items-center justify-center">
    <div>
      <img src="@/assets/images/game-closeGame.svg" />
      <p class="mt-[20px] text-center text-[18px] font-bold text-white">
        {{ $t('gameStatus.thisGame')
        }}<span class="text-[#166EC0]">{{ $t('gameStatus.closed') }}</span>
      </p>
    </div>
  </div>
</template>
