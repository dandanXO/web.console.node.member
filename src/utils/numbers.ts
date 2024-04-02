export const getTwoDigitsNumString = (num: string | number): string => {
  return `${num}`.length < 2 ? `0${num}` : `${num}`
}
