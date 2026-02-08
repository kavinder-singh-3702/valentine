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
    expect(screen.getByText('Our Story So Far')).toBeInTheDocument()
    expect(screen.getByText('One Hinge Match Changed Everything')).toBeInTheDocument()
  })

  it('shows Propose Day on February 8, 2026 and hides upcoming full cards', () => {
    unlockStory()
    const { container } = render(<App todayOverride={new Date('2026-02-08T10:00:00')} />)

    expect(screen.getByRole('heading', { name: /today is propose day \(feb 8\)/i })).toBeInTheDocument()
    expect(screen.getByText('A Rose For My Love')).toBeInTheDocument()
    expect(screen.getByText(/I'm late because my laptop gave up/i)).toBeInTheDocument()
    expect(screen.queryByText('Choco Mood Check')).not.toBeInTheDocument()
    expect(container.querySelectorAll('.day-chip-locked').length).toBe(6)
    expect(screen.getByText(/come back on feb 9 to check what's waiting for you/i)).toBeInTheDocument()
    expect(screen.getByText('Chocolate Day')).toBeInTheDocument()
  })

  it('uses Chocolate theme on February 9, 2026', () => {
    unlockStory()
    const { container } = render(<App todayOverride={new Date('2026-02-09T12:00:00')} />)

    expect(container.firstChild).toHaveClass('theme-chocolate')
  })

  it('shows the custom scolding line when chocolate 4 is selected', () => {
    unlockStory()
    render(<App todayOverride={new Date('2026-02-09T12:00:00')} />)

    fireEvent.click(screen.getByText('🍫 4'))

    expect(
      screen.getByText('4 chochlate mat kaha mote daat khrab ho jayenge, diet dekh and helathy kha')
    ).toBeInTheDocument()
  })

  it('unlocks the February 14 special only with code 4569', () => {
    unlockStory()
    render(<App todayOverride={new Date('2026-02-14T12:00:00')} />)

    expect(screen.getByLabelText(/enter the special code/i)).toBeInTheDocument()
    expect(screen.queryByText(/favorite forever/i)).not.toBeInTheDocument()

    fireEvent.change(screen.getByLabelText(/enter the special code/i), { target: { value: '1111' } })
    fireEvent.click(screen.getByRole('button', { name: /unlock/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(/not correct yet/i)
    expect(screen.queryByText(/favorite forever/i)).not.toBeInTheDocument()

    fireEvent.change(screen.getByLabelText(/enter the special code/i), { target: { value: '4569' } })
    fireEvent.click(screen.getByRole('button', { name: /unlock/i }))

    expect(screen.getByText(/favorite forever/i)).toBeInTheDocument()
  })

  it('shows only silhouettes before the week starts', () => {
    unlockStory()
    const { container } = render(<App todayOverride={new Date('2026-02-06T08:00:00')} />)

    expect(container.querySelectorAll('.day-chip-locked').length).toBe(8)
    expect(screen.queryByText('A Rose For My Love')).not.toBeInTheDocument()
    expect(screen.getByText(/come back on feb 7 to check what's waiting for you/i)).toBeInTheDocument()
  })

  it('shows all days as past after the week ends', () => {
    unlockStory()
    const { container } = render(<App todayOverride={new Date('2026-02-15T08:00:00')} />)

    expect(container.querySelectorAll('.late-line').length).toBe(8)
    expect(screen.getByText('The Final Question')).toBeInTheDocument()
    expect(screen.getByText(/special surprise locked/i)).toBeInTheDocument()
  })
})
