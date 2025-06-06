<script setup lang="ts">
import { ref, computed } from 'vue'

import { useTiandipengPlayStore } from '@/stores'
import MobileExpressPicker from '../MobileExpressPicker.vue'

defineEmits(['openSubPlayPickerModal'])

const selfPlayStore = useTiandipengPlayStore()

const expressPickerOpen = ref(false)

const expressPickerShow = computed(() => {
  return selfPlayStore.isTianZhupengLike ? selfPlayStore.hasCurrentPillar : true
})

const handleQuickSelect = (numbers: number[]) => {
  if (selfPlayStore.isTianZhupengLike) {
    if (selfPlayStore.isSamePillarNumbers(numbers)) {
      selfPlayStore.clearPillarNumbers()
    } else {
      selfPlayStore.clearPillarNumbers()
      selfPlayStore.addPillarNumbers(numbers)
    }
  } else {
    if (selfPlayStore.isSameSelectedNumbers(numbers)) {
      selfPlayStore.clearSelectedNumbers()
    } else {
      selfPlayStore.clearSelectedNumbers()
      selfPlayStore.addSelectedNumbers(numbers)
    }
  }
}
</script>

<template>
  <div role="tablist" class="mobile-tiandipeng-nav tabs flex bg-[#494949]">
    <a
      v-if="selfPlayStore.isTianZhupengLike && !selfPlayStore.hasCurrentPillar"
      role="tab"
      class="tab h-[40px] w-full justify-between gap-[3px] bg-black/25 pl-3 pr-1 font-noto-sans-tc text-[15px] font-bold text-bw-200"
      @click="$emit('openSubPlayPickerModal')"
    >
      <span>
        {{ $t('play.TIANDIPENG') }} -
        {{ $t(`tiandipengSubPlay.${selfPlayStore.currentTiandipengNavId}`) }}
      </span>
      <span class="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#6E6E6E]">
        <img class="mt-px h-[14px] w-[14px]" src="@/assets/images/expand-icon.svg" />
      </span>
    </a>

    <a
      v-if="selfPlayStore.isTianZhupengLike && selfPlayStore.hasCurrentPillar"
      role="tab"
      class="tab h-[40px] flex-1 px-0 font-noto-sans-tc text-[15px] font-medium text-bw-200"
      :class="{
        'tab-active !rounded-none bg-gradient-to-b from-primary to-[#f2c369] !text-white':
          !expressPickerOpen,
      }"
      @click="expressPickerOpen = false"
    >
      <span>{{ $t('tiandipengNav.numbers') }}</span>
    </a>

    <a
      v-if="selfPlayStore.isTianLianpengLike || selfPlayStore.hasCurrentPillar"
      role="tab"
      class="tab h-[40px] px-0 font-noto-sans-tc text-[15px] font-medium text-bw-200"
      :class="{
        'flex-1': selfPlayStore.hasCurrentPillar,
        'min-w-[100px]': selfPlayStore.isTianLianpeng,
        'tab-active !rounded-none bg-gradient-to-b from-primary to-[#f2c369] !text-white':
          expressPickerOpen,
      }"
      @click="expressPickerOpen = !expressPickerOpen"
    >
      <span>{{ $t('tiandipengNav.express') }}</span>
      <img class="mt-px h-4 w-4" src="@/assets/images/expand-icon.svg" />
    </a>
  </div>

  <div v-show="expressPickerShow">
    <MobileExpressPicker @quick-select="handleQuickSelect" v-model="expressPickerOpen" />
  </div>
</template>
