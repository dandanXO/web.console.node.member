<script setup lang="ts">
import { ref } from 'vue'

import { TemaNavId } from '@/types'
import { useQuancheTemaZhengmaPlayStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import MobileExpressPicker from '../MobileExpressPicker.vue'

const navId = defineModel<TemaNavId>()

const expressPickerOpen = ref(false)

const selfPlayStore = useQuancheTemaZhengmaPlayStore()

const tabs = [
  {
    id: TemaNavId.numbers,
    handleClick() {
      navId.value = TemaNavId.numbers
      expressPickerOpen.value = false
    },
  },
  {
    id: TemaNavId.shuangmian,
    handleClick() {
      navId.value = TemaNavId.shuangmian
      expressPickerOpen.value = false
    },
  },
  {
    id: TemaNavId.express,
    expandIcon: true,
    handleClick() {
      if (navId.value === TemaNavId.shuangmian) return

      navId.value = expressPickerOpen.value ? TemaNavId.numbers : TemaNavId.express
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
  <div role="tablist" class="mobile-tema-nav tabs-boxed tabs rounded-none bg-[#494949] px-0 py-0">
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
      <span>{{ $t(`temaNav.${tab.id}`) }}</span>
      <img v-if="tab.expandIcon" class="mt-px h-4 w-4" src="@/assets/images/expand-icon.svg" />
    </a>
  </div>

  <MobileExpressPicker v-model="expressPickerOpen" @quickSelect="handleQuickSelect" />
</template>
