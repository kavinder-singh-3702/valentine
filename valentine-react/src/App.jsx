import { useEffect, useMemo, useState } from 'react'
import DayCard from './components/DayCard'
import EntryProposalGate from './components/EntryProposalGate'
import HeaderToday from './components/HeaderToday'
import HeartCanvasBackdrop from './components/HeartCanvasBackdrop'
import SilhouetteTimeline from './components/SilhouetteTimeline'
import StoryPrelude from './components/StoryPrelude'
import { getThemeKeyForState, getValentineWeekState } from './utils/valentineDate'
import './styles/themes.css'
import './styles/global.css'

function usePersistentState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      if (stored === null) {
        return defaultValue
      }
      return JSON.parse(stored)
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])

  return [state, setState]
}

function normalizeToday(todayOverride) {
  if (!todayOverride) {
    return new Date()
  }

  if (todayOverride instanceof Date) {
    return todayOverride
  }

  return new Date(todayOverride)
}

export default function App({ todayOverride = null }) {
  const today = useMemo(() => normalizeToday(todayOverride), [todayOverride])
  const weekState = useMemo(() => getValentineWeekState(today), [today])
  const themeKey = useMemo(() => getThemeKeyForState(weekState), [weekState])
  const [entryAccepted, setEntryAccepted] = usePersistentState('valentine.entryAccepted', false)

  const [proposalAccepted, setProposalAccepted] = usePersistentState('valentine.proposalAccepted', false)
  const [noClickCount, setNoClickCount] = usePersistentState('valentine.noClickCount', 0)

  const proposalState = {
    accepted: proposalAccepted,
    noClickCount,
    onNo: () => setNoClickCount((count) => count + 1),
    onYes: () => setProposalAccepted(true)
  }
  const previewAllDays = false

  return (
    <div className={`app-shell theme-${themeKey}`}>
      <HeartCanvasBackdrop />
      <main className="page">
        {entryAccepted ? (
          <>
            <HeaderToday today={today} weekState={weekState} previewMode={previewAllDays} />
            <StoryPrelude />
            <section className="timeline" aria-label="Valentine week timeline">
              {weekState.days.map((day) =>
                !previewAllDays && day.status === 'future' ? (
                  <SilhouetteTimeline key={day.monthDay} day={day} />
                ) : (
                  <DayCard key={day.monthDay} day={day} proposalState={proposalState} previewMode={previewAllDays} />
                )
              )}
            </section>
          </>
        ) : (
          <EntryProposalGate onAccept={() => setEntryAccepted(true)} />
        )}
      </main>
    </div>
  )
}
