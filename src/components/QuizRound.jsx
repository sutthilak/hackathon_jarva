import React, { useState } from 'react'
import Beat1GapGuess from './Beat1GapGuess'
import Beat2ComprehensionCheck from './Beat2ComprehensionCheck'
import { useGameState } from '../hooks/useGameState'
import '../styles/QuizRound.css'

export default function QuizRound({ questionData, onComplete, language }) {
  const { userXP, setUserXP } = useGameState()
  const [currentBeat, setCurrentBeat] = useState(1)
  const [beat1XPEarned, setBeat1XPEarned] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleBeat1Complete = (earnedXP) => {
    setBeat1XPEarned(earnedXP)
    setIsAnimating(true)
    setTimeout(() => {
      setIsAnimating(false)
      setCurrentBeat(2)
    }, 600)
  }

  const handleBeat2Complete = (earnedXP) => {
    const totalXP = beat1XPEarned + earnedXP
    setUserXP(userXP + totalXP)
    setTimeout(() => {
      onComplete(questionData.id, earnedXP > 0, totalXP)
    }, 800)
  }

  return (
    <div className={`quiz-round ${isAnimating ? 'beat-transition' : ''}`}>
      <div className="quiz-header">
        <span className="beat-indicator">Beat {currentBeat}</span>
        <div className="beat-description">
          {currentBeat === 1 ? '🎯 Fylla luckan' : '🧠 Fördjupningsfråga'}
        </div>
      </div>

      {currentBeat === 1 ? (
        <Beat1GapGuess
          questionData={questionData}
          onComplete={handleBeat1Complete}
          language={language}
        />
      ) : (
        <Beat2ComprehensionCheck
          questionData={questionData}
          onComplete={handleBeat2Complete}
          language={language}
        />
      )}

      <div className="xp-badge">
        <span className="xp-label">+{beat1XPEarned} XP denna runda</span>
      </div>
    </div>
  )
}
