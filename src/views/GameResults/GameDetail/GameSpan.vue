<script setup lang="ts">
import { useGameStore } from '@/stores'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const { spanInfo } = defineProps<{
  spanInfo: {
    span: string
  }
}>()

const gameStore = useGameStore()
</script>

<template>
  <!-- translations of games are different from the figma, so create a new translation sets for the game names -->
  <div class="flex">
    <div class="font-[arial] font-bold text-txt-card-tit">
      {{ t(`gameResults.games.${gameStore.currentGameId}`) }}
    </div>
    <div class="px-1 font-[arial] font-bold text-main-900">{{ spanInfo.span }}</div>
    {{ t('gameResults.span') }}
  </div>
</template>
