<script setup lang="ts">
import type { OrderDetailSlip } from '@/types'

interface Props {
  slip: OrderDetailSlip
}

defineProps<Props>()
</script>

<template>
  <!-- 球色 投注內容 -->
  <td v-if="slip.play_id === 'QIUSE'" class="text-wave-blue">
    {{ $t(`qiuse.${slip.data.data!.symbol}`) }}
  </td>

  <!-- 雙面 投注內容 -->
  <td v-else-if="slip.play_id.endsWith('_SHUANGMIAN')" class="text-wave-blue">
    {{ $t(`shuangmian.${slip.data.data.symbol}`) }}
  </td>

  <!-- 星碰 投注內容 -->
  <td v-else-if="slip.play_id.startsWith('XINGPENG')" class="text-wave-blue">
    {{ slip.data.data.sets[0].join(', ') }}
  </td>

  <!-- 天地碰 投注內容 -->
  <td v-else-if="slip.play_id.startsWith('TIANDIPENG')" class="text-wave-blue">
    {{ slip.data.data.sets.flat().join(', ') }}
  </td>

  <!-- 多選 投注內容 (TODO: 只知複選) -->
  <td v-else-if="slip.play_id.startsWith('DUOXUAN')" class="text-wave-blue">
    {{ slip.data.data.set.join(', ') }}
  </td>

  <!-- 特尾三 投注內容 -->
  <td
    v-else-if="slip.play_id.startsWith('TEWEI3') || slip.play_id.startsWith('TAIHAO')"
    class="text-wave-blue"
  >
    {{ slip.data.data.symbol }}
  </td>

  <!-- 預設 投注內容 -->
  <td v-else class="text-wave-blue">{{ slip.data.data.number }}</td>
</template>

<style lang="scss" scoped></style>
