<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  currentPage: number
  totalCount: number
  pageSize: number
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'page-change', page: number): void
}>()

const totalPages = computed(() => Math.ceil(props.totalCount / props.pageSize))

const visiblePages = computed(() => {
  const delta = 2
  let range: (number | string)[] = []
  for (
    let i = Math.max(2, props.currentPage - delta);
    i <= Math.min(totalPages.value - 1, props.currentPage + delta);
    i++
  ) {
    range.push(i)
  }

  if (props.currentPage - delta > 2) range.unshift('...')
  if (props.currentPage + delta < totalPages.value - 1) range.push('...')

  range.unshift(1)
  if (totalPages.value > 1) range.push(totalPages.value)

  return range
})

const goToPrevious = () => {
  emit('page-change', props.currentPage - 1)
}

const goToNext = () => {
  emit('page-change', props.currentPage + 1)
}

const goToPage = (page: number | string) => {
  if (typeof page === 'number') {
    emit('page-change', page)
  }
}
</script>

<template>
  <div class="flex items-center">
    <button @click="goToPrevious" :disabled="currentPage === 1" class="btn join-item">&lt;</button>
    <button
      v-for="page in visiblePages"
      @click="goToPage(page)"
      :key="page"
      :class="{ 'btn-active': page === currentPage }"
      class="btn join-item"
    >
      {{ page }}
    </button>
    <button class="btn join-item" :disabled="currentPage === totalPages" @click="goToNext">
      &gt;
    </button>
    <div class="ml-[10px] font-[Roboto]">
      <span class="font-[700] text-bw-100">{{ currentPage }}</span>
      <span class="text-bw-300"> / {{ totalPages }}</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.join-item {
  border-radius: 50% !important;
  background-color: #e8e8e8;
  padding: 0 !important;
  padding-bottom: 2px !important; // 如果沒有這行，數字感覺無法完全置中
  width: 30px !important;
  height: 30px !important;
  min-height: 30px !important;
  margin-right: 10px;
  &.btn-active {
    background-color: theme('colors.main-700');
    color: white;
    border-color: theme('colors.main-700');
  }
}
</style>
