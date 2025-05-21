<script setup lang="ts">
import { MobileModal } from '@/components/MobileModal'
import { useQiusePlayStore } from '@/stores'

const selfPlayStore = useQiusePlayStore()

const open = defineModel<boolean>('open', { required: true })

const handleAfterClose = () => {
  open.value = false
}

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
        v-for="index of Array.from({ length: 7 }, (_, i) => i)"
        :key="index"
        class="text-card-title flex cursor-pointer items-center justify-center rounded-[8px] border border-bw-200 bg-[#EDEDED] p-[10px]"
        :class="{ 'border border-[#F8AF3E] bg-[#FFFFDC]': selfPlayStore.ballIndex === index }"
        @click="handleClick(index)"
      >
        <span class="font-noto-sans-tc text-[15px] text-gray-600">{{
          index === 0 ? $t('qiuse.tema') : $t(`qiuse.nthBall`, { number: index })
        }}</span>
      </div>
    </div>

    <template #footer>
      <!-- 空模板，避免 footer 佔位 -->
      <div />
    </template>
  </MobileModal>
</template>
