<script setup lang="ts">
import { useAppStore, usePlayStore } from '@/stores'
import { onMounted, useTemplateRef } from 'vue'

const appStore = useAppStore()

const playTabRef = useTemplateRef<HTMLDivElement>('playTabRef')

const playStore = usePlayStore()

const getTabClass = (playTypeId: string) => {
  return playStore.currentMainPlayId === playTypeId
    ? 'border-b-[3px] border-main-400 pt-[3px]'
    : 'border-0'
}

const emit = defineEmits(['toggle-plays-modal'])

const handleTogglePlaysModal = () => {
  emit('toggle-plays-modal')
}

onMounted(() => {
  const tabEl = document.querySelector(`[data-play-id="${playStore.currentMainPlayId}"]`)
  if (!playTabRef.value || !tabEl) return
  const { left: containerLeft } = playTabRef.value.getBoundingClientRect()
  const { left: tabElLeft } = tabEl.getBoundingClientRect()
  const offset = playTabRef.value.clientWidth / 2 - tabEl.clientWidth / 2
  const scroll = tabElLeft - containerLeft - offset
  playTabRef.value.scrollBy({ left: scroll, behavior: 'smooth' })
})
</script>

<template>
  <div class="relative">
    <div
      ref="playTabRef"
      role="tablist"
      class="mobile-play-navbar tabs relative h-[40px] w-full overflow-x-auto whitespace-nowrap pr-[67px] text-white"
    >
      <button
        v-for="playType in appStore.mobilePlayNavList"
        :key="playType.id"
        role="tab"
        class="tab h-[100%] bg-gradient-to-b from-[#1010101a] to-[#ffec875e] px-3"
        :class="getTabClass(playType.id)"
        :data-play-id="playType.id"
        @click="playStore.updateMainPlayId(playType.id)"
      >
        {{ playType.title }}
      </button>
    </div>
    <div
      @click="handleTogglePlaysModal"
      class="absolute right-0 top-0 flex h-[40px] items-center justify-center bg-[#6E6E6E] px-[10px] font-noto-sans-tc text-[15px] text-white"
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
