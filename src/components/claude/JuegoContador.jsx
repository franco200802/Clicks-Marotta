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
        // Give the user a brief moment to see "Ya" before the timer kicks in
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

  const getProgressPercent = () => ((GAME_DURATION - timeLeft) / GAME_DURATION) * 100

  return (
    <div className="juego-container">
      <h1 className="juego-title">🎮 JuegoContador</h1>

      {/* Score board */}
      <div className="scoreboard">
        <div className="score-card">
          <span className="score-label">Puntaje Máximo</span>
          <span className="score-value max">{maxScore}</span>
        </div>
        <div className="score-card">
          <span className="score-label">Puntaje Actual</span>
          <span className="score-value current">{currentScore}</span>
        </div>
      </div>

      {/* Countdown / Timer display */}
      <div className="status-area">
        {phase === 'idle' && (
          <p className="status-msg idle">¡Presioná Iniciar para jugar!</p>
        )}

        {phase === 'countdown' && (
          <p className={`status-msg countdown ${countdownMsg === 'Ya' ? 'ya' : ''}`}>
            {countdownMsg}
          </p>
        )}

        {phase === 'playing' && (
          <div className="timer-area">
            <p className="status-msg timer-text">⏱ Tiempo restante</p>
            <div className="time-display">{timeLeft}s</div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${getProgressPercent()}%` }}
              />
            </div>
          </div>
        )}

        {phase === 'finished' && (
          <div className="finished-area">
            <p className="status-msg finished">¡Tiempo!</p>
            {currentScore > 0 && currentScore === maxScore && (
              <p className="new-record">🏆 ¡Nuevo récord!</p>
            )}
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="buttons-area">
        <button
          className="btn btn-start"
          onClick={startGame}
          disabled={isStartDisabled}
        >
          {phase === 'idle' || phase === 'finished' ? '▶ Iniciar' : '⏳ Jugando...'}
        </button>

        <button
          className={`btn btn-click ${!isClickDisabled ? 'active' : ''}`}
          onClick={handleClick}
          disabled={isClickDisabled}
        >
          👆 ¡Clickeame!
        </button>
      </div>
    </div>
  )
}
