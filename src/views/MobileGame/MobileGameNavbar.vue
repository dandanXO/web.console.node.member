<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

import MobileGameSelect from '@/components/MobileGameSelect'
import { useGameStore } from '@/stores'

const gameStore = useGameStore()
const { currentGameId, gameInfoList } = storeToRefs(gameStore)
const router = useRouter()
const selectedGameIndex = ref(0)

const gameOptions = computed(() =>
  gameInfoList.value.map((game) => ({
    label: game.name,
    value: game.id,
  })),
)

const handleGoHome = () => {
  router.push({
    name: 'lobby',
  })
}

const handleGoRules = () => {
  // TODO: 跳轉至遊戲規則頁面
  router.push({
    name: 'lobby',
  })
}

const handleGoAward = () => {
  // TODO: 跳轉至其他頁面
  router.push({
    name: 'lobby',
  })
}

watch(
  () => [currentGameId, gameOptions],
  ([newGameId, newGameOptions]) => {
    selectedGameIndex.value = newGameOptions.value.findIndex(
      (option: { value: string }) => option.value === (newGameId.value as string),
    )
  },
  {
    immediate: true,
    deep: true,
  },
)

watch(selectedGameIndex, (newIndex) => {
  router.push({
    name: 'game',
    params: {
      gameId: gameOptions.value[newIndex].value,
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
    <div class="flex justify-center">
      <MobileGameSelect :options="gameOptions" v-model:selectedIndex="selectedGameIndex" />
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
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.2) 100%),
    linear-gradient(0deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.1) 100%), var(--body, #2e2e2e);
}
</style>
