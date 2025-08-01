<script setup lang="ts">
import { watch, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'

import MobileGameSelect from '@/components/MobileGameSelect'
import { useGameStore, usePlayStore } from '@/stores'

const gameStore = useGameStore()
const { currentGameId } = storeToRefs(gameStore)
const playStore = usePlayStore()
const router = useRouter()
const route = useRoute()

const showBackToGameButton = computed(() => {
  return !route.path.includes('lobby') && route.name !== 'game'
})

const handleGoHome = () => {
  router.push({
    name: 'lobby',
  })
}

const handleGoRules = () => {
  router.push({ name: 'rules' })
}

const handleGoAward = () => {
  // TODO: 跳轉至其他頁面
  router.push({
    name: 'lobby',
  })
}

const handleBackToGame = () => {
  router.push({
    name: 'game',
    params: {
      gameId: currentGameId.value,
      playId: playStore.currentMainPlayId,
    },
  })
}
const showAllOrderPage = () => {
  router.push({
    name: 'lobby-orders',
  })
}
watch(currentGameId, (newGameId) => {
  if (!newGameId) {
    return
  }
  if (route.name === 'lobby-orders') {
    return
  }
  if (route.name === 'lobby-game-results') {
    return
  }
  if (route.name === 'game-orders') {
    router.push({
      name: 'game-orders',
      params: {
        gameId: newGameId,
      },
    })
    return
  }
  if (route.name === 'game-results') {
    router.push({
      name: 'game-results',
      params: {
        gameId: newGameId,
      },
    })
    return
  }
  router.push({
    name: 'game',
    params: {
      gameId: newGameId,
      playId: playStore.currentMainPlayId,
    },
  })
})

onMounted(() => {
  gameStore.getGamesFromWs()
})
</script>

<template>
  <div class="mobile-top-bg flex h-[44px] w-full items-center justify-between text-white">
    <div class="flex items-center">
      <img
        @click="handleGoHome"
        class="mr-[5px] h-[32px] w-[32px]"
        src="@/assets/images/mobile/mobile-game-nav-home.svg"
        alt="Home"
      />
      <img
        @click="handleGoAward"
        class="h-[32px] w-[32px]"
        src="@/assets/images/mobile/mobile-game-nav-award.svg"
        alt="Award"
      />
    </div>
    <div class="flex items-center justify-center gap-[10px]">
      <MobileGameSelect @select-all="showAllOrderPage" />
      <div
        v-if="showBackToGameButton"
        @click="handleBackToGame"
        class="flex h-[30px] w-[88px] items-center justify-center rounded-full border border-[#5F5F5F] bg-[rgba(0,0,0,0.19)] font-noto-sans-tc text-[16px] font-bold"
      >
        {{ $t('gameNav.backToGame') }}
      </div>
    </div>
    <div class="flex items-center">
      <img
        @click="handleGoRules"
        class="mr-[5px] h-[32px] w-[32px]"
        src="@/assets/images/mobile/mobile-game-nav-rules.svg"
        alt="Rules"
      />

      <label for="super-lottery-drawer" class="flex-1">
        <img
          src="@/assets/images/mobile/mobile-menu.svg"
          class="label drawer-button ml-auto cursor-pointer"
        />
      </label>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.mobile-top-bg {
  background:
    linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.2) 100%),
    linear-gradient(0deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.1) 100%), var(--body, #2e2e2e);
}
</style>
