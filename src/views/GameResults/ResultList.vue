<script setup lang="ts">
import { ref, h } from 'vue'
import { useI18n } from 'vue-i18n'

import Table from '@/components/Table'
import GameCard from '@/components/GameCard'
import TablePagination from '@/components/TablePagination'
import { usePagination } from '@/composables'

import GameSpan from './GameDetail/GameSpan.vue'
import GameBalls from './GameDetail/GameBalls.vue'
import OtherInfo from './GameDetail/OtherInfo.vue'

const { t } = useI18n()

const {
  currentPage,
  pageSize,
  pageCount,
  total,
  setTotal,
  goToPage,
  nextPage,
  prevPage,
  changePageSize,
} = usePagination(1, 20)

setTotal(50)
// const pageSize = ref(20)
// const currentPage = ref(1)
// const totalPages = ref(10)

const handleClickFilter = () => {
  const filterValue = {
    pageSize: pageSize.value,
    currentPage: currentPage.value,
  }
  console.log('filter event here...', filterValue)
}

const handleChangePageSize = (size: number) => {
  changePageSize(size)

  const elm = document.activeElement as HTMLElement
  elm?.blur()
}

const handlePageChange = (page: number) => {
  currentPage.value = page
}

const dataSource = [
  {
    span: 'A24045',
    result: {
      general: [1, 2, 3, 4, 20, 31],
      special: [15],
      taihao: [1, 2, 4, 6],
      tesan: '718',
    },
  },
  {
    span: 'A24044',

    result: {
      general: [12, 17, 23, 34, 45, 48],
      special: [20],
      taihao: [1, 2, 4, 6],
      tesan: '718',
    },
  },
  {
    span: 'A24043',

    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      taihao: [1, 2, 4, 6],
      tesan: '718',
    },
  },
]

const pageSizeOptions = [20, 30, 50]
const columns = [
  {
    title: t('gameResults.spans'),
    dataIndex: 'span',
    sortable: true,
    width: '15%',
    render: (data: any) => {
      return () => h(GameSpan, { spanInfo: data })
    },
  },
  {
    title: t('gameResults.gameNumbers'),
    dataIndex: 'gameNumbers',
    headerClass: 'flex justify-center',
    columnClass: 'flex justify-center',
    width: '25%',
    render: (data: any) => {
      return () => h(GameBalls, { result: data.result })
    },
  },
  {
    title: t('gameResults.otherInfo'),
    dataIndex: 'otherInfo',
    width: 'auto',
    render: (data: any) => {
      return () => h(OtherInfo, { spanInfo: data })
    },
  },
]
</script>

<template>
  <GameCard>
    <template #headerContent>
      <div class="font-[Montserrat] text-[14px] text-white">
        {{ t('gameResults.results') }}
      </div>
      <div class="flex items-center gap-[8px]">
        <div class="dropdown dropdown-end h-[30px]">
          <label
            tabindex="0"
            role="button"
            class="btn h-full min-h-0 rounded-[3px] border-none bg-bw-100 text-txt-base hover:bg-bw-100"
          >
            <span class="min-w-[50px] text-left">
              {{ pageSize }}{{ t('gameReceipts.pageSize') }}
            </span>
            <div class="arrow-down-icon ml-[5px] h-[16px] w-[16px]"></div>
          </label>
          <ul
            tabindex="0"
            class="menu dropdown-content z-10 w-full rounded-[3px] bg-base-100 p-2 shadow"
          >
            <li v-for="option in pageSizeOptions" :key="option">
              <a @click="handleChangePageSize(option)">
                {{ option }}{{ t('gameReceipts.pageSize') }}
              </a>
            </li>
          </ul>
        </div>

        <button
          @click="handleClickFilter"
          class="btn h-[30px] min-h-0 rounded-[3px] border-none bg-main-700 text-[13px] font-[700] text-white hover:bg-main-900"
        >
          {{ t('gameReceipts.filter') }}
        </button>
      </div>
    </template>
    <template #bodyContent>
      <Table :columns="columns" :dataSource="dataSource" :rowKey="'name'" />
    </template>
    <template #footerContent>
      <TablePagination
        :currentPage="currentPage"
        :totalCount="total"
        :pageSize="pageSize"
        :onPageChange="handlePageChange"
      />
    </template>
  </GameCard>
</template>
