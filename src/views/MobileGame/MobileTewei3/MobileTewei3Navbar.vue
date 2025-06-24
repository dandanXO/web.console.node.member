<script setup lang="ts">
import { padLeadingZero } from '@/utils/numbers'

const linePanelExpanded = defineModel<boolean>('linePanelExpanded', { required: true })

defineProps<{
  selectedTewei3Line: number
}>()

const handleExpandLinePanel = () => {
  linePanelExpanded.value = !linePanelExpanded.value
}
</script>

<template>
  <div class="flex h-[40px] items-center justify-between bg-[#373737] px-[4px] py-[4px] pl-[12px]">
    <span class="font-noto-sans-tc text-[16px] font-[700] text-white">
      {{ $t('play.TEWEI3') }}
      - {{ padLeadingZero(selectedTewei3Line, 3) }}
    </span>

    <span
      @click="handleExpandLinePanel"
      class="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#6E6E6E]"
    >
      <img class="mt-px h-[14px] w-[14px]" src="@/assets/images/expand-icon.svg" />
    </span>
  </div>
</template>
