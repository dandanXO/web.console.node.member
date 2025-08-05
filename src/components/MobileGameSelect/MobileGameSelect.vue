<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

import { useGameStore, usePlayStore } from '@/stores'
import { type GameSetting } from '@/types'

const gameStore = useGameStore()
const { navBarCurentSelectId } = storeToRefs(gameStore)
const isOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)
const route = useRoute()
const router = useRouter()

const currentSelectedGameId = ref('')
const playStore = usePlayStore()

watch(
  () => gameStore.navBarCurentSelectId,
  (newGameId) => {
    currentSelectedGameId.value = newGameId
  },
)
const selectedOption = computed(() => {
  return gameFilterList.value.find((game) => game.id === currentSelectedGameId.value)
})

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const selectOption = (setting: any) => {
  if (route.name == 'lobby-orders') {
    if (setting.id !== 'ALL') {
      gameStore.currentGameId = setting.id
      navBarCurentSelectId.value = setting.id
    } else {
      navBarCurentSelectId.value = 'ALL'
    }
  } else {
    if (setting.id !== 'ALL') {
      gameStore.currentGameId = setting.id
      navBarCurentSelectId.value = setting.id
      router.push({
        name: route.name as string,
        params: {
          gameId: setting.id,
          playId: playStore.currentMainPlayId,
        },
      })
    }
  }

  currentSelectedGameId.value = setting.id
  isOpen.value = false
}

const { t } = useI18n()

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}
const gameFilterList = computed(() => {
  if (route.name === 'lobby-orders') {
    return [
      {
        id: 'ALL',
        gametype_id: 'ALL',
        name: t('games.ALL'),
        status: 'active', // or another default value matching your GameSetting type
        // Add any other required properties with default or placeholder values
      } as unknown as GameSetting,
      ...gameStore.availableGames,
    ]
  } else {
    return gameStore.availableGames
  }
})
onMounted(() => {
  if (route.params?.gameId) {
    currentSelectedGameId.value = route.params.gameId as string
  } else if (navBarCurentSelectId.value) {
    currentSelectedGameId.value = navBarCurentSelectId.value
  }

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
          v-for="option in gameFilterList"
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
