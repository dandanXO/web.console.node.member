<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  totalCount: number
  pageSize: number
  dark?: boolean
  showRowsPerPage?: boolean
}

const props = defineProps<Props>()
const currentPage = defineModel<number>('currentPage', { default: 1 })

const totalPages = computed(() => Math.ceil(props.totalCount / props.pageSize))

const visiblePages = computed(() => {
  const delta = 2
  let range: (number | string)[] = []
  for (
    let i = Math.max(2, currentPage.value - delta);
    i <= Math.min(totalPages.value - 1, currentPage.value + delta);
    i++
  ) {
    range.push(i)
  }

  if (currentPage.value - delta > 2) range.unshift('...')
  if (currentPage.value + delta < totalPages.value - 1) range.push('...')

  range.unshift(1)
  if (totalPages.value > 1) range.push(totalPages.value)

  return range
})

const goToPrevious = () => {
  if (currentPage.value > 1) {
    currentPage.value = currentPage.value - 1
  }
}

const goToNext = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value = currentPage.value + 1
  }
}

const goToPage = (page: number | string) => {
  if (typeof page === 'number') {
    currentPage.value = page
  }
}
</script>

<template>
  <div class="flex items-center gap-2.5">
    <div v-if="showRowsPerPage" class="flex-1 text-sm font-medium text-txt-base">
      <span>{{ $t('pagination.showPerPage') }}</span>
      <span class="mx-0.5 text-txt-card-tit">{{ pageSize }}</span>
      <span>{{ $t('pagination.total') }}</span>
      <span class="mx-0.5 text-wave-blue">{{ totalCount }}</span>
      <span>{{ $t('pagination.bet') }}</span>
    </div>

    <button
      @click="goToPrevious"
      class="btn join-item"
      :class="{ disabled: currentPage === 1 }"
      :disabled="currentPage === 1"
    >
      &lt;
    </button>

    <button
      v-for="page in visiblePages"
      @click="goToPage(page)"
      :key="page"
      :class="{ 'btn-active': page === currentPage }"
      class="btn join-item"
    >
      {{ page }}
    </button>

    <button
      @click="goToNext"
      class="btn join-item"
      :class="{ disabled: currentPage === totalPages }"
      :disabled="currentPage === totalPages"
    >
      &gt;
    </button>

    <div class="ml-[10px] font-[Roboto]">
      <span
        class="font-[700]"
        :class="{ 'text-wave-blue': !props.dark, 'text-bw-100': props.dark }"
      >
        {{ currentPage }}
      </span>
      <span :class="{ 'text-txt-card-base': props.dark, 'text-bw-300': !props.dark }">
        / {{ totalPages }}
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.join-item {
  color: theme('colors.txt-card-base');
  background-color: #e8e8e8;
  padding: 0 !important;
  width: 30px !important;
  height: 30px !important;
  min-height: 30px !important;
  border: none;
  border-radius: 50% !important;

  &.btn-active {
    background-color: theme('colors.main-700');
    color: white;
  }

  &.disabled {
    background-color: theme('colors.bw-200');
    color: theme('colors.bw-100');
    z-index: 0;
  }
}
</style>
