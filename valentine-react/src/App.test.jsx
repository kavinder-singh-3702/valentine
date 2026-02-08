import { beforeEach, describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  function unlockStory() {
    window.localStorage.setItem('valentine.entryAccepted', JSON.stringify(true))
  }

  it('shows entry proposal before opening the timeline', () => {
    render(<App todayOverride={new Date('2026-02-08T10:00:00')} />)

    expect(screen.getByRole('heading', { name: /babbu, will you be my valentine/i })).toBeInTheDocument()
    expect(screen.queryByLabelText('Valentine week timeline')).not.toBeInTheDocument()
  })

  it('unlocks timeline after yes on entry proposal', () => {
    render(<App todayOverride={new Date('2026-02-08T10:00:00')} />)

    fireEvent.click(screen.getByRole('button', { name: /yes, open our story/i }))

    expect(screen.getByRole('heading', { name: /today is propose day \(feb 8\)/i })).toBeInTheDocument()
  })

  it('shows Propose Day on February 8, 2026 and keeps all days visible in preview mode', () => {
    unlockStory()
    const { container } = render(<App todayOverride={new Date('2026-02-08T10:00:00')} />)

    expect(screen.getByRole('heading', { name: /today is propose day \(feb 8\)/i })).toBeInTheDocument()
    expect(screen.getByText('A Rose For My Love')).toBeInTheDocument()
    expect(screen.getByText(/I'm late because my laptop gave up/i)).toBeInTheDocument()
    expect(screen.getByText('Sweetness Check')).toBeInTheDocument()
    expect(container.querySelectorAll('.day-chip-preview').length).toBe(8)

    expect(screen.getByText('Chocolate Day')).toBeInTheDocument()
  })

  it('uses Chocolate theme on February 9, 2026', () => {
    unlockStory()
    const { container } = render(<App todayOverride={new Date('2026-02-09T12:00:00')} />)

    expect(container.firstChild).toHaveClass('theme-chocolate')
  })

  it('shows the February 14 special in preview mode without code lock', () => {
    unlockStory()
    render(<App todayOverride={new Date('2026-02-14T12:00:00')} />)

    expect(screen.getByText(/preview mode: the special-code lock is temporarily bypassed/i)).toBeInTheDocument()
    expect(screen.getByText(/favorite forever/i)).toBeInTheDocument()
  })

  it('shows all 8 day cards before the week starts in preview mode', () => {
    unlockStory()
    const { container } = render(<App todayOverride={new Date('2026-02-06T08:00:00')} />)

    expect(container.querySelectorAll('.day-card').length).toBe(8)
    expect(container.querySelectorAll('.day-card-locked').length).toBe(0)
    expect(screen.getByText('A Rose For My Love')).toBeInTheDocument()
  })

  it('still renders all story days after the week ends', () => {
    unlockStory()
    const { container } = render(<App todayOverride={new Date('2026-02-15T08:00:00')} />)

    expect(container.querySelectorAll('.day-card').length).toBe(8)
    expect(screen.getByText('The Final Question')).toBeInTheDocument()
    expect(screen.getByText(/favorite forever/i)).toBeInTheDocument()
  })
})
