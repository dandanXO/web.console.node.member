<script setup lang="ts">
import backspaceIcon from '@/assets/images/backspace-icon.svg'

interface NumpadButton {
  icon?: string
  text?: string
  class?: string
  key: string
}

const modelValue = defineModel<string>({ required: true })

const buttons: NumpadButton[] = [
  // 1-5
  ...Array.from({ length: 5 }).map((_, i) => ({
    key: (i + 1).toString(),
    text: (i + 1).toString(),
    class: 'border-b border-r',
  })),
  {
    key: 'backspace',
    icon: backspaceIcon,
    class: 'border-b',
  },
  // 6-9
  ...Array.from({ length: 4 }).map((_, i) => ({
    key: (i + 6).toString(),
    text: (i + 6).toString(),
    class: 'border-r',
  })),
  {
    key: '0',
    text: '0',
    class: 'col-span-2',
  },
]

const handleClick = (btn: NumpadButton) => {
  if (btn.key === 'backspace') {
    modelValue.value = modelValue.value.slice(0, -1)
  } else {
    modelValue.value += btn.key
  }
}
</script>

<template>
  <div
    class="grid grid-cols-6 rounded-lg border border-txt-attention-disable bg-[#FBFBFB] font-arial"
  >
    <button
      v-for="btn in buttons"
      @click="handleClick(btn)"
      :key="btn.key"
      class="flex h-11 items-center justify-center border-txt-attention-disable text-xl font-bold text-txt-card-base"
      :class="btn.class"
    >
      {{ btn.text }}
      <img v-if="btn.icon" :src="btn.icon" />
    </button>
  </div>
</template>

<style></style>
