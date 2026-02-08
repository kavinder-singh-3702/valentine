import { VALENTINE_WEEK_DAYS } from '../data/valentineWeek'

const DAY_MS = 24 * 60 * 60 * 1000

function parseMonthDay(monthDay) {
  const [month, day] = monthDay.split('-').map(Number)
  return { month: month - 1, day }
}

function localNoon(year, month, day) {
  return new Date(year, month, day, 12, 0, 0, 0)
}

function normalizeLocalDate(date) {
  return localNoon(date.getFullYear(), date.getMonth(), date.getDate())
}

function getStatusForDate(dayDate, todayDate, phase) {
  if (phase === 'before') {
    return 'future'
  }

  if (phase === 'after') {
    return 'past'
  }

  const dayTime = dayDate.getTime()
  const todayTime = todayDate.getTime()

  if (dayTime < todayTime) {
    return 'past'
  }

  if (dayTime > todayTime) {
    return 'future'
  }

  return 'today'
}

export function getValentineWeekState(today = new Date(), daysSource = VALENTINE_WEEK_DAYS) {
  const normalizedToday = normalizeLocalDate(today)
  const year = normalizedToday.getFullYear()

  const firstDayParts = parseMonthDay(daysSource[0].monthDay)
  const lastDayParts = parseMonthDay(daysSource[daysSource.length - 1].monthDay)

  const start = localNoon(year, firstDayParts.month, firstDayParts.day)
  const end = localNoon(year, lastDayParts.month, lastDayParts.day)

  let phase = 'during'
  if (normalizedToday.getTime() < start.getTime()) {
    phase = 'before'
  } else if (normalizedToday.getTime() > end.getTime()) {
    phase = 'after'
  }

  const days = daysSource.map((day, index) => {
    const dateParts = parseMonthDay(day.monthDay)
    const calendarDate = localNoon(year, dateParts.month, dateParts.day)

    return {
      ...day,
      index,
      calendarDate,
      status: getStatusForDate(calendarDate, normalizedToday, phase)
    }
  })

  const todayIndex = days.findIndex((day) => day.status === 'today')

  return {
    phase,
    todayIndex,
    days,
    daysElapsed: Math.max(0, Math.round((normalizedToday - start) / DAY_MS))
  }
}

export function getThemeKeyForState(weekState) {
  if (weekState.todayIndex >= 0) {
    return weekState.days[weekState.todayIndex].themeKey
  }

  if (weekState.phase === 'before') {
    return 'rose'
  }

  return 'valentine'
}

export function formatLongDate(date, locale = 'en-US') {
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(date)
}

export function formatMonthDay(date, locale = 'en-US') {
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric'
  }).format(date)
}
