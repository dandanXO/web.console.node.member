export const getTwoDigitsTimeFormat = (time: string): string => {
  return `${time}`.length < 2 ? `0${time}` : time
}
