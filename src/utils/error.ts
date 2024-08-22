import { ErrorCode } from '@/types'

/**
 * 檢查錯誤碼是否是特定錯誤系列
 *
 * Example:
 * 錯誤碼 90000 系列涵蓋代碼是 90000~99999
 * 錯誤碼 900 系列涵蓋代碼是 900~999
 */
export function isErrorCodeWithinSeries(value: number, series: ErrorCode): boolean {
  const seriesValue = Number(series)

  if (isNaN(seriesValue)) return false

  const seriesLength = seriesValue.toString().length
  const rangeStart = seriesValue
  const rangeEnd = rangeStart + Math.pow(10, seriesLength) - 1

  return value >= rangeStart && value <= rangeEnd
}
