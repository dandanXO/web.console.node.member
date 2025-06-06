<script setup lang="ts">
import { ref, watch } from 'vue'

import MobileExpressPicker from '../MobileExpressPicker.vue'
import { useTaihaoPlayStore } from '@/stores'

const expressPickerOpen = ref(false)

const selfPlayStore = useTaihaoPlayStore()

const selectedTab = ref('numbers')

const tabs = ['numbers', 'express']

const handleTabClick = (tab: string) => {
  if (tab === 'express' && selectedTab.value === 'express') {
    // 如果點擊 express 且已經是 express 則切換回 numbers
    selectedTab.value = 'numbers'
  } else {
    selectedTab.value = tab
  }
}

watch(selectedTab, (newVal) => {
  if (newVal === 'express') {
    expressPickerOpen.value = true
  } else {
    expressPickerOpen.value = false
  }
})

const handleQuickSelect = (numbers: number[]) => {
  if (selfPlayStore.hasSelectedNumbers(numbers)) {
    selfPlayStore.clearSelectedNumbers(numbers)
  } else {
    selfPlayStore.addSelectedNumbers(numbers)
  }
}
</script>

<template>
  <div role="tablist" class="tabs flex bg-[#494949] px-0 py-0">
    <a
      v-for="tab in tabs"
      :key="tab"
      :class="{ 'bg-gradient-to-b from-[#E89900] to-[#E89900] !text-white': selectedTab === tab }"
      @click="handleTabClick(tab)"
      role="tab"
      class="tab h-[40px] w-1/2 px-0 font-noto-sans-tc text-[15px] font-medium text-bw-200"
    >
      <span>{{ $t(`taihao.${tab}`) }}</span>
      <span v-if="tab === 'express'" class="flex h-[18px] w-[18px] items-center justify-center">
        <img class="ml-[3px] h-[14px] w-[14px]" src="@/assets/images/expand-icon.svg" />
      </span>
    </a>
  </div>

  <MobileExpressPicker
    @quick-select="handleQuickSelect"
    :feature-flags-override="{ lineSelect: true, zodiacSelect: false, quickSelect: false }"
    v-model="expressPickerOpen"
  />
</template>
