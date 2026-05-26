import { useState } from 'react'
import { useGameState } from './hooks/useGameState'
import LanguageReadingSelect from './components/LanguageReadingSelect'
import ModeSelect from './components/ModeSelect'
import StageMap from './components/StageMap'
import Round from './components/Round'
import BallotGuide from './components/BallotGuide'
import ErrorBoundary from './components/ErrorBoundary'
import ElectionCountdown from './components/ElectionCountdown'
import Confetti from './components/Confetti'
import Mascot from './components/Mascot'

export default function App() {
  const gameState = useGameState()
  const [showConfetti, setShowConfetti] = useState(false)

  const handleLanguageSelect = (lang, level) => {
    gameState.setLanguage(lang)
    gameState.setReadingLevel(level)
    gameState.setQuizState('modeSelect')
  }

  const handleModeSelect = (mode) => {
    gameState.setQuizState('stageMap')
  }

  const handleStartStage = (stageNum) => {
    gameState.initializeStage(stageNum)
    gameState.setQuizState('quiz')
  }

  const handleQuestionComplete = (qId, isCorrect, points = 0) => {
    gameState.markQuestionAnswered(qId, isCorrect, points)

    if (isCorrect && gameState.isStagComplete()) {
      setShowConfetti(true)
      setTimeout(() => {
        if (gameState.currentStage < 3) {
          gameState.nextStage()
          gameState.setQuizState('stageMap')
        } else {
          gameState.setQuizState('finale')
        }
        setShowConfetti(false)
      }, 2000)
    } else if (!isCorrect) {
      gameState.nextRound()
    } else {
      gameState.nextRound()
    }
  }

  return (
    <ErrorBoundary>
      <div className="app">
        <header className="top-bar">
          <span>Järva Röst 🗳️</span>
          <ElectionCountdown />
          <span>Score: {gameState.score}</span>
        </header>

        <main>
          {gameState.quizState === 'setup' && (
            <LanguageReadingSelect onConfirm={handleLanguageSelect} />
          )}

          {gameState.quizState === 'modeSelect' && (
            <ModeSelect onModeSelect={handleModeSelect} />
          )}

          {gameState.quizState === 'stageMap' && (
            <StageMap
              currentStage={gameState.currentStage}
              stageProgress={gameState.stageProgress}
              onStartStage={handleStartStage}
            />
          )}

          {gameState.quizState === 'quiz' && gameState.stageQuestions.length > 0 && (
            <Round
              question={gameState.stageQuestions[gameState.currentRoundIndex]}
              onComplete={handleQuestionComplete}
            />
          )}

          {gameState.quizState === 'finale' && (
            <BallotGuide
              personalisation={gameState.personalisation}
              language={gameState.language}
              onCommit={(plan) => console.log('Voting commitment:', plan)}
            />
          )}
        </main>

        {showConfetti && <Confetti />}
        <div style={{ position: 'fixed', bottom: '2rem', right: '2rem' }}>
          <Mascot reaction={showConfetti ? 'celebrate' : 'neutral'} />
        </div>
      </div>
    </ErrorBoundary>
  )
}
