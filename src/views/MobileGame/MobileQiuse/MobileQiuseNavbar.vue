<script setup lang="ts">
import { QiuseNavId } from '@/types'

const emit = defineEmits(['openBallPickerModal'])

const navId = defineModel<QiuseNavId>()

const tabIds = [QiuseNavId.ballPicker, QiuseNavId.red, QiuseNavId.blue, QiuseNavId.green]

const handleNavClick = (tabId: QiuseNavId) => {
  if (tabId === QiuseNavId.ballPicker) {
    emit('openBallPickerModal')
  } else {
    navId.value = tabId
  }
}
</script>

<template>
  <div role="tablist" class="mobile-quanche-nav tabs flex bg-[#494949] px-0 py-0">
    <a
      role="tab"
      class="tab h-[29px] w-1/4 px-0 font-noto-sans-tc text-[15px] font-medium text-bw-200"
      :class="{
        'tab-active !rounded-none bg-gradient-to-b from-primary to-[#f2c369] !text-white':
          navId === tabId,
        'justify-between bg-black/25 pl-[12px] pr-[4px]': tabId === QiuseNavId.ballPicker,
      }"
      @click="handleNavClick(tabId)"
      v-for="tabId in tabIds"
      :key="tabId"
    >
      <span v-if="tabId === QiuseNavId.ballPicker">第 1 球 </span>
      <span v-else>{{ $t(`qiuse.${tabId}`) }}</span>
      <span
        v-if="tabId === QiuseNavId.ballPicker"
        class="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#6E6E6E]"
      >
        <img class="mt-px h-[14px] w-[14px]" src="@/assets/images/expand-icon.svg" />
      </span>
    </a>
  </div>
</template>
