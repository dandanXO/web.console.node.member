<script setup lang="ts">
import { QuancheNavId } from '@/types'

const navId = defineModel<QuancheNavId>()

const tabIds = [QuancheNavId.numbers, QuancheNavId.shuangmian, QuancheNavId.express]
</script>

<template>
  <div
    role="tablist"
    class="mobile-quanche-nav tabs-boxed tabs rounded-none bg-[#494949] px-0 py-0"
  >
    <a
      role="tab"
      class="tab h-[29px] gap-[3px] font-noto-sans-tc text-[15px] font-medium text-bw-200"
      :class="{
        'tab-active !rounded-none bg-gradient-to-b from-primary to-[#f2c369] !text-white':
          navId === tabId,
      }"
      @click="navId = tabId"
      v-for="tabId in tabIds"
      :key="tabId"
    >
      <span>{{ $t(`quancheNav.${tabId}`) }}</span>
      <img
        v-if="tabId === QuancheNavId.express"
        class="mt-px h-4 w-4"
        src="@/assets/images/expand-icon.svg"
      />
    </a>
  </div>
</template>
