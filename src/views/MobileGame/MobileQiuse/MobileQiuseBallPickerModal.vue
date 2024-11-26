<script setup lang="ts">
import { ref } from 'vue'
import { useGameStore } from '@/stores'
import { MobileModal } from '@/components/MobileModal'

const open = defineModel<boolean>('open', { required: true })
const selectedBall = defineModel<string>('selectedBall', { required: true })

const ballList = ref(['tema', '1', '2', '3', '4', '5', '6'])

const handleAfterClose = () => {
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
        v-for="(ballItem, index) in ballList"
        :key="index"
        class="text-card-title flex cursor-pointer items-center justify-center rounded-[8px] border border-bw-200 bg-[#EDEDED] p-[10px]"
        :class="{ 'border border-[#F8AF3E] bg-[#FFFFDC]': selectedBall === ballItem }"
        @click="selectedBall = ballItem"
      >
        <span class="font-noto-sans-tc text-[15px] text-gray-600">{{
          ballItem === 'tema' ? $t('qiuse.tema') : $t(`qiuse.nthBall`, { number: ballItem })
        }}</span>
      </div>
    </div>

    <template #footer>
      <!-- 空模板，避免 footer 佔位 -->
      <div />
    </template>
  </MobileModal>
</template>
