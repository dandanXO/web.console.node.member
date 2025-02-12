import { computed, ref } from 'vue'
import type { TiandipengSubPlayType } from '@/types'

export const useTiandipengNavId = () => {
  const currentTiandipengNavId = ref<TiandipengSubPlayType>('LIANPENG')

  const isTianLianpeng = computed(() => currentTiandipengNavId.value === 'LIANPENG')

  // 如同連碰一樣需要只選球的類型
  const isTianLianpengLike = computed(() => isTianLianpeng.value)

  const isTianZhupeng = computed(() => currentTiandipengNavId.value === 'ZHUPENG')

  // 如同柱碰一樣需要選柱的類型
  const isTianZhupengLike = computed(() => isTianZhupeng.value)

  return {
    currentTiandipengNavId,
    isTianLianpeng,
    isTianLianpengLike,
    isTianZhupeng,
    isTianZhupengLike,
  }
}
