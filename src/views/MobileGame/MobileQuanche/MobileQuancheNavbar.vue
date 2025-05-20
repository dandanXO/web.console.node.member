<script setup lang="ts">
import { ref } from 'vue'

import { QuancheNavId } from '@/types'
import MobileExpressPickerLegacy from '../MobileExpressPickerLegacy.vue'

const navId = defineModel<QuancheNavId>()

const expressPickerOpen = ref(false)

const tabs = [
  {
    id: QuancheNavId.numbers,
    handleClick() {
      navId.value = QuancheNavId.numbers
      expressPickerOpen.value = false
    },
  },
  {
    id: QuancheNavId.shuangmian,
    handleClick() {
      navId.value = QuancheNavId.shuangmian
      expressPickerOpen.value = false
    },
  },
  {
    id: QuancheNavId.express,
    expandIcon: true,
    handleClick() {
      if (navId.value === QuancheNavId.shuangmian) return

      navId.value = expressPickerOpen.value ? QuancheNavId.numbers : QuancheNavId.express
      expressPickerOpen.value = !expressPickerOpen.value
    },
  },
]
</script>

<template>
  <div
    role="tablist"
    class="mobile-quanche-nav tabs-boxed tabs rounded-none bg-[#494949] px-0 py-0"
  >
    <a
      role="tab"
      class="tab h-[40px] gap-[3px] font-noto-sans-tc text-[15px] font-medium text-bw-200"
      :class="{
        'tab-active !rounded-none bg-gradient-to-b from-primary to-[#f2c369] !text-white':
          navId === tab.id,
      }"
      @click="tab.handleClick()"
      v-for="tab in tabs"
      :key="tab.id"
    >
      <span>{{ $t(`quancheNav.${tab.id}`) }}</span>
      <img v-if="tab.expandIcon" class="mt-px h-4 w-4" src="@/assets/images/expand-icon.svg" />
    </a>
  </div>

  <MobileExpressPickerLegacy v-model="expressPickerOpen" />
</template>
