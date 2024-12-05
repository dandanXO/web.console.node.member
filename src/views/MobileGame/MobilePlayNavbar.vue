<script setup lang="ts">
import { useAppStore, useGameStore } from '@/stores'

const appStore = useAppStore()
const gameStore = useGameStore()

const getTabClass = (playTypeId: string) => {
  return gameStore.currentPlayId === playTypeId
    ? 'border-b-[3px] border-main-400 pt-[3px]'
    : 'border-0'
}

const emit = defineEmits(['toggle-more-play-modal'])

const handleToggleMorePlayModal = () => {
  console.log('toggle more play modal')
  emit('toggle-more-play-modal')
}
</script>

<template>
  <div class="relative">
    <div
      role="tablist"
      class="mobile-play-navbar tabs relative w-full overflow-x-auto whitespace-nowrap text-white"
    >
      <button
        v-for="playType in appStore.playNavList"
        :key="playType.id"
        role="tab"
        class="tab w-[25vw] bg-gradient-to-b from-[#1010101a] to-[#ffec875e]"
        :class="getTabClass(playType.id)"
        @click="gameStore.currentPlayId = playType.id"
      >
        {{ playType.title }}
      </button>
    </div>
    <div
      @click="handleToggleMorePlayModal"
      class="absolute right-0 top-0 flex h-[100%] items-center justify-center bg-[#6E6E6E] px-[10px] font-noto-sans-tc text-[15px] text-white"
    >
      {{ $t('playNav.other') }}
      <img class="ml-[3px] h-[14px] w-[14px]" src="@/assets/images/expand-icon.svg" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.mobile-play-navbar {
  &::-webkit-scrollbar {
    display: none;
  }

  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
