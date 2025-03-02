<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import BoundedContentCard from '@/components/BoundedContentCard'
import TablePagination from '@/components/TablePagination'
import { useGameStore } from '@/stores'
import GameResultList from './GameResultList.vue'

const { t } = useI18n()
const gameStore = useGameStore()
const currentPage = ref(1) // 之後要串接WS
const pageSize = ref(20) // 之後要串接WS
const total = ref(50) // 之後要串接WS
const orderBy = ref('newest')

const orderByOptions = [
  {
    label: t('gameResults.newest'),
    value: 'newest',
  },
  {
    label: t('gameResults.oldest'),
    value: 'oldest',
  },
]

const currentGameName = computed(() => {
  if (!gameStore.currentGameId || gameStore.currentGameId === 'ALL') {
    return ''
  }
  return t(`games.${gameStore.currentGameId}`)
})

const handleClickFilter = () => {
  const filterValue = {
    pageSize: pageSize.value,
    currentPage: currentPage.value,
  }
  console.log('filter event here...', filterValue)
}

const handleChangeOrderBy = (value: string) => {
  orderBy.value = value
  currentPage.value = 1
  const elm = document.activeElement as HTMLElement
  elm?.blur()
}

const handleChangeGame = (gameId: string) => {
  gameStore.currentGameId = gameId
  currentPage.value = 1
  const elm = document.activeElement as HTMLElement
  elm?.blur()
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

const pageSizeOptions = [20, 30, 50]
</script>

<template>
  <div class="max-h-full w-full flex-1 overflow-auto p-[20px]">
    <BoundedContentCard class="mx-auto max-w-[1360px]">
      <template #header>
        <div class="font-[Montserrat] text-[14px] text-white">
          {{ t('gameResults.results') }} -
          <span class="font-700 text-main-700">{{ currentGameName }}</span>
        </div>

        <div class="flex items-center gap-[8px]">
          <div class="font-noto-sans-tc text-[13px] font-[500] text-white">
            {{ $t('gameOrders.game') }}
          </div>
          <div class="dropdown dropdown-end h-[30px]">
            <label
              tabindex="0"
              role="button"
              class="btn h-full min-h-0 rounded-[3px] border-none bg-bw-100 pl-[10px] pr-[5px] text-txt-base hover:bg-bw-100"
            >
              <span class="font-normal">
                {{ $t(`games.${gameStore.currentGameInfo?.id}`) }}
              </span>
              <div class="arrow-down-icon h-[13px] w-[13px]"></div>
            </label>
            <ul
              tabindex="0"
              class="menu dropdown-content z-10 w-full rounded-[3px] bg-base-100 px-0 shadow"
            >
              <li v-for="game in gameStore.gameInfoList" :key="game.id">
                <a @click="handleChangeGame(game.id)"> {{ game.name }} </a>
              </li>
            </ul>
          </div>
          <div class="h-[17px] w-[2px] bg-[#C0C0C0]"></div>
          <div class="font-[Montserrat] text-[14px] text-white">
            {{ t('gameResults.orderBy') }}
          </div>
          <div class="dropdown dropdown-end h-[30px]">
            <label
              tabindex="0"
              role="button"
              class="btn h-full min-h-0 rounded-[3px] border-none bg-bw-100 pl-[10px] pr-[5px] text-txt-base hover:bg-bw-100"
            >
              <span class="text-left font-normal">
                {{ orderByOptions.find((option) => option.value === orderBy)?.label }}
              </span>
              <div class="arrow-down-icon ml-[5px] h-[13px] w-[13px]"></div>
            </label>
            <ul
              tabindex="0"
              class="menu dropdown-content z-10 w-full rounded-[3px] bg-base-100 px-0 shadow"
            >
              <li v-for="option in orderByOptions" :key="option.value">
                <a @click="handleChangeOrderBy(option.value)">
                  {{ option.label }}
                </a>
              </li>
            </ul>
          </div>
          <div class="h-[17px] w-[2px] bg-[#C0C0C0]"></div>
          <div class="w= dropdown dropdown-end h-[30px]">
            <label
              tabindex="0"
              role="button"
              class="btn h-full min-h-0 rounded-[3px] border-none bg-bw-100 pl-[10px] pr-[5px] text-txt-base hover:bg-bw-100"
            >
              <span class="text-left font-normal">
                {{ pageSize }}{{ t('gameOrders.pageSize') }}
              </span>
              <div class="arrow-down-icon ml-[5px] h-[13px] w-[13px]"></div>
            </label>
            <ul
              tabindex="0"
              class="menu dropdown-content z-10 w-full rounded-[3px] bg-base-100 px-0 shadow"
            >
              <li v-for="option in pageSizeOptions" :key="option">
                <a @click="handleChangePageSize(option)">
                  {{ option }}{{ t('gameOrders.pageSize') }}
                </a>
              </li>
            </ul>
          </div>

          <label
            class="input input-sm flex h-[30px] w-[163px] items-center rounded-[3px] bg-bw-100 px-[10px] py-[2px] text-[13px]"
          >
            <input
              :placeholder="t('gameResults.inputSpan')"
              class="flex-1 bg-transparent font-noto-sans-tc font-[400] focus:border-none focus:outline-none focus:placeholder:text-transparent"
            />
            <div
              @click="handleClickFilter"
              class="query-icon ml-[-10px] h-[16px] w-[16px] shrink-0 cursor-pointer"
            ></div>
          </label>
        </div>
      </template>

      <div class="bg-white">
        <GameResultList />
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

<style lang="scss" scoped>
.arrow-down-icon {
  mask: url('@/assets/images/arrow-down-icon.svg');
  mask-size: cover;
  mask-position: center;
  background-color: #848484;
}

.query-icon {
  mask: url('@/assets/images/query-icon.svg');
  mask-size: cover;
  mask-position: center;
  background-color: #848484;
}
</style>
