import { useState } from 'react'

const PRELUDE_LINES = [
  'Chapter 1: I noticed your smile, Babbu, and my quiet days got louder.',
  'Chapter 2: Every conversation with my Billauta felt like coming home.',
  'Chapter 3: I stopped wishing for perfect days and started wishing for days with you.',
  'Chapter 4: This week is my way of saying what my heart has known for a long time.'
]

export default function StoryPrelude() {
  const [step, setStep] = useState(0)

  const next = () => {
    setStep((current) => {
      if (current >= PRELUDE_LINES.length - 1) {
        return 0
      }

      return current + 1
    })
  }

  return (
    <section className="story-prelude" aria-label="Story prelude">
      <p className="story-kicker">Our Story So Far</p>
      <p className="story-line">{PRELUDE_LINES[step]}</p>
      <div className="story-controls">
        <button type="button" className="ghost-button" onClick={next}>
          {step >= PRELUDE_LINES.length - 1 ? 'Read from beginning' : 'Turn the next page'}
        </button>
        <p className="story-progress">
          {step + 1} / {PRELUDE_LINES.length}
        </p>
      </div>
    </section>
  )
}
