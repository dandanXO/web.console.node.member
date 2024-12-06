<script setup lang="ts">
import { useGameStore } from '@/stores'

const gameStore = useGameStore()
</script>

<template>
  <div
    role="tablist"
    class="mobile-xingpeng-nav tabs-boxed tabs rounded-none bg-[#494949] px-0 py-0"
  >
    <a
      role="tab"
      class="tab h-[29px] gap-[3px] font-noto-sans-tc text-[15px] font-medium text-bw-200"
    >
      <span>{{ $t('xingpengNav.lianpeng') }}</span>
      <span class="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#6E6E6E]">
        <img class="mt-px h-[14px] w-[14px]" src="@/assets/images/expand-icon.svg" />
      </span>
    </a>

    <a
      role="tab"
      class="tab h-[29px] w-[100px] gap-[3px] font-noto-sans-tc text-[15px] font-medium text-bw-200"
    >
      <span>{{ $t('xingpengNav.express') }}</span>
      <img class="mt-px h-4 w-4" src="@/assets/images/expand-icon.svg" />
    </a>
  </div>
</template>
