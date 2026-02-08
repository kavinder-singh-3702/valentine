import { useState } from 'react'

export default function EnvelopeReveal({ content }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className="envelope-section">
      <div className={`envelope-wrapper ${isOpen ? 'open' : 'close'}`}>
        <div className="envelope" aria-hidden="true">
          <div className="envelope-front flap" />
          <div className="envelope-front pocket" />
          <div className="envelope-letter">
            <p className="envelope-line envelope-greeting">{content.greeting}</p>
            {content.body.map((line) => (
              <p key={line} className="envelope-line">
                {line}
              </p>
            ))}
          </div>
          <div className="envelope-hearts" aria-hidden="true">
            <span className="envelope-heart a1" />
            <span className="envelope-heart a2" />
            <span className="envelope-heart a3" />
          </div>
        </div>
      </div>
      <button
        type="button"
        className="ghost-button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        {isOpen ? 'Close Letter' : 'Open Letter'}
      </button>
    </section>
  )
}
