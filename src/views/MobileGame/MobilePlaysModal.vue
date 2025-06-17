<script setup lang="ts">
import { MobileModal } from '@/components/MobileModal'
import { useAppStore, usePlayStore } from '@/stores'
import type { MainPlayType } from '@/types'

const open = defineModel<boolean>('open', { required: true })

const playStore = usePlayStore()
const appStore = useAppStore()

const getActivePlayClass = (playTypeId: string) => {
  return playStore.currentMainPlayId === playTypeId
    ? 'border-main-700 bg-[#FFFFDC] text-txt-card-tit'
    : 'border-bw-200 bg-[#EDEDED] text-txt-card-base'
}

const handlePlayClick = (playTypeId: string) => {
  playStore.currentMainPlayId = playTypeId as MainPlayType
  open.value = false
}
</script>

<template>
  <MobileModal v-model="open" :show-subtitle="false" :show-cancel="false" :show-confirm="false">
    <template #title>
      {{ $t('playNav.other') }}
    </template>
    <div class="flex-1 overflow-y-auto bg-white p-[20px]">
      <div class="grid grid-cols-2 gap-[10px]">
        <button
          v-for="playType in appStore.mobilePlayNavList"
          :key="playType.id"
          :class="getActivePlayClass(playType.id)"
          @click="handlePlayClick(playType.id)"
          class="h-[44px] rounded-[8px] border p-[10px] font-noto-sans-tc text-[15px]"
        >
          {{ playType.title }}
        </button>
      </div>
    </div>
    <template #footer>
      <!-- hide footer for background color -->
      <div />
    </template>
  </MobileModal>
</template>
