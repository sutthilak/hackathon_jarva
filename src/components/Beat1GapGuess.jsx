import React, { useState } from 'react'
import { t } from '../i18n/t'
import TextToSpeech from './TextToSpeech'
import { playCorrectSound, playWrongSound } from '../services/soundService'
import { hapticSuccess, hapticError } from '../services/hapticsService'
import '../styles/Beat1GapGuess.css'

export default function Beat1GapGuess({ questionData, onComplete, language }) {
  const [selectedGap, setSelectedGap] = useState(null)
  const [feedback, setFeedback] = useState(null) // 'correct', 'wrong', null
  const [attemptCount, setAttemptCount] = useState(0)

  // Get answer text in the user's language, fallback chain: language -> sv -> en
  const getTranslation = (obj, fallback = '') => {
    if (!obj) return fallback
    return obj[language] || obj['sv'] || obj['en'] || fallback
  }

  const correctAnswer = getTranslation(questionData.realAnswer)
  const gapOptions = questionData.choices || []

  // Find the correct option index
  const correctIndex = gapOptions.findIndex(opt => opt.isCorrect === true)
  const guessPrompt = getTranslation(questionData.guessPrompt)

  const handleSubmit = () => {
    if (selectedGap === null) return

    const selectedOption = gapOptions[selectedGap]

    if (selectedOption.isCorrect) {
      playCorrectSound()
      hapticSuccess()
      setFeedback('correct')
      setTimeout(() => onComplete(25), 600)
    } else {
      playWrongSound()
      hapticError()
      setAttemptCount(attemptCount + 1)
      setFeedback('wrong')

      if (attemptCount >= 1) {
        // Reveal answer after second wrong attempt
        setTimeout(() => {
          setSelectedGap(correctIndex)
          setFeedback('revealed')
        }, 2000)
      } else {
        // Allow one retry
        setTimeout(() => {
          setFeedback(null)
          setSelectedGap(null)
        }, 2000)
      }
    }
  }

  return (
    <div className={`beat1-container ${feedback ? `feedback-${feedback}` : ''}`}>
      <div className="fact-card">
        <TextToSpeech text={guessPrompt} language={language} />
        <p className="fact-text">{guessPrompt}</p>

        <div className="gap-options">
          {gapOptions.map((option, idx) => (
            <label key={idx} className={`gap-option ${selectedGap === idx ? 'selected' : ''}`}>
              <input
                type="radio"
                name="gap"
                value={idx}
                checked={selectedGap === idx}
                onChange={() => setSelectedGap(idx)}
                disabled={feedback === 'correct' || feedback === 'revealed'}
              />
              <span className="option-text">{getTranslation(option)}</span>
            </label>
          ))}
        </div>

        {feedback === 'correct' && (
          <div className="celebration-container">
            <span className="confetti-burst">✨</span>
            <p className="correct-text">Rätt svar! +25 XP</p>
            <p className="explanation">{correctAnswer}</p>
          </div>
        )}

        {feedback === 'wrong' && attemptCount < 2 && (
          <div className="hint-box">
            <p className="hint-text">💡 Försök igen!</p>
          </div>
        )}

        {feedback === 'revealed' && (
          <div className="explanation-box">
            <p className="explanation-text">{correctAnswer}</p>
          </div>
        )}
      </div>

      {feedback !== 'correct' && feedback !== 'revealed' && selectedGap !== null && (
        <button onClick={handleSubmit} className="submit-button">
          Kontrollera svar
        </button>
      )}

      {(feedback === 'correct' || feedback === 'revealed') && (
        <button onClick={() => onComplete(25)} className="continue-button">
          Nästa →
        </button>
      )}
    </div>
  )
}
