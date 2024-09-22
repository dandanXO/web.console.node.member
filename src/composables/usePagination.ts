import { ref, computed } from 'vue'

export function usePagination(initialPage = 1, initialPageSize = 10) {
  const currentPage = ref(initialPage)
  const pageSize = ref(initialPageSize)
  const total = ref(0)

  const pageCount = computed(() => Math.ceil(total.value / pageSize.value))

  const setTotal = (newTotal: number) => {
    total.value = newTotal
  }

  const goToPage = (page: number) => {
    currentPage.value = page
  }

  const nextPage = () => {
    if (currentPage.value < pageCount.value) {
      currentPage.value++
    }
  }

  const prevPage = () => {
    if (currentPage.value > 1) {
      currentPage.value--
    }
  }

  const changePageSize = (newSize: number) => {
    pageSize.value = newSize
    currentPage.value = 1 // 重置到第一页
  }

  return {
    currentPage,
    pageSize,
    total,
    pageCount,
    setTotal,
    goToPage,
    nextPage,
    prevPage,
    changePageSize,
  }
}
