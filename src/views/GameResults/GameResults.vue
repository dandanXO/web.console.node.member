<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import BoundedContentCard from '@/components/BoundedContentCard'
import TablePagination from '@/components/TablePagination'
import GameResult, { type Props } from './GameResult.vue'

const { t } = useI18n()

const currentPage = ref(1) // 之後要串接WS
const pageSize = ref(20) // 之後要串接WS
const total = ref(50) // 之後要串接WS

const handleClickFilter = () => {
  const filterValue = {
    pageSize: pageSize.value,
    currentPage: currentPage.value,
  }
  console.log('filter event here...', filterValue)
}

const handleChangePageSize = (size: number) => {
  pageSize.value = size
  currentPage.value = 1 // 換頁後回到第一頁
  console.log('pageSize changed to:', pageSize.value)
  const elm = document.activeElement as HTMLElement
  elm?.blur()
}

const handlePageChange = (page: number) => {
  // 處理換頁事件, 串接 WS 取得資料
  console.log('page changed to:', page)
}

watch(currentPage, (newVal: number) => {
  handlePageChange(newVal)
})

const dataSource: Props[] = [
  {
    span: 'A24045',
    result: {
      general: [1, 2, 3, 4, 20, 31],
      special: [15],
      taihao: [1, 2, 4, 6],
      tesan: [718],
      isBig: true,
      isOdd: true,
    },
  },
  {
    span: 'A24044',

    result: {
      general: [12, 17, 23, 34, 45, 48],
      special: [20],
      taihao: [1, 2, 4, 6],
      tesan: [718],
      isBig: true,
      isOdd: true,
    },
  },
  {
    span: 'A24043',

    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      taihao: [1, 2, 4, 6],
      tesan: [718],
      isBig: true,
      isOdd: true,
    },
  },
]

const pageSizeOptions = [20, 30, 50]
</script>

<template>
  <div class="w-full flex-1 overflow-auto p-[20px]">
    <BoundedContentCard class="min-w-[1400px]">
      <template #header>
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
              <span class="min-w-[50px] text-left font-normal">
                {{ pageSize }}{{ t('gameOrders.pageSize') }}
              </span>
              <div class="arrow-down-icon ml-[5px] h-[16px] w-[16px]"></div>
            </label>
            <ul
              tabindex="0"
              class="menu dropdown-content z-10 w-full rounded-[3px] bg-base-100 p-2 shadow"
            >
              <li v-for="option in pageSizeOptions" :key="option">
                <a @click="handleChangePageSize(option)">
                  {{ option }}{{ t('gameOrders.pageSize') }}
                </a>
              </li>
            </ul>
          </div>

          <button
            @click="handleClickFilter"
            class="btn h-[30px] min-h-0 rounded-[3px] border-none bg-main-700 text-[13px] font-[700] text-white hover:bg-main-900"
          >
            {{ t('gameOrders.filter') }}
          </button>
        </div>
      </template>

      <div class="bg-white">
        <table class="table">
          <thead class="bg-bw-100">
            <tr class="border-none">
              <th class="w-[15%] px-[10px] py-[4px] font-normal">
                <div>
                  {{ t('gameResults.spans') }}
                </div>
              </th>
              <th class="w-[25%] px-[10px] py-[3px] font-normal">
                <div class="flex justify-center">
                  {{ t('gameResults.results') }}
                </div>
              </th>
              <th class="w-auto px-[10px] py-[3px] font-normal">
                <div>
                  {{ t('gameResults.otherInfo') }}
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <GameResult v-for="data in dataSource" :key="data.span" :spanInfo="data" />
          </tbody>
        </table>
      </div>

      <template #footer>
        <TablePagination
          v-model:currentPage="currentPage"
          :pageSize="pageSize"
          :totalCount="total"
        />
      </template>
    </BoundedContentCard>
  </div>
</template>
