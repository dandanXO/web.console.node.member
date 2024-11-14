<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'

import { ZhengmaNavId } from '@/types'
import { useGameStore } from '@/stores'

const navId = defineModel<ZhengmaNavId>()
const gameStore = useGameStore()

const { zhengmaBallIndex } = storeToRefs(gameStore)

const tabIds = [ZhengmaNavId.ballPicker, ZhengmaNavId.shuangmian, ZhengmaNavId.express]

const shouldDisplayDropdownIcon = computed(
  () => (navId: ZhengmaNavId) => [ZhengmaNavId.ballPicker, ZhengmaNavId.express].includes(navId),
)

const handleClickNavButton = (item: number) => {
  zhengmaBallIndex.value = item.toString()
}

onMounted(() => {
  navId.value = ZhengmaNavId.ballPicker
})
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
      <span v-if="tabId !== ZhengmaNavId.ballPicker">{{ $t(`zhengmaNav.${tabId}`) }}</span>
      <span v-else>{{ $t('zhengmaNav.nthBall', { number: zhengmaBallIndex }) }} </span>
      <img
        v-if="shouldDisplayDropdownIcon(tabId)"
        class="mt-px"
        src="@/assets/images/expand-icon.svg"
      />
    </a>
  </div>

  <div
    v-if="navId === ZhengmaNavId.ballPicker"
    class="flex h-[44px] w-full items-center justify-between gap-2 bg-[#e6e6e6] px-[6px] py-[4px]"
  >
    <button
      v-for="item in 6"
      :key="item"
      class="flex-1 rounded-[8px] bg-bw-200 p-[8px] font-noto-sans-tc text-[14px] text-txt-card-base"
      :class="{
        'bg-main-700 text-white': zhengmaBallIndex === item.toString(),
      }"
      @click="() => handleClickNavButton(item)"
    >
      {{ $t('zhengmaNav.nthBall', { number: item }) }}
    </button>
  </div>
</template>
