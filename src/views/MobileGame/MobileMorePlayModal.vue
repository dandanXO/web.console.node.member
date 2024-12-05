<script setup lang="ts">
import { MobileModal } from '@/components/MobileModal'
import { useAppStore, useGameStore } from '@/stores'
import type { MainPlayType } from '@/types'
const open = defineModel<boolean>('open', { required: true })

const gameStore = useGameStore()
const appStore = useAppStore()

const getActivePlayId = (playTypeId: string) => {
  return gameStore.currentPlayId === playTypeId
    ? 'border-main-700 bg-[#FFFFDC] text-txt-card-tit'
    : 'border-bw-200 bg-[#EDEDED] text-txt-card-base'
}

const handleClickGameButton = (playTypeId: string) => {
  gameStore.currentPlayId = playTypeId as MainPlayType
  open.value = false
}
</script>

<template>
  <MobileModal v-model="open" :show-subtitle="false" :show-cancel="false" :show-confirm="false">
    <template #title>
      {{ $t('playNav.mainMenu') }}
    </template>
    <div class="flex-1 overflow-y-auto bg-bw-100 p-4">
      <div class="grid grid-cols-3 gap-[10px]">
        <button
          v-for="playType in appStore.playNavList"
          :key="playType.id"
          :class="getActivePlayId(playType.id)"
          @click="handleClickGameButton(playType.id)"
          class="rounded-[8px] border p-2"
        >
          {{ playType.title }}
        </button>
      </div>
    </div>
  </MobileModal>
</template>
