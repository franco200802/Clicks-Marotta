import { useState, useEffect, useRef, useCallback } from 'react'
import './JuegoContador.css'

const COUNTDOWN_MESSAGES = ['Preparados', 'Listos', 'Ya']
const GAME_DURATION = 5

export default function JuegoContador() {
  const [maxScore, setMaxScore] = useState(0)
  const [currentScore, setCurrentScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [countdownMsg, setCountdownMsg] = useState('')
  const [phase, setPhase] = useState('idle') // idle | countdown | playing | finished

  const countdownIndexRef = useRef(0)
  const countdownTimerRef = useRef(null)
  const gameTimerRef = useRef(null)

  const clearAllTimers = useCallback(() => {
    clearInterval(countdownTimerRef.current)
    clearInterval(gameTimerRef.current)
  }, [])

  const startGame = useCallback(() => {
    clearAllTimers()
    setCurrentScore(0)
    setTimeLeft(GAME_DURATION)
    countdownIndexRef.current = 0
    setCountdownMsg(COUNTDOWN_MESSAGES[0])
    setPhase('countdown')
  }, [clearAllTimers])

  // Countdown logic
  useEffect(() => {
    if (phase !== 'countdown') return

    countdownTimerRef.current = setInterval(() => {
      countdownIndexRef.current += 1

      if (countdownIndexRef.current < COUNTDOWN_MESSAGES.length) {
        setCountdownMsg(COUNTDOWN_MESSAGES[countdownIndexRef.current])
      }

      if (countdownIndexRef.current >= COUNTDOWN_MESSAGES.length - 1) {
        clearInterval(countdownTimerRef.current)
        setTimeout(() => setPhase('playing'), 200)
      }
    }, 1000)

    return () => clearInterval(countdownTimerRef.current)
  }, [phase])

  // Game timer logic
  useEffect(() => {
    if (phase !== 'playing') return

    setTimeLeft(GAME_DURATION)

    gameTimerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(gameTimerRef.current)
          setPhase('finished')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(gameTimerRef.current)
  }, [phase])

  // Update max score when game finishes
  useEffect(() => {
    if (phase === 'finished') {
      setMaxScore((prev) => (currentScore > prev ? currentScore : prev))
    }
  }, [phase, currentScore])

  // Cleanup on unmount
  useEffect(() => () => clearAllTimers(), [clearAllTimers])

  const handleClick = useCallback(() => {
    if (phase === 'playing') {
      setCurrentScore((prev) => prev + 1)
    }
  }, [phase])

  const isStartDisabled = phase === 'countdown' || phase === 'playing'
  const isClickDisabled = phase !== 'playing'
  const progressPercent = ((GAME_DURATION - timeLeft) / GAME_DURATION) * 100

  return (
    <div className="gpt-container">
      <header className="gpt-header">
        <div className="gpt-logo">
          <svg width="28" height="28" viewBox="0 0 41 41" fill="none" aria-hidden="true">
            <path d="M37.532 16.87a9.963 9.963 0 0 0-.856-8.184 10.078 10.078 0 0 0-10.855-4.835 9.964 9.964 0 0 0-6.211-2.761 10.079 10.079 0 0 0-9.67 6.977 9.967 9.967 0 0 0-6.65 4.834 10.08 10.08 0 0 0 1.24 11.817 9.965 9.965 0 0 0 .856 8.185 10.079 10.079 0 0 0 10.855 4.835 9.965 9.965 0 0 0 6.211 2.761 10.079 10.079 0 0 0 9.67-6.977 9.967 9.967 0 0 0 6.65-4.834 10.079 10.079 0 0 0-1.24-11.818zm-15.113 21.209a7.473 7.473 0 0 1-4.811-1.73l.24-.136 7.984-4.608a1.328 1.328 0 0 0 .668-1.154v-11.25l3.374 1.949a.12.12 0 0 1 .066.092v9.299a7.505 7.505 0 0 1-7.521 7.538zm-16.152-6.907a7.471 7.471 0 0 1-.894-5.044l.24.144 7.984 4.608a1.327 1.327 0 0 0 1.334 0l9.752-5.633v3.897a.12.12 0 0 1-.048.103l-8.076 4.663a7.505 7.505 0 0 1-10.292-2.738zm-2.104-17.428a7.47 7.47 0 0 1 3.908-3.275l-.001.278v9.217a1.328 1.328 0 0 0 .666 1.154l9.752 5.633-3.374 1.949a.12.12 0 0 1-.114.012l-8.076-4.663a7.505 7.505 0 0 1-2.761-10.305zm27.818 6.447l-9.752-5.634 3.374-1.948a.12.12 0 0 1 .114-.012l8.076 4.663a7.504 7.504 0 0 1-1.158 13.528v-9.494a1.328 1.328 0 0 0-.654-1.103zm3.35-5.043l-.239-.145-7.985-4.607a1.328 1.328 0 0 0-1.334 0l-9.752 5.633v-3.897a.12.12 0 0 1 .048-.103l8.076-4.663a7.504 7.504 0 0 1 11.186 7.782zm-21.063 6.929l-3.375-1.949a.12.12 0 0 1-.065-.092v-9.299a7.504 7.504 0 0 1 12.303-5.756l-.24.136-7.984 4.608a1.328 1.328 0 0 0-.668 1.154l-.001 11.198zm1.831-3.952l4.342-2.507 4.342 2.506v5.013l-4.342 2.507-4.342-2.506V18.125z" fill="currentColor"/>
          </svg>
        </div>
        <h1 className="gpt-title">JuegoContador</h1>
      </header>

      <main className="gpt-main">
        {/* Score cards */}
        <div className="gpt-scores">
          <div className="gpt-score-card">
            <span className="gpt-score-label">Puntaje Máximo</span>
            <span className="gpt-score-number gold">{maxScore}</span>
          </div>
          <div className="gpt-score-divider" />
          <div className="gpt-score-card">
            <span className="gpt-score-label">Puntaje Actual</span>
            <span className="gpt-score-number green">{currentScore}</span>
          </div>
        </div>

        {/* Status display */}
        <div className="gpt-status">
          {phase === 'idle' && (
            <p className="gpt-hint">Presioná <strong>Iniciar</strong> para comenzar</p>
          )}

          {phase === 'countdown' && (
            <div className="gpt-countdown" key={countdownMsg}>
              <span className={countdownMsg === 'Ya' ? 'gpt-ya' : ''}>{countdownMsg}</span>
            </div>
          )}

          {phase === 'playing' && (
            <div className="gpt-playing">
              <div className="gpt-time-ring">
                <svg viewBox="0 0 80 80" className="gpt-ring-svg">
                  <circle cx="40" cy="40" r="34" className="gpt-ring-bg" />
                  <circle
                    cx="40" cy="40" r="34"
                    className="gpt-ring-fill"
                    strokeDasharray={`${2 * Math.PI * 34}`}
                    strokeDashoffset={`${2 * Math.PI * 34 * (progressPercent / 100)}`}
                  />
                </svg>
                <span className="gpt-ring-num">{timeLeft}</span>
              </div>
              <p className="gpt-time-label">segundos restantes</p>
            </div>
          )}

          {phase === 'finished' && (
            <div className="gpt-finished">
              <p className="gpt-finished-msg">¡Tiempo!</p>
              {currentScore > 0 && currentScore === maxScore && (
                <p className="gpt-record">🏆 ¡Nuevo récord!</p>
              )}
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="gpt-buttons">
          <button
            className="gpt-btn gpt-btn-start"
            onClick={startGame}
            disabled={isStartDisabled}
          >
            {isStartDisabled ? '⏳ Jugando…' : '▶ Iniciar'}
          </button>

          <button
            className={`gpt-btn gpt-btn-click ${!isClickDisabled ? 'enabled' : ''}`}
            onClick={handleClick}
            disabled={isClickDisabled}
          >
            👆 ¡Clickeame!
          </button>
        </div>
      </main>
    </div>
  )
}
