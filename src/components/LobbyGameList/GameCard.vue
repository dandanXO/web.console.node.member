<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import { type GamePreviewInfo, SpanStatus } from '@/types'

const GAME_BACKGROUND_IMAGE_MAP: {
  [key: string]: string
} = {
  '1': 'lobby-lottosix.png',
  '2': 'lobby-lotto649.png',
  '3': 'lobby-lotto539.png',
  '4': 'lobby-syuanrd.png',
  '5': 'lobby-lotto638.png',
}

const { game } = defineProps<{ game: GamePreviewInfo }>()

const bgStyle = computed(() => ({
  backgroundImage: `url('src/assets/images/${GAME_BACKGROUND_IMAGE_MAP[game.gametype_id]}')`,
}))
</script>
<template>
  <div class="card w-[354px] overflow-hidden rounded-[20px] bg-white p-[10px] text-txt-cardtit">
    <div
      class="mx-[-10px] mb-[10px] mt-[-10px] flex min-h-[256px] min-w-[256px] flex-col justify-between bg-cover bg-center px-[10px] pt-[10px]"
      :style="bgStyle"
    >
      <div
        class="flex items-center justify-center rounded-[20px] p-[5px] text-[14px] font-[700] text-white"
        :class="game.span.status === SpanStatus.opened ? `bg-wave-red` : `bg-wave-blue`"
      >
        {{ game.span.status === SpanStatus.opened ? $t('lobby.opening') : $t('lobby.closed') }}
      </div>
      <div
        class="mx-[-10px] flex items-center justify-center bg-opacity-90 py-[4px] text-white"
        :class="game.span.status === SpanStatus.opened ? `bg-wave-red` : `bg-wave-blue`"
      >
        {{ game.span.status === SpanStatus.opened ? $t('lobby.tillClose') : $t('lobby.tillOpen') }}
      </div>
    </div>

    <div class="card-body flex w-full flex-col gap-[10px] p-0">
      <div class="text-center text-[24px] font-[700]">
        {{ $t(`games.${game.gametype_id}`) }}
      </div>
      <RouterLink
        class="btn btn-primary w-full rounded-[100px] text-[16px] font-[700] text-white"
        :class="
          game.span.status === SpanStatus.opened
            ? ''
            : 'bg-wave-gray hover:bg-wave-gray btn-ghost cursor-not-allowed'
        "
        :to="`/${game.gametype_id}`"
      >
        {{ $t('lobby.goBet') }}
      </RouterLink>
    </div>
  </div>
</template>
