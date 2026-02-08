import { describe, expect, it } from 'vitest'
import { getThemeKeyForState, getValentineWeekState } from './valentineDate'

describe('getValentineWeekState', () => {
  it('maps February 8, 2026 to Propose Day with correct statuses', () => {
    const state = getValentineWeekState(new Date('2026-02-08T10:00:00'))

    expect(state.phase).toBe('during')
    expect(state.todayIndex).toBe(1)
    expect(state.days[0].status).toBe('past')
    expect(state.days[1].status).toBe('today')
    expect(state.days[2].status).toBe('future')
    expect(state.days[1].name).toBe('Propose Day')
  })

  it('switches theme key based on current day', () => {
    const state = getValentineWeekState(new Date('2026-02-09T12:00:00'))

    expect(state.todayIndex).toBe(2)
    expect(getThemeKeyForState(state)).toBe('chocolate')
  })

  it('marks all days as future before the week', () => {
    const state = getValentineWeekState(new Date('2026-02-06T09:00:00'))

    expect(state.phase).toBe('before')
    expect(state.todayIndex).toBe(-1)
    expect(state.days.every((day) => day.status === 'future')).toBe(true)
  })

  it('marks all days as past after the week', () => {
    const state = getValentineWeekState(new Date('2026-02-15T09:00:00'))

    expect(state.phase).toBe('after')
    expect(state.todayIndex).toBe(-1)
    expect(state.days.every((day) => day.status === 'past')).toBe(true)
  })
})
