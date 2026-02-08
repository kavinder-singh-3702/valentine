const NO_MESSAGES = [
  'Are you sure?',
  'Really sure??',
  'Think again?',
  'Pookie please...',
  'Just one yes?',
  'If you say no, I will be sad...',
  'Very very sad...',
  'Okay I will stop... maybe',
  'Last chance to say yes ❤️'
]

export default function PlayfulProposal({ prompt, noClickCount, onNo, onYes, accepted }) {
  const noLabel = noClickCount === 0 ? 'No' : NO_MESSAGES[(noClickCount - 1) % NO_MESSAGES.length]
  const yesScale = Math.min(1 + noClickCount * 0.15, 2.35)

  return (
    <section className="proposal-box">
      <p className="proposal-prompt">{prompt}</p>
      <div className="proposal-buttons">
        <button
          type="button"
          className="proposal-yes"
          style={{ transform: `scale(${yesScale})` }}
          onClick={onYes}
          aria-label="Say yes"
        >
          Yes
        </button>
        <button type="button" className="proposal-no" onClick={onNo} aria-label="Say no for now">
          {noLabel}
        </button>
      </div>
      {accepted ? <p className="proposal-success">You said yes. My heart is doing cartwheels.</p> : null}
    </section>
  )
}
