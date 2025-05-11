<script setup lang="ts">
import { computed, ref } from 'vue'

import { useDuoxuanPlayStore, useGameStore, usePlayStore } from '@/stores'
import MobileExpressPicker from '../MobileExpressPicker.vue'

defineEmits(['openSubPlayPickerModal'])

const expressPickerOpen = ref(false)

const gameStore = useGameStore()
const playStore = usePlayStore()
const selfPlayStore = useDuoxuanPlayStore()

const expressPickerShow = computed(() => {
  return selfPlayStore.isDuoxuanDuozu ? gameStore.hasCurrentPillar : true
})
</script>

<template>
  <div role="tablist" class="mobile-xingpeng-nav tabs flex bg-[#494949]">
    <a
      v-if="!selfPlayStore.isDuoxuanDuozu || !gameStore.hasCurrentPillar"
      role="tab"
      class="tab h-[40px] w-full justify-between gap-[3px] bg-black/25 pl-3 pr-1 font-noto-sans-tc text-[15px] font-bold text-bw-200"
      @click="$emit('openSubPlayPickerModal')"
    >
      <span>
        {{ $t(`play.${playStore.currentMainPlayId}`) }} -
        {{ $t(`duoxuanPlay.${selfPlayStore.currentDuoxuanId}`) }}
      </span>
      <span class="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#6E6E6E]">
        <img class="mt-px h-[14px] w-[14px]" src="@/assets/images/expand-icon.svg" />
      </span>
    </a>

    <a
      v-if="selfPlayStore.isDuoxuanDuozu && gameStore.hasCurrentPillar"
      role="tab"
      class="tab h-[40px] flex-1 px-0 font-noto-sans-tc text-[15px] font-medium text-bw-200"
      :class="{
        'tab-active !rounded-none bg-gradient-to-b from-primary to-[#f2c369] !text-white':
          !expressPickerOpen,
      }"
      @click="expressPickerOpen = false"
    >
      <span>{{ $t('xingpengNav.numbers') }}</span>
    </a>

    <a
      v-if="selfPlayStore.isDuoxuanFuxuan || gameStore.hasCurrentPillar"
      role="tab"
      class="tab h-[40px] px-0 font-noto-sans-tc text-[15px] font-medium text-bw-200"
      :class="{
        'flex-1': gameStore.hasCurrentPillar,
        'min-w-[100px]': selfPlayStore.isDuoxuanFuxuan,
        'tab-active !rounded-none bg-gradient-to-b from-primary to-[#f2c369] !text-white':
          expressPickerOpen,
      }"
      @click="expressPickerOpen = !expressPickerOpen"
    >
      <span>{{ $t('xingpengNav.express') }}</span>
      <img class="mt-px h-4 w-4" src="@/assets/images/expand-icon.svg" />
    </a>
  </div>

  <div v-show="expressPickerShow">
    <MobileExpressPicker
      :feature-flags-override="{ tensSelect: false, quickSelect: false }"
      v-model="expressPickerOpen"
    />
  </div>
</template>
