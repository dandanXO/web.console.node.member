import type { TiandipengSubPlayType } from '@/types'
import { computed, ref } from 'vue'

// TODO: 需要重命名
export const useTiandipengNavId = () => {
  const currentTiandipengNavId = ref<TiandipengSubPlayType>('TIANLIANPENG')

  const isTianLianpeng = computed(() => currentTiandipengNavId.value === 'TIANLIANPENG')

  /** 如同連碰一樣需要只選球的類型 */
  const isTianLianpengLike = computed(() => false) // TODO: 天碰只有特串連碰屬於 LianpengLike UI

  const isTianZhupeng = computed(() => currentTiandipengNavId.value === 'TIANZHUPENG')

  /** 如同柱碰一樣需要選柱的類型 */
  const isTianZhupengLike = computed(() => isTianLianpeng.value || isTianZhupeng.value)

  return {
    currentTiandipengNavId,
    isTianLianpeng,
    isTianLianpengLike,
    isTianZhupeng,
    isTianZhupengLike,
  }
}
