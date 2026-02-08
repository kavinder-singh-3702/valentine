import { useEffect, useRef, useState } from 'react'
import EnvelopeReveal from './EnvelopeReveal'
import PlayfulProposal from './PlayfulProposal'
import CelebrationScreen from './CelebrationScreen'
import { formatMonthDay } from '../utils/valentineDate'

const SPECIAL_VALENTINE_CODE = '4569'
const CHOCO_SCOLD_MESSAGE = '4 chochlate mat kaha mote daat khrab ho jayenge, diet dekh and helathy kha'

function RoseBloom({ content }) {
  const [isOpen, setIsOpen] = useState(false)
  const [roseLevel, setRoseLevel] = useState(1)
  const bouquetLevels = content.bouquetLevels ?? [
    'Budget bouquet',
    'Decent bouquet',
    'Soft romantic bouquet',
    'Premium red roses',
    'Queen bouquet unlocked'
  ]
  const activeBouquet = bouquetLevels[Math.min(roseLevel - 1, bouquetLevels.length - 1)]
  const roseEmojis = Array.from({ length: Math.min(roseLevel + 2, 9) }, (_, index) => index)
  const petals = Array.from({ length: 12 }, (_, index) => index)

  return (
    <div className="mini-interaction rose-experience">
      <button type="button" className="ghost-button" onClick={() => setIsOpen((prev) => !prev)}>
        {isOpen ? 'Hide my confession' : content.buttonLabel}
      </button>
      <div className={`rose-quote ${isOpen ? 'show' : ''}`}>
        <p className="rose-main">{content.intro}</p>
        {content.confession ? <p className="rose-confession">{content.confession}</p> : null}
        {isOpen ? (
          <>
            <div className="rose-stage" aria-hidden="true">
              {petals.map((petal) => (
                <span
                  key={`petal-${petal}`}
                  className="rose-petal"
                  style={{
                    '--left': `${6 + (petal % 6) * 16}%`,
                    '--delay': `${(petal % 5) * 0.28}s`,
                    '--duration': `${3.2 + (petal % 3) * 0.5}s`
                  }}
                >
                  ✿
                </span>
              ))}
              {roseEmojis.map((rose) => (
                <span
                  key={`rose-${rose}`}
                  className="rose-bloom"
                  style={{
                    '--left': `${8 + rose * 10}%`,
                    '--delay': `${rose * 0.18}s`,
                    '--size': `${1.24 + (rose % 3) * 0.16}rem`
                  }}
                >
                  🌹
                </span>
              ))}
            </div>

            <p className="rose-level">
              Bouquet level: <strong>{activeBouquet}</strong>
            </p>

            <button
              type="button"
              className="ghost-button rose-upgrade"
              onClick={() => setRoseLevel((current) => Math.min(current + 1, bouquetLevels.length))}
              disabled={roseLevel >= bouquetLevels.length}
            >
              {roseLevel >= bouquetLevels.length ? 'Maximum roses unlocked' : content.upgradeLabel ?? 'Upgrade bouquet'}
            </button>

            <ul>
              {content.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </div>
  )
}

function ChocolateReveal({ content }) {
  const [selected, setSelected] = useState(-1)
  const [sweetnessScore, setSweetnessScore] = useState(0)
  const [pickCount, setPickCount] = useState(0)
  const isScoldChoice = selected === 3
  const revealMessage = isScoldChoice
    ? CHOCO_SCOLD_MESSAGE
    : content.surprises[selected]
  const flirtyMessage = selected >= 0 ? content.flirtyReplies?.[selected] : ''
  const chocoDrops = Array.from({ length: Math.max(4, Math.min(sweetnessScore, 18)) }, (_, index) => index)

  const pickChocolate = (index) => {
    setSelected(index)
    setSweetnessScore((current) => Math.min(current + index + 1, 20))
    setPickCount((current) => current + 1)
  }

  return (
    <div className="mini-interaction choco-experience">
      <p className="choco-intro">{content.intro}</p>
      {content.tease ? <p className="choco-tease">{content.tease}</p> : null}

      <div className="choco-grid">
        {content.surprises.map((_, index) => (
          <button
            key={`choco-${index}`}
            type="button"
            className="choco-piece"
            onClick={() => pickChocolate(index)}
          >
            🍫 {index + 1}
          </button>
        ))}
      </div>

      <div className="choco-stage" aria-hidden="true">
        {chocoDrops.map((drop) => (
          <span
            key={`choco-drop-${drop}`}
            className="choco-drop"
            style={{
              '--left': `${6 + (drop % 6) * 16}%`,
              '--delay': `${(drop % 5) * 0.16}s`,
              '--duration': `${2.8 + (drop % 4) * 0.35}s`
            }}
          >
            🍫
          </span>
        ))}
        {pickCount >= 3 ? <span className="choco-heart">💘</span> : null}
      </div>

      <div className="meter" aria-label="Chocolate mood meter" role="progressbar" aria-valuenow={sweetnessScore * 5}>
        <span style={{ width: `${Math.min((sweetnessScore / 20) * 100, 100)}%` }} />
      </div>
      <p className="choco-level">
        Mood meter: <strong>{content.moodLevels?.[Math.min(Math.floor(sweetnessScore / 5), 4)] ?? 'Bas warm-up chal raha hai'}</strong>
      </p>

      {selected >= 0 ? <p className={`reveal-copy ${isScoldChoice ? 'reveal-copy-scold' : ''}`}>{revealMessage}</p> : null}
      {flirtyMessage ? <p className="choco-flirty">{flirtyMessage}</p> : null}
    </div>
  )
}

function TeddyHug({ content }) {
  const [hugs, setHugs] = useState(0)
  const levelIndex = Math.min(Math.floor(hugs / 3), content.milestones.length - 1)
  const progress = Math.min((hugs / 12) * 100, 100)

  return (
    <div className="mini-interaction">
      <p>{content.intro}</p>
      <button type="button" className="ghost-button" onClick={() => setHugs((value) => value + 1)}>
        Send Hug
      </button>
      <div className="meter" aria-label="Hug meter" role="progressbar" aria-valuenow={Math.round(progress)}>
        <span style={{ width: `${progress}%` }} />
      </div>
      <p className="reveal-copy">
        {hugs === 0 ? 'No hugs yet. Tap to begin.' : `${content.milestones[levelIndex]} (${hugs} hugs sent)`}
      </p>
    </div>
  )
}

function PromiseFlip({ content }) {
  const [openItems, setOpenItems] = useState(() => content.promises.map(() => false))

  const toggleItem = (index) => {
    setOpenItems((current) => current.map((item, itemIndex) => (itemIndex === index ? !item : item)))
  }

  return (
    <div className="mini-interaction promise-list">
      {content.promises.map((promise, index) => (
        <button
          key={promise}
          type="button"
          className={`promise-item ${openItems[index] ? 'open' : ''}`}
          onClick={() => toggleItem(index)}
          aria-expanded={openItems[index]}
        >
          <span>{openItems[index] ? '✓' : '•'} Promise {index + 1}</span>
          {openItems[index] ? <strong>{promise}</strong> : null}
        </button>
      ))}
    </div>
  )
}

function HugHold({ content }) {
  const [progress, setProgress] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const timerRef = useRef(null)
  const tickRef = useRef(null)
  const startRef = useRef(0)

  const clearTimers = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }

    if (tickRef.current) {
      window.clearInterval(tickRef.current)
      tickRef.current = null
    }
  }

  const stopHold = () => {
    if (revealed) {
      return
    }

    clearTimers()
    setProgress(0)
  }

  const startHold = () => {
    if (revealed || timerRef.current) {
      return
    }

    startRef.current = Date.now()
    tickRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startRef.current
      setProgress(Math.min((elapsed / 2000) * 100, 100))
    }, 80)

    timerRef.current = window.setTimeout(() => {
      setProgress(100)
      setRevealed(true)
      clearTimers()
    }, 2000)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
      }
      if (tickRef.current) {
        window.clearInterval(tickRef.current)
      }
    }
  }, [])

  return (
    <div className="mini-interaction">
      <p>{content.intro}</p>
      <button
        type="button"
        className="ghost-button"
        onMouseDown={startHold}
        onMouseUp={stopHold}
        onMouseLeave={stopHold}
        onTouchStart={startHold}
        onTouchEnd={stopHold}
      >
        Hold To Hug
      </button>
      <div className="meter" aria-label="Hug hold meter" role="progressbar" aria-valuenow={Math.round(progress)}>
        <span style={{ width: `${progress}%` }} />
      </div>
      {revealed ? <p className="reveal-copy">{content.reveal}</p> : null}
    </div>
  )
}

