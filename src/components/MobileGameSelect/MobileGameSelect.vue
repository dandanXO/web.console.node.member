<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

import { useGameStore } from '@/stores'
import { type GameSetting } from '@/types'

const gameStore = useGameStore()
const isOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

const selectedOption = computed(() =>
  gameStore.availableGames.find((game) => game.id === gameStore.currentGameId),
)

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const selectOption = (setting: GameSetting) => {
  gameStore.currentGameId = setting.id
  isOpen.value = false
}

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <div class="relative" ref="dropdownRef">
    <div
      @click="toggleDropdown"
      class="select-bg text-md border-1 select-bordered flex min-w-[92px] cursor-pointer items-center justify-between rounded-full border border-[#5F5F5F] bg-black p-[2px] pl-[12px] text-[16px] font-bold"
    >
      {{ selectedOption?.name || '---' }}
      <div
        class="z-1 ml-[10px] mr-[5px] flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#6E6E6E] text-[#83B4FF]"
      >
        <img
          src="@/assets/images/mobile/arrow-down.svg"
          class="h-[14px] w-[14px] transform transition-transform duration-300"
          :class="{ 'rotate-180': isOpen }"
        />
      </div>
    </div>
    <transition name="dropdown">
      <div
        v-if="isOpen"
        class="absolute left-0 top-full z-10 mt-1 w-full rounded-lg bg-[#2e2e2e] shadow-lg"
      >
        <div
          v-for="option in gameStore.availableGames"
          :key="option.id"
          @click="selectOption(option)"
          class="cursor-pointer p-2 hover:bg-[#3e3e3e]"
        >
          {{ option.name }}
        </div>
      </div>
    </transition>
  </div>
</template>

<style lang="scss" scoped>
.select-bg {
  background-color: rgba(0, 0, 0, 0.19);
}

.rotate-180 {
  transform: rotate(180deg);
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.3s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
