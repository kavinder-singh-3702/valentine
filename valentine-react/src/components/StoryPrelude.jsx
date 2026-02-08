import { useMemo, useState } from 'react'

const STORY_CHAPTERS = [
  {
    dateLabel: 'May 30',
    title: 'One Hinge Match Changed Everything',
    line: 'We matched on Hinge on May 30, and one simple hello became the beginning of us.'
  },
  {
    dateLabel: 'May 30 to June 10',
    title: 'Day and Night, Just Us',
    line: 'From that day, we spoke all day and all night. By June 10, we already knew we were completely, head-over-heels in love.'
  },
  {
    dateLabel: 'June 10',
    title: 'Our First Date, Our First Kiss',
    line: 'We met for the first time, nervous and shy like two strangers, but happy in every second with each other. Then came our first kiss, and Domino\'s became the place of our best first date.'
  },
  {
    dateLabel: 'After That',
    title: 'A Real Team',
    line: 'From gym sessions to everyday activities, doing life with you made even ordinary days feel special.'
  },
  {
    dateLabel: 'This Valentine',
    title: 'Distance Could Not Touch This Love',
    line: 'Last year I could not celebrate Valentine\'s with you. This year, even with miles between us, you are closer to my heart than ever.',
    extraLine:
      'You have a hold on my heart I could never remove, even if I tried. You are everything I wished for. I may be far from perfect, but I want to give you everything, Billu.'
  }
]

export default function StoryPrelude() {
  const [step, setStep] = useState(0)

  const active = useMemo(() => STORY_CHAPTERS[step], [step])

  const next = () => {
    setStep((current) => {
      if (current >= STORY_CHAPTERS.length - 1) {
        return 0
      }
      return current + 1
    })
  }

  const previous = () => {
    setStep((current) => {
      if (current <= 0) {
        return STORY_CHAPTERS.length - 1
      }
      return current - 1
    })
  }

  return (
    <section className="story-prelude" aria-label="Story prelude">
      <div className="story-header">
        <p className="story-kicker">Our Story So Far</p>
        <p className="story-progress">
          {step + 1} / {STORY_CHAPTERS.length}
        </p>
      </div>

      <h2 className="story-title">{active.title}</h2>
      <p className="story-date">{active.dateLabel}</p>
      <p className="story-line">{active.line}</p>
      {active.extraLine ? <p className="story-line story-line-soft">{active.extraLine}</p> : null}

      <div className="story-pills" aria-label="Story chapter picker">
        {STORY_CHAPTERS.map((chapter, index) => (
          <button
            key={chapter.title}
            type="button"
            className={`story-pill ${index === step ? 'active' : ''}`}
            onClick={() => setStep(index)}
            aria-pressed={index === step}
          >
            {chapter.dateLabel}
          </button>
        ))}
      </div>

      <div className="story-controls">
        <button type="button" className="ghost-button" onClick={previous}>
          Previous chapter
        </button>
        <button type="button" className="ghost-button" onClick={next}>
          {step >= STORY_CHAPTERS.length - 1 ? 'Read from beginning' : 'Next chapter'}
        </button>
      </div>
    </section>
  )
}