function KissVoucher({ content }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <div className="mini-interaction">
      <button type="button" className="ghost-button" onClick={() => setRevealed((prev) => !prev)}>
        {revealed ? 'Hide Voucher' : 'Reveal Voucher'}
      </button>
      <div className={`voucher ${revealed ? 'show' : ''}`}>{revealed ? content.voucher : 'Tap to reveal your surprise.'}</div>
    </div>
  )
}

function statusLabel(status) {
  if (status === 'preview') {
    return 'Preview'
  }

  if (status === 'today') {
    return 'Today'
  }

  if (status === 'past') {
    return 'Past (Late)'
  }

  return 'Locked'
}

function ValentineDaySecret({ day, proposalState, previewMode = false }) {
  const [code, setCode] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  if (previewMode) {
    return (
      <div className="final-interaction">
        <p className="secret-preview-note">
          Preview mode: the special-code lock is temporarily bypassed. Later this will open only on Feb 14 with code
          4569.
        </p>
        <PlayfulProposal
          prompt={day.content.prompt}
          noClickCount={proposalState.noClickCount}
          onNo={proposalState.onNo}
          onYes={proposalState.onYes}
          accepted={proposalState.accepted}
        />
        {proposalState.accepted ? <CelebrationScreen /> : null}
      </div>
    )
  }

  const handleUnlock = () => {
    if (code.trim() === SPECIAL_VALENTINE_CODE) {
      setIsUnlocked(true)
      setErrorMessage('')
      return
    }

    setErrorMessage('That code is not correct yet. Try again, Babbu.')
  }

  if (day.status !== 'today') {
    return (
      <div className="secret-lock" role="status" aria-live="polite">
        <p className="secret-title">Special surprise locked</p>
        <p className="secret-copy">
          This chapter opens only on February 14 with your special code.
        </p>
      </div>
    )
  }

  if (!isUnlocked) {
    return (
      <form
        className="secret-code-form"
        onSubmit={(event) => {
          event.preventDefault()
          handleUnlock()
        }}
      >
        <label htmlFor="valentine-special-code" className="secret-label">
          Enter the special code to open today&apos;s surprise
        </label>
        <div className="secret-row">
          <input
            id="valentine-special-code"
            type="password"
            className="secret-input"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={4}
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="••••"
            autoComplete="off"
          />
          <button type="submit" className="ghost-button">
            Unlock
          </button>
        </div>
        <p className="secret-hint">This one is 4 digits.</p>
        {errorMessage ? (
          <p role="alert" className="secret-error">
            {errorMessage}
          </p>
        ) : null}
      </form>
    )
  }

  return (
    <div className="final-interaction">
      <PlayfulProposal
        prompt={day.content.prompt}
        noClickCount={proposalState.noClickCount}
        onNo={proposalState.onNo}
        onYes={proposalState.onYes}
        accepted={proposalState.accepted}
      />
      {proposalState.accepted ? <CelebrationScreen /> : null}
    </div>
  )
}

