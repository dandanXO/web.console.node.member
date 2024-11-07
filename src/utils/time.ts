import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'

dayjs.extend(duration)

export const transformDaysToHours = ({
  days,
  hours,
  minutes,
  seconds,
}: {
  days: number
  hours: number
  minutes: number
  seconds: number
}) => {
  const totalDuration = dayjs.duration({
    days,
    hours,
    minutes,
    seconds,
  })

  return {
    days: 0,
    hours: Math.floor(totalDuration.asHours()),
    minutes: totalDuration.minutes(),
    seconds: totalDuration.seconds(),
  }
}

export const createTimeoutPromise = (
  ms: number,
  message = 'Operation timed out',
): Promise<never> => {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error(message)), ms)
  })
}
