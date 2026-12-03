
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import GameControls from './GameControls.jsx'
import DemoHistory from './DemoHistory.jsx'
import NumberScale from './NumberScale.jsx'
import useDiceGame from '../hooks/useDiceGame.js'

import '../style/dice-game.css'
import '../style/dice-board.css'
import '../style/control-panel.css'
import '../style/demo-history.css'

function DiceGame({ onBack }) {
  const navigate = useNavigate()

  const {
    target,
    result,
    history,
    mode,
    setMode,
    updateTarget,
    generateNumber,
    resetGame,
  } = useDiceGame()

  const [isFullscreen, setIsFullscreen] = useState(false)
  const [message, setMessage] = useState('')

  const reachedTarget = result !== null && result >= target
  const matchCount = 101 - target

  useEffect(() => {
    function syncFullscreenState() {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }

    document.addEventListener('fullscreenchange', syncFullscreenState)

    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreenState)
    }
  }, [])

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen()
      } else {
        setMessage('Fullscreen mode is not supported in this browser.')
      }
    } catch {
      setMessage('Could not change fullscreen mode.')
    }
  }

  async function shareDemo() {
    if (!navigator.share) {
      setMessage('Sharing is not supported in this browser.')
      return
    }

    try {
      await navigator.share({
        title: 'Dice number demo',
        text: 'Try the Nexora dice number demo.',
        url: window.location.href,
      })
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        setMessage('Could not share the demo.')
      }
    }
  }

  function handleBack() {
    if (onBack) {
      onBack()
    } else {
      navigate('/casino')
    }
  }

  return (
    <main className="dice-game dice-game--dashboard">

      <header className="game-header game-header--dashboard">

        <button
          className="game-header__back"
          type="button"
          onClick={handleBack}
        >
          <span aria-hidden="true">‹</span> Back
        </button>

        <div
          className="game-header__demo-mode"
          aria-label="Demo mode enabled"
        >
          Demo mode

          <span className="game-header__demo-switch" aria-hidden="true">
            <span />
          </span>
        </div>

        <div className="game-header__actions">

          <button
            className="game-header__icon-button"
            type="button"
            onClick={shareDemo}
            aria-label="Share demo"
            title="Share demo"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v7h14v-7" />
            </svg>
          </button>

          <button
            className={`game-header__icon-button${isFullscreen ? ' is-active' : ''}`}
            type="button"
            onClick={toggleFullscreen}
            aria-label={
              isFullscreen
                ? 'Exit fullscreen mode'
                : 'Enter fullscreen mode'
            }
            title={
              isFullscreen
                ? 'Exit fullscreen mode'
                : 'Enter fullscreen mode'
            }
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M8 8l-5-5m13 5 5-5M3 21l5-5m13 5-5-5" />
            </svg>
          </button>

        </div>
      </header>

      <div className="game-dashboard">

        <GameControls
          target={target}
          result={result}
          mode={mode}
          onTargetChange={updateTarget}
          onModeChange={setMode}
          onGenerate={generateNumber}
          onReset={resetGame}
        />

        <section
          className="game-stage game-stage--dashboard"
          aria-label="Dice roll number display"
        >
          <NumberScale
            target={target}
            result={result}
            reachedTarget={reachedTarget}
            onTargetChange={updateTarget}
          />

          <p className="game-stage__probability">
            {matchCount} of 100 numbers meet or exceed your target ({matchCount}% chance).
          </p>
        </section>

        <DemoHistory history={history} />

      </div>

      <p className="game-dashboard__message" role="status">
        {message}
      </p>

    </main>
  )
}

export default DiceGame
