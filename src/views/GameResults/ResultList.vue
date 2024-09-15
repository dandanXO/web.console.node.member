<script setup lang="ts">
import { h } from 'vue'
import { useI18n } from 'vue-i18n'

import FilterNav from '@/components/FilterNav'
import Table from '@/components/Table'

import GameSpan from '@/views/GameResults/GameDetail/GameSpan.vue'
import GameBalls from '@/views/GameResults/GameDetail/GameBalls.vue'
import OtherInfo from '@/views/GameResults/GameDetail/OtherInfo.vue'

const { t } = useI18n()

const handleFilterClick = () => {
  console.log('filter')
}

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
</script>

<template>
  <FilterNav :title="t('gameResults.results')" :onFilterClick="handleFilterClick">
    <Table :columns="columns" :dataSource="dataSource" :rowKey="'name'" />
  </FilterNav>
</template>
@/components/FilterNav
