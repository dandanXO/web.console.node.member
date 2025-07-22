<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'

import { ZhengmaNavId } from '@/types'
import { useQuancheTemaZhengmaPlayStore, useGameStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import MobileExpressPicker from '../MobileExpressPicker.vue'

const navId = defineModel<ZhengmaNavId>()

const expressPickerOpen = ref(false)

const selfPlayStore = useQuancheTemaZhengmaPlayStore()
const gameStore = useGameStore()
const { generalBallsCount } = storeToRefs(gameStore)

const tabs = [
  {
    id: ZhengmaNavId.ballPicker,
    expandIcon: true,
    handleClick() {
      navId.value = ZhengmaNavId.ballPicker
      expressPickerOpen.value = false
    },
  },
  {
    id: ZhengmaNavId.shuangmian,
    handleClick() {
      navId.value = ZhengmaNavId.shuangmian
      expressPickerOpen.value = false
    },
  },
  {
    id: ZhengmaNavId.express,
    expandIcon: true,
    handleClick() {
      if (navId.value === ZhengmaNavId.shuangmian) return

      navId.value = expressPickerOpen.value ? ZhengmaNavId.ballPicker : ZhengmaNavId.express
      expressPickerOpen.value = !expressPickerOpen.value
    },
  },
]

const handleClickNavButton = (item: number) => {
  selfPlayStore.updateZhengmaBallIndex(item.toString())
}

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

onMounted(() => {
  navId.value = ZhengmaNavId.ballPicker
})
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
      <span>
        {{
          tab.id !== ZhengmaNavId.ballPicker
            ? $t(`zhengmaNav.${tab.id}`)
            : $t('zhengmaNav.nthBall', { number: selfPlayStore.zhengmaBallIndex })
        }}
      </span>

      <img v-if="tab.expandIcon" class="mt-px" src="@/assets/images/expand-icon.svg" />
    </a>
  </div>

  <div
    v-if="navId === ZhengmaNavId.ballPicker"
    class="flex h-[44px] w-full items-center justify-between gap-2 text-nowrap bg-[#e6e6e6] px-[6px] py-[4px]"
  >
    <button
      v-for="item in generalBallsCount"
      :key="item"
      class="flex-1 rounded-[8px] bg-bw-200 p-[8px] font-noto-sans-tc text-[14px] text-txt-card-base"
      :class="{
        'bg-main-700 text-white': selfPlayStore.zhengmaBallIndex === item.toString(),
      }"
      @click="() => handleClickNavButton(item)"
    >
      {{ $t('zhengmaNav.nthBall', { number: item }) }}
    </button>
  </div>

  <MobileExpressPicker v-model="expressPickerOpen" @quickSelect="handleQuickSelect" />
</template>
