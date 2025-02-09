import { computed, ref } from 'vue'
import type { TianpengSubPlayType } from '@/types'

export const useTianpengNavId = () => {
  const currentTianpengNavId = ref<TianpengSubPlayType>('TIANLIANPENG')

  const isTianLianpeng = computed(() => currentTianpengNavId.value === 'TIANLIANPENG')

  // 如同連碰一樣需要只選球的類型
  const isTianLianpengLike = computed(() => false) // TODO: 天碰只有特串連碰屬於 LianpengLike UI

  const isTianZhupeng = computed(() => currentTianpengNavId.value === 'TIANZHUPENG')

  // 如同柱碰一樣需要選柱的類型
  const isTianZhupengLike = computed(() => isTianLianpeng.value || isTianZhupeng.value)

  return {
    currentTianpengNavId,
    isTianLianpeng,
    isTianLianpengLike,
    isTianZhupeng,
    isTianZhupengLike,
  }
}
