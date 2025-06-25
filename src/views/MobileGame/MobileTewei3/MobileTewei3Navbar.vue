<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { padLeadingZero } from '@/utils/numbers'
import { useTewei3PlayStore } from '@/stores'
import MobileExpressPicker from '../MobileExpressPicker.vue'

const linePanelExpanded = defineModel<boolean>('linePanelExpanded', { required: true })

defineProps<{
  selectedTewei3Line: number
}>()

const selfPlayStore = useTewei3PlayStore()
const expressPickerOpen = ref(false)

const handleExpandLinePanel = () => {
  linePanelExpanded.value = !linePanelExpanded.value
}

const toggleExpressOpen = () => {
  expressPickerOpen.value = !expressPickerOpen.value
}

const handleQuickSelect = (numbers: number[]) => {
  const enabledNumbers = numbers.filter(
    (num) => selfPlayStore.playStepMap[padLeadingZero(num, 3)]?.enabled,
  )

  if (selfPlayStore.isSameSelectedNumbers(enabledNumbers)) {
    selfPlayStore.clearSelectedNumbers()
  } else {
    selfPlayStore.clearSelectedNumbers()
    selfPlayStore.addSelectedNumbers(enabledNumbers)
  }
}
</script>

<template>
  <div class="flex h-[40px] items-center justify-between bg-[#373737] px-[4px] py-[4px] pl-[12px]">
    <div class="flex w-full items-center justify-between pr-2">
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
    <a
      role="tab"
      @click="toggleExpressOpen"
      class="tab h-[40px] min-w-[100px] gap-[3px] bg-[#494949] font-noto-sans-tc text-[15px] font-medium text-bw-200"
    >
      <span>
        {{ $t('tewei3.express') }}
      </span>

      <img class="mt-px" src="@/assets/images/expand-icon.svg" />
    </a>
  </div>
  <MobileExpressPicker
    v-model="expressPickerOpen"
    :selected-tewei3-line="selectedTewei3Line"
    :feature-flags-override="{
      lineSelect: false,
      hundredsSelect: true,
      tensSelect: false,
      onesSelect: true,
      zodiacSelect: false,
      quickSelect: false,
    }"
    @quickSelect="handleQuickSelect"
  />
</template>
