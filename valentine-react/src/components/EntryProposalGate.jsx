import { useMemo, useState } from 'react'

const NO_MESSAGES = [
  'Are you sure?',
  'Really sure??',
  'Babbu, think once more?',
  'Please, this is from my whole heart.',
  'One yes and I will smile all week.',
  'If you say no, I will still wait for your yes.',
  'I can be patient, but I hope you say yes.',
  'Last try... please choose yes ❤️'
]

export default function EntryProposalGate({ onAccept }) {
  const [noCount, setNoCount] = useState(0)

  const noLabel = noCount === 0 ? 'No' : NO_MESSAGES[(noCount - 1) % NO_MESSAGES.length]
  const yesScale = Math.min(1 + noCount * 0.16, 2.4)

  const encouragement = useMemo(() => {
    if (noCount === 0) {
      return 'I made this whole story for you, one day at a time.'
    }

    if (noCount < 4) {
      return 'I am not giving up on this question, Babbu.'
    }

    return 'You are worth every attempt, every day, every heartbeat.'
  }, [noCount])

  return (
    <section className="entry-gate" aria-label="Valentine question">
      <p className="entry-kicker">Before the story opens</p>
      <h1 className="entry-title">Babbu, will you be my Valentine?</h1>
      <p className="entry-copy">
        I built this little website like a diary of my heart for my Billauta. Every chapter is for you, every line is
        true, and every day has something special waiting.
      </p>

      <div className="entry-buttons">
        <button
          type="button"
          className="entry-yes"
          style={{ transform: `scale(${yesScale})` }}
          onClick={onAccept}
        >
          Yes, open our story
        </button>
        <button type="button" className="entry-no" onClick={() => setNoCount((count) => count + 1)}>
          {noLabel}
        </button>
      </div>

      <p className="entry-encouragement">{encouragement}</p>

      <div className="entry-gif-wrap" aria-hidden="true">
        <img
          src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbW5lenZyZHI5OXM2eW95b3pmMG40cWVrMDhtNjVuM3A4dGNxa2g2dSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/VM1fcpu2bKs1e2Kdbj/giphy.gif"
          alt=""
        />
      </div>
    </section>
  )
}
