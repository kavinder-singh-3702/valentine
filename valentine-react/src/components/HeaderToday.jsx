import { formatLongDate, formatMonthDay } from '../utils/valentineDate'

function phaseCopy(phase) {
  if (phase === 'before') {
    return 'Before Week'
  }

  if (phase === 'after') {
    return 'After Week'
  }

  return 'Valentine Week Live'
}

export default function HeaderToday({ today, weekState, previewMode = false }) {
  const { phase, todayIndex, days } = weekState

  let headline = 'Today is part of our Valentine story.'
  let subline = 'Every day has a unique surprise.'
  let previewNote = ''

  if (todayIndex >= 0) {
    const todayDay = days[todayIndex]
    headline = `Today is ${todayDay.name} (${formatMonthDay(todayDay.calendarDate)})`
    subline = `${todayDay.teaser} For you, Babbu and Billauta.`
  } else if (phase === 'before') {
    const startDay = days[0]
    headline = `Today is before Valentine Week (${formatMonthDay(today)})`
    subline = `Starting soon: ${startDay.name} on ${formatMonthDay(startDay.calendarDate)}.`
  } else {
    const endDay = days[days.length - 1]
    headline = `Today is after Valentine Week (${formatMonthDay(today)})`
    subline = `Story completed through ${endDay.name} on ${formatMonthDay(endDay.calendarDate)}.`
  }

  if (previewMode) {
    previewNote = 'Preview mode is ON: all days are visible right now for your review.'
  }

  return (
    <header className="hero">
      <p className="hero-phase" role="status" aria-live="polite">
        {phaseCopy(phase)}
      </p>
      <h1 className="hero-title">{headline}</h1>
      <p className="hero-date">{formatLongDate(today)}</p>
      <p className="hero-subline">{subline}</p>
      {previewNote ? <p className="hero-preview-note">{previewNote}</p> : null}
    </header>
  )
}
