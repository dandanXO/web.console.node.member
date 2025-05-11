<script setup lang="ts">
import { onMounted } from 'vue'
import { useSocketStore } from '@/stores'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { ErrorCode, type SocketResponseData, type Order, type DetailPlayType } from '@/types'
import { isQuancheTemaZhengmaOrder, isShuangmianPlayType } from '@/utils/play'

import NumberPickerDashboard from '../QuancheTemaZhengmaCommon/NumberPickerDashboard.vue'
import ShuangmianDashboard from '../QuancheTemaZhengmaCommon/ShuangmianDashboard.vue'

const socketStore = useSocketStore()
const { isComponentActive } = useIsComponentActive()
const { showErrorToast } = useFallbackToast()

const bindEvents = () => {
  // WS: 03.99
  socketStore.on('RSP.POST.bet', (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
    if (!isComponentActive.value) return

    const isRspFromQuancheTemaZhengma = data.msg.orders?.every(isQuancheTemaZhengmaOrder)
    const isRspFromShuangmian = data.msg.orders?.every((order) =>
      isShuangmianPlayType(order.play_id as DetailPlayType),
    )
    if (!isRspFromQuancheTemaZhengma && !isRspFromShuangmian) {
      if (data.err !== ErrorCode.success) {
        showErrorToast({
          code: data.msg.code || data.err,
        })
      }
    }
  })
}

onMounted(() => {
  bindEvents()
})
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 xl:justify-center">
    <!-- 選號模組 -->
    <NumberPickerDashboard />

    <ShuangmianDashboard />

    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px] xl:hidden"></div>
  </div>
</template>
