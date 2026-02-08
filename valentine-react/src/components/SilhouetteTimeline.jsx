import { formatMonthDay } from '../utils/valentineDate'

export default function SilhouetteTimeline({ day }) {
  return (
    <article className="day-card day-card-locked" aria-label={`${day.name} locked`}>
      <div className="day-card-head">
        <p className="day-chip day-chip-locked">Locked</p>
        <p className="day-date">{formatMonthDay(day.calendarDate)}</p>
      </div>
      <h2 className="day-title">{day.name}</h2>
      <p className="silhouette-copy">Come back on {formatMonthDay(day.calendarDate)} to check what&apos;s waiting for you.</p>
      <p className="silhouette-copy">{day.teaser}</p>
      <div className="silhouette-bars" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </article>
  )
}
