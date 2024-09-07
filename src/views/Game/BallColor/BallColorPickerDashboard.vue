<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'
import { useGameStore } from '@/stores'
import BallColorGroupBox from './BallColorGroupBox.vue'

const gameStore = useGameStore()
const { resetNumberPickers } = gameStore
const { currentGameId, currentPlayId } = storeToRefs(gameStore)
const activeTab = ref(1)
const tabs = [
  { id: 1, name: '特碼' },
  { id: 2, name: '第 1 球' },
  { id: 3, name: '第 2 球' },
  { id: 4, name: '第 3 球' },
  { id: 5, name: '第 4 球' },
  { id: 6, name: '第 5 球' },
  { id: 7, name: '第 6 球' },
]

const handleTabClick = (id: number) => {
  activeTab.value = id
}

onBeforeUnmount(() => {
  resetNumberPickers()
})
</script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <div class="flex items-center justify-start rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t(`games.${currentGameId}`) }}
      </span>
      <span class="mx-1 text-[14px] font-[700] text-white">-</span>
      <span class="text-[14px] font-[700] text-main-700">{{ $t(`play.${currentPlayId}`) }} </span>
    </div>
    <div class="flex">
      <!-- 快選區 -->
      <ExpressPicker />

      <!-- 選號區 -->
      <div class="flex flex-col">
        <div role="tablist" class="bg-bw-50 tabs tabs-bordered">
          <a
            v-for="tab in tabs"
            :key="tab.id"
            role="tab"
            class="custom-tab tab border-b-[5px] font-bold text-txt-card-base"
            :class="{
              'tab-active border-b-[5px] border-main-700 bg-white text-txt-card-tit':
                activeTab === tab.id,
            }"
            @click="handleTabClick(tab.id)"
          >
            {{ tab.name }}
          </a>
        </div>
        <div class="flex gap-4 rounded-b-[20px] bg-white px-8 pb-12 pt-8">
          <BallColorGroupBox ballColor="blue" />
          <BallColorGroupBox ballColor="red" />
          <BallColorGroupBox ballColor="green" />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.tab {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  border-bottom: 2px solid theme('colors.bw-100') !important;
}

.tab-active {
  border-bottom: 4px solid theme('colors.main-700') !important;
}
</style>
