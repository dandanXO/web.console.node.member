<script setup lang="ts">
import { ref } from 'vue'

import { QuancheNavId } from '@/types'
import { useQuancheTemaZhengmaPlayStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import MobileExpressPicker from '../MobileExpressPicker.vue'

const navId = defineModel<QuancheNavId>()

const expressPickerOpen = ref(false)

const selfPlayStore = useQuancheTemaZhengmaPlayStore()

const tabs = [
  {
    id: QuancheNavId.numbers,
    handleClick() {
      navId.value = QuancheNavId.numbers
      expressPickerOpen.value = false
    },
  },
  {
    id: QuancheNavId.shuangmian,
    handleClick() {
      navId.value = QuancheNavId.shuangmian
      expressPickerOpen.value = false
    },
  },
  {
    id: QuancheNavId.express,
    expandIcon: true,
    handleClick() {
      if (navId.value === QuancheNavId.shuangmian) return

      navId.value = expressPickerOpen.value ? QuancheNavId.numbers : QuancheNavId.express
      expressPickerOpen.value = !expressPickerOpen.value
    },
  },
]

const handleQuickSelect = (numbers: number[]) => {
  const enabledNumbers = numbers.filter(
    (num) => selfPlayStore.playStepMap[padLeadingZero(num, 2)]?.enabled,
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
  <div
    role="tablist"
    class="mobile-quanche-nav tabs-boxed tabs rounded-none bg-[#494949] px-0 py-0"
  >
    <a
      role="tab"
      class="tab h-[40px] gap-[3px] font-noto-sans-tc text-[15px] font-medium text-bw-200"
      :class="{
        'tab-active !rounded-none bg-gradient-to-b from-primary to-[#f2c369] !text-white':
          navId === tab.id,
      }"
      @click="tab.handleClick()"
      v-for="tab in tabs"
      :key="tab.id"
    >
      <span>{{ $t(`quancheNav.${tab.id}`) }}</span>
      <img v-if="tab.expandIcon" class="mt-px h-4 w-4" src="@/assets/images/expand-icon.svg" />
    </a>
  </div>

  <MobileExpressPicker v-model="expressPickerOpen" @quickSelect="handleQuickSelect" />
</template>
