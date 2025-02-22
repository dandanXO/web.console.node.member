<script setup lang="ts">
import { ref } from 'vue'
import { MobileModal } from '@/components/MobileModal'

import { padLeadingZero } from '@/utils/numbers'

const linePanelExpanded = defineModel<boolean>('linePanelExpanded', { required: true })
const selectedTewei3Line = defineModel<number>('selectedTewei3Line', { required: true })
const tewei3Lines = Array.from({ length: 10 }, (_, index) => ({
  id: index,
  title: padLeadingZero(index * 100, 3),
  value: index * 100,
}))

const handleAfterClose = () => {
  linePanelExpanded.value = false
}

const handleSelectLine = (line: number) => {
  selectedTewei3Line.value = line
}
</script>

<template>
  <MobileModal v-model="linePanelExpanded" @after-close="handleAfterClose">
    <template #title> {{ $t('play.TEWEI3') }} - {{ $t('tewei3.lineNumber') }} </template>
    <template #subtitle>
      <div class="bg-white"></div>
    </template>

    <!-- margin-top 是為了讓 subtitle 的背景看起來在同一個水平線  !-->
    <div class="mt-[-36px] bg-white py-[20px]">
      <div
        class="mx-auto grid w-full max-w-[345px] grid-cols-2 place-items-center gap-[10px] px-[20px]"
      >
        <button
          v-for="tab in tewei3Lines"
          :key="tab.id"
          :class="[
            selectedTewei3Line === tab.value
              ? 'border-main-700 bg-[#FFFFDC] text-txt-card-tit'
              : 'border-bw-200 bg-[#EDEDED] text-txt-card-base',
          ]"
          @click="handleSelectLine(tab.value)"
          class="h-[44px] w-[150px] rounded-[8px] border font-noto-sans-tc text-[15px] font-[400]"
        >
          {{ tab.title }}
        </button>
      </div>
    </div>

    <template #footer>
      <!-- 空模板，避免 footer 佔位 -->
      <div />
    </template>
  </MobileModal>
</template>
