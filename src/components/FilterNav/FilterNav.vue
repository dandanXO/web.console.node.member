<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

import TablePagination from '@/components/TablePagination'

interface Tab {
  label: string
  value: string
}

const props = withDefaults(
  defineProps<{
    title: string
    tabs?: Tab[]
    activeTab?: string
    onTabChange?: (tab: Tab) => void
    statusTabs?: Tab[]
    activeStatusTab?: string
    onStatusTabChange?: (tab: Tab) => void
    pageSizeOptions?: number[]
    onFilterClick: () => void
  }>(),
  {
    tabs: () => [],
    activeTab: '',
    onTabChange: () => {},
    statusTabs: () => [],
    activeStatusTab: '',
    onStatusTabChange: () => {},
    pageSizeOptions: () => [20, 30, 50],
  },
)

const { t } = useI18n()

const currentTab = ref(props.activeTab)
const currentStatusTab = ref(props.activeStatusTab)
const pageSize = ref(props.pageSizeOptions[0])
const currentPage = ref(1)
const totalPages = ref(10)

const handleClickTab = (tab: Tab) => {
  currentTab.value = tab.value
  props.onTabChange(tab)
}

const handleClickStatusTab = (tab: Tab) => {
  currentStatusTab.value = tab.value
  props.onStatusTabChange(tab)
}

const changePageSize = (size: number) => {
  pageSize.value = size

  const elm = document.activeElement as HTMLElement
  elm?.blur()
}

const handlePageChange = (page: number) => {
  currentPage.value = page
}
</script>
<template>
  <div class="w-full flex-1 p-[20px]">
    <div class="card flex-1">
      <div
        class="flex w-full items-center justify-between rounded-t-[var(--rounded-box)] bg-bw-800 px-[15px] py-[8px]"
      >
        <div class="font-[Montserrat] text-[14px] text-white">
          {{ title }}
        </div>
        <div class="flex items-center gap-[8px]">
          <div class="result-tabs tabs-m tabs-bordered flex items-center gap-[10px]" role="tablist">
            <button
              v-for="tab in tabs"
              :key="tab.value"
              role="tab"
              class="tab text-[13px] font-[700]"
              :class="{ 'tab-active': currentTab === tab.value }"
              @click="() => handleClickTab(tab)"
            >
              {{ tab.label }}
            </button>
          </div>
        </div>
        <div class="flex items-center gap-[8px]">
          <div
            v-if="statusTabs && statusTabs.length > 0"
            class="result-tabs tabs-m tabs-boxed tabs ml-auto flex h-[30px] items-center gap-0 rounded-[3px] bg-bw-100 p-[1px]"
            role="tablist"
          >
            <button
              v-for="tab in statusTabs"
              :key="tab.value"
              role="tab"
              class="tab h-full min-w-[85px] text-[13px] font-[700]"
              :class="{ 'tab-active': activeStatusTab === tab.value }"
              @click="() => handleClickStatusTab(tab)"
            >
              {{ tab.label }}
            </button>
          </div>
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
                <a @click="changePageSize(option)">
                  {{ option }}{{ t('gameReceipts.pageSize') }}
                </a>
              </li>
            </ul>
          </div>

          <button
            @click="onFilterClick"
            class="btn h-[30px] min-h-0 rounded-[3px] border-none bg-main-700 text-[13px] font-[700] text-white hover:bg-main-900"
          >
            {{ t('gameReceipts.filter') }}
          </button>
        </div>
      </div>
    </div>
    <div class="card-body bg-white p-0">
      <slot></slot>
    </div>
    <div
      class="flex w-full items-center justify-center rounded-b-[var(--rounded-box)] bg-bw-800 px-[15px] py-[8px]"
    >
      <TablePagination
        :currentPage="currentPage"
        :totalPages="totalPages"
        @page-change="handlePageChange"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.arrow-down-icon {
  mask: url('@/assets/images/arrow-down-icon.svg');
  mask-size: cover;
  mask-position: center;
  background-color: #848484;
}
.delete-icon {
  mask: url('@/assets/images/delete-bet-icon.svg');
  mask-size: cover;
  mask-position: center;
  background-color: theme('colors.bw-200');

  &:hover {
    background-color: theme('colors.bw-800');
  }
}
</style>

<style lang="scss">
/* Override daisyUI tabs CSS */
.result-tabs.tabs-bordered {
  & > button.tab {
    border-color: transparent;
    color: theme('colors.bw-200');
    border-bottom-width: 2px;
  }

  & > button.tab.tab-active {
    color: white;
    border-color: theme('colors.main-400');
  }
}

/* Override daisyUI tabs-boxed CSS */
.result-tabs.tabs-boxed {
  & > button.tab {
    color: theme('colors.txt-base');
    border-radius: 3px;
  }

  & > button.tab.tab-active {
    color: white;
    background-color: theme('colors.main-900');

    &:hover {
      color: white;
    }
  }
}

/* Add these styles for the dropdown */
.dropdown .btn {
  font-size: 13px;
  font-weight: 700;
}

.dropdown-content {
  font-size: 13px;
}
</style>
