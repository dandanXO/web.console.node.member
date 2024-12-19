<script setup lang="ts">
import { useGameStore } from '@/stores'

defineEmits(['openSubPlayPickerModal', 'toggleExpressPicker'])

const gameStore = useGameStore()
</script>

<template>
  <div role="tablist" class="mobile-xingpeng-nav tabs flex bg-[#494949]">
    <a
      role="tab"
      class="tab h-[29px] w-full justify-between gap-[3px] bg-black/25 pl-3 pr-1 font-noto-sans-tc text-[15px] font-bold text-bw-200"
      @click="$emit('openSubPlayPickerModal')"
    >
      <span>
        {{ $t('play.XINGPENG') }} -
        {{ $t(`xingpengSubPlay.${gameStore.currentXingpengNavId}`) }}
      </span>
      <span class="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#6E6E6E]">
        <img class="mt-px h-[14px] w-[14px]" src="@/assets/images/expand-icon.svg" />
      </span>
    </a>

    <a
      v-if="gameStore.isLianpeng || gameStore.hasCurrentPillar"
      role="tab"
      class="tab h-[29px] min-w-[100px] px-0 font-noto-sans-tc text-[15px] font-medium text-bw-200"
      @click="$emit('toggleExpressPicker')"
    >
      <span>{{ $t('xingpengNav.express') }}</span>
      <img class="mt-px h-4 w-4" src="@/assets/images/expand-icon.svg" />
    </a>
  </div>
</template>
