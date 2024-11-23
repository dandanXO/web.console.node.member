import { computed, ref } from 'vue'
import type { XingpengPengType } from '@/types'

export const useXingpengNavId = () => {
  const currentXingpengNavId = ref<XingpengPengType>('LIANPENG')

  const isLianpeng = computed(() => currentXingpengNavId.value === 'LIANPENG')

  const isZhupeng = computed(() => currentXingpengNavId.value === 'ZHUPENG')

  const isLianzhupeng = computed(() => currentXingpengNavId.value === 'LIANZHUPENG')

  const isShuangXingLianZhupeng = computed(
    () => currentXingpengNavId.value === 'SHUANGXINGLIANZHUPENG',
  )

  return {
    currentXingpengNavId,
    isLianpeng,
    isZhupeng,
    isLianzhupeng,
    isShuangXingLianZhupeng,
  }
}