function renderInteraction(day, proposalState, previewMode) {
  switch (day.interactionType) {
    case 'roseBloom':
      return <RoseBloom content={day.content} />
    case 'envelopeReveal':
      return <EnvelopeReveal content={day.content} />
    case 'chocoReveal':
      return <ChocolateReveal content={day.content} />
    case 'teddyHug':
      return <TeddyHug content={day.content} />
    case 'promiseFlip':
      return <PromiseFlip content={day.content} />
    case 'hugHold':
      return <HugHold content={day.content} />
    case 'kissVoucher':
      return <KissVoucher content={day.content} />
    case 'finalProposal':
      return <ValentineDaySecret day={day} proposalState={proposalState} previewMode={previewMode} />
    default:
      return null
  }
}

export default function DayCard({ day, proposalState, previewMode = false }) {
  const chipType = previewMode ? 'preview' : day.status

  return (
    <article className={`day-card day-card-${day.status} day-theme-${day.themeKey}`}>
      <div className="day-card-head">
        <p className={`day-chip day-chip-${chipType}`}>{statusLabel(chipType)}</p>
        <p className="day-date">{formatMonthDay(day.calendarDate)}</p>
      </div>
      <h2 className="day-title">{day.name}</h2>
      <p className="day-subtitle">{day.title}</p>

      {day.status === 'past' ? <p className="late-line">{day.lateLine}</p> : null}
      {day.status === 'today' ? <p className="today-line">This is your chapter for today, Babbu.</p> : null}
      {previewMode && day.status === 'future' ? (
        <p className="today-line">Preview mode: this chapter will be date-locked later.</p>
      ) : null}

      <div className="interaction-shell">{renderInteraction(day, proposalState, previewMode)}</div>
    </article>
  )
}
