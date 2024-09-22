<template>
  <div class="overflow-x-auto bg-white">
    <table class="table">
      <thead class="bg-bw-100">
        <tr class="border-b border-bw-100">
          <th
            v-for="column in columns"
            :key="column.dataIndex as string"
            :style="{ width: column.width ?? 'auto' }"
          >
            <div
              @click="handleSort(column.dataIndex as string)"
              :class="column.headerClass"
              class="flex cursor-pointer items-center"
            >
              {{ column.title }}
              <span v-if="column.sortable" class="ml-1">
                {{ getSortIcon(column.dataIndex as string) }}
              </span>
            </div>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-if="sortedData.length === 0">
          <td :colspan="columns.length" class="py-8 text-center">
            <slot name="empty-state">
              <div class="text-xl">尚無資料</div>
            </slot>
          </td>
        </tr>
        <tr
          v-for="(data, index) in sortedData"
          :key="data[rowKey] || index"
          class="border-b border-bw-100 hover:bg-txt-attention-lightest"
        >
          <td
            v-for="column in columns"
            :key="column.dataIndex as string"
            :class="column.columnClass"
            class="py-4"
          >
            <template v-if="column.render">
              <component :is="column.render(data, { onRowUpdate })" />
            </template>
            <template v-else>
              {{ data[column.dataIndex as string] }}
            </template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

type AdditionalColumnType = 'prefix' | 'action' | undefined | null

interface TableColumnProps<T> {
  dataIndex: keyof T | AdditionalColumnType
  title: string
  render?: (data: T, props?: { onRowUpdate?: (updatedRow: T) => void }) => any
  sortable?: boolean
  width?: string
  headerClass?: string
  columnClass?: string
}

interface Props<T> {
  columns: TableColumnProps<T>[]
  dataSource: T[]
  rowKey: keyof T
  onRowUpdate?: (data: T) => void
}

const props = defineProps<Props<any>>()

const order = ref<'asc' | 'desc'>('asc')
const orderBy = ref<string | null>(null)

const handleSort = (column: string) => {
  if (orderBy.value === column) {
    order.value = order.value === 'asc' ? 'desc' : 'asc'
  } else {
    orderBy.value = column
    order.value = 'asc'
  }
}

const sortedData = computed(() => {
  if (!orderBy.value) return props.dataSource
  return [...props.dataSource].sort((a, b) => {
    if (a[orderBy.value!] < b[orderBy.value!]) return order.value === 'asc' ? -1 : 1
    if (a[orderBy.value!] > b[orderBy.value!]) return order.value === 'asc' ? 1 : -1
    return 0
  })
})

const getSortIcon = (column: string) => {
  if (orderBy.value !== column) return ''
  return order.value === 'asc' ? '↑' : '↓'
}
</script>
