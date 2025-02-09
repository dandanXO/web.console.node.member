import { computed, ref } from 'vue'
import type { TianpengSubPlayType } from '@/types'

export const useTianpengNavId = () => {
  const currentTianpengNavId = ref<TianpengSubPlayType>('TIANLIANPENG')

  const isTianLianpeng = computed(() => currentTianpengNavId.value === 'TIANLIANPENG')

  // 如同連碰一樣需要只選球的類型
  const isTianLianpengLike = computed(() => isTianLianpeng.value)

  const isTianZhupeng = computed(() => currentTianpengNavId.value === 'TIANZHUPENG')

  // 如同柱碰一樣需要選柱的類型
  const isTianZhupengLike = computed(() => isTianZhupeng.value)

  return {
    currentTianpengNavId,
    isTianLianpeng,
    isTianLianpengLike,
    isTianZhupeng,
    isTianZhupengLike,
  }
}
