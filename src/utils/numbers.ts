export const getTwoDigitsNumString = (num: string): string => {
  return `${num}`.length < 2 ? `0${num}` : num
}
