import schedules from '@/data/therapist-schedules.json'

interface Schedule {
  /** Days of the week the therapist works, 0 = Sunday. */
  days: number[]
  /** Session start hours in 24h IST. */
  hours: number[]
}

export interface NextSlot {
  label: string
  timestamp: number
  isToday: boolean
  isTomorrow: boolean
}

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000
const DAY_MS = 24 * 60 * 60 * 1000
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const getSchedule = (therapistId: string): Schedule | undefined =>
  (schedules as Record<string, Schedule>)[therapistId]

export const formatHour = (hour: number) => `${hour % 12 || 12}:00 ${hour >= 12 ? 'PM' : 'AM'}`

/** Shift a timestamp so its UTC fields read as India Standard Time. */
const toIst = (date: Date) => new Date(date.getTime() + IST_OFFSET_MS)

export const istDateString = (date: Date) => toIst(date).toISOString().slice(0, 10)

/** First bookable slot within the coming week, or null when the therapist has no schedule. */
export function getNextSlot(therapistId: string, now = new Date()): NextSlot | null {
  const schedule = getSchedule(therapistId)
  if (!schedule) return null
  const ist = toIst(now)
  const midnight = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate())

  for (let offset = 0; offset <= 7; offset++) {
    const day = (ist.getUTCDay() + offset) % 7
    if (!schedule.days.includes(day)) continue
    const hour = schedule.hours.find((value) => offset > 0 || value > ist.getUTCHours())
    if (hour === undefined) continue
    const dayLabel = offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : WEEKDAYS[day]
    return {
      label: `Next: ${dayLabel}, ${formatHour(hour)}`,
      timestamp: midnight + offset * DAY_MS + hour * 60 * 60 * 1000 - IST_OFFSET_MS,
      isToday: offset === 0,
      isTomorrow: offset === 1,
    }
  }
  return null
}

/** Bookable start times for a `YYYY-MM-DD` date, skipping hours that have already passed. */
export function getSlotsForDate(therapistId: string, date: string, now = new Date()): string[] {
  const schedule = getSchedule(therapistId)
  if (!schedule || !schedule.days.includes(new Date(`${date}T00:00:00Z`).getUTCDay())) return []
  const isToday = date === istDateString(now)
  const currentHour = toIst(now).getUTCHours()
  return schedule.hours.filter((hour) => !isToday || hour > currentHour).map(formatHour)
}
