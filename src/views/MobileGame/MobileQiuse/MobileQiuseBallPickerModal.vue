<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { MobileModal } from '@/components/MobileModal'
import { useQiusePlayStore, useGameStore } from '@/stores'

const selfPlayStore = useQiusePlayStore()
const gameStore = useGameStore()
const { specialBallsCount, generalBallsCount } = storeToRefs(gameStore)

const open = defineModel<boolean>('open', { required: true })

const handleAfterClose = () => {
  open.value = false
}

const ballTabs = computed(() => {
  const tabs = []

  // Add special ball tabs (tema)
  for (let i = 0; i < specialBallsCount.value; i++) {
    tabs.push({
      index: i,
      isSpecial: true,
      label: 'qiuse.tema',
    })
  }

  // Add general ball tabs
  for (let i = 0; i < generalBallsCount.value; i++) {
    tabs.push({
      index: specialBallsCount.value + i,
      isSpecial: false,
      label: 'qiuse.nthBall',
      number: i + 1,
    })
  }

  return tabs
})

const handleClick = (index: number) => {
  selfPlayStore.updateBallIndex(index)
  open.value = false
}
</script>

<template>
  <MobileModal v-model="open" @after-close="handleAfterClose">
    <template #title> {{ $t('play.QIUSE') }} - {{ $t('qiuse.haoma') }} </template>
    <template #subtitle>
      <div class="bg-white"></div>
    </template>

    <!-- margin-top 是為了讓 subtitle 的背景看起來在同一個水平線  !-->
    <div class="mt-[-36px] grid grid-cols-2 gap-[10px] bg-white p-4">
      <div
        v-for="ballTab in ballTabs"
        :key="ballTab.index"
        class="text-card-title flex cursor-pointer items-center justify-center rounded-[8px] border border-bw-200 bg-[#EDEDED] p-[10px]"
        :class="{
          'border border-[#F8AF3E] bg-[#FFFFDC]': selfPlayStore.ballIndex === ballTab.index,
        }"
        @click="handleClick(ballTab.index)"
      >
        <span class="font-noto-sans-tc text-[15px] text-gray-600">{{
          ballTab.isSpecial ? $t(ballTab.label) : $t(ballTab.label, { number: ballTab.number })
        }}</span>
      </div>
    </div>

    <template #footer>
      <!-- 空模板，避免 footer 佔位 -->
      <div />
    </template>
  </MobileModal>
</template>
