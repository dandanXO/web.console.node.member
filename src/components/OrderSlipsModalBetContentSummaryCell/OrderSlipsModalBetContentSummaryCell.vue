<script setup lang="ts">
import { computed } from 'vue'
import { usePlayTypeText } from '@/composables'
import type { Order, OrderDataType } from '@/types'
import {
  ZhupengSlipsContent,
  LianzhupengSlipsContent,
  TiandipengSlipsContent,
} from '@/views/GameOrders/SlipsContent'

interface Props {
  order: Order<OrderDataType<any>>
  isMobile?: boolean
}

const props = defineProps<Props>()

const { getPlayTypeText } = usePlayTypeText()

const playId = computed(() => props.order.data?.play_id)
</script>

<template>
  <td class="align-top">
    <div :class="isMobile ? 'text-bw-100' : 'text-txt-card-base'">
      {{ getPlayTypeText(order) }}
    </div>

    <div :class="isMobile ? 'text-txt-plateB' : 'text-wave-blue'">
      <!-- 球色 -->
      <div v-if="playId === 'QIUSE'">
        {{ order.data?.slips.map((slip: any) => $t(`qiuse.${slip.data!.symbol}`)).join('、') }}
      </div>

      <!-- 雙面 投注內容 -->
      <div v-else-if="playId?.endsWith('_SHUANGMIAN')">
        {{ order.data?.slips.map((slip: any) => $t(`shuangmian.${slip.data!.symbol}`)).join('、') }}
      </div>

      <!-- 星連碰 -->
      <div v-else-if="playId?.match(/XINGPENG\d+_LIANPENG/)">
        {{ order.data?.slips[0].data.sets[0].join(', ') }}
      </div>

      <!-- 星柱碰 -->
      <div v-else-if="playId?.match(/XINGPENG\d+_ZHUPENG/)">
        <ZhupengSlipsContent :order="order" show-all :is-mobile="isMobile" />
      </div>

      <!-- 星連柱碰 -->
      <div v-else-if="playId?.match(/XINGPENG\d+_LIANZHUPENG/)">
        <LianzhupengSlipsContent :order="order" :is-mobile="isMobile" />
      </div>

      <!-- 天地碰 -->
      <div v-else-if="playId?.startsWith('TIANDIPENG')">
        <TiandipengSlipsContent :order="order" show-all :is-mobile="isMobile" />
      </div>

      <!-- 特尾三 -->
      <div v-else-if="playId?.startsWith('TEWEI3') || playId?.startsWith('TAIHAO')">
        {{ order.data?.slips.map((slip: any) => slip.data.symbol).join(', ') }}
      </div>
      <!-- 多選不中-多組 5 6 7 -->
      <div v-else-if="playId?.startsWith('DUOXUANBUZHONG')">
        <!-- 使用 Set 去除重複的投注內容-->
        {{ [...new Set(order.data?.slips.flatMap((slip: any) => slip.data.set))].join(', ') }}
      </div>

      <!-- 預設、正碼、特碼 -->
      <div v-else>
        {{ order.data?.slips.map((slip: any) => slip.data.number).join(', ') }}
      </div>
    </div>
  </td>
</template>

<style lang="scss" scoped></style>
