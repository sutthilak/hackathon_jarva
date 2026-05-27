import React, { useState } from 'react'
import { t } from '../i18n/t'
import TextToSpeech from './TextToSpeech'
import { playCorrectSound, playWrongSound, playCelebrationSound } from '../services/soundService'
import { hapticSuccess, hapticError } from '../services/hapticsService'
import '../styles/Beat2ComprehensionCheck.css'

export default function Beat2ComprehensionCheck({ questionData, onComplete, language }) {
  const [selectedOption, setSelectedOption] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(null)
  const [attemptCount, setAttemptCount] = useState(0)

  // Get answer text in the user's language, fallback chain: language -> sv -> en
  const getTranslation = (obj, fallback = '') => {
    if (!obj) return fallback
    return obj[language] || obj['sv'] || obj['en'] || fallback
  }

  const realAnswer = getTranslation(questionData.realAnswer)
  const onYourBallot = getTranslation(questionData.onYourBallot)

  // Create comprehension question options based on the topic
  // The correct answer is the onYourBallot explanation
  // Wrong answers are distractor options
  const comprehensionOptions = [
    { text: onYourBallot, isCorrect: true },
    {
      text: 'Alla två röster är samma röst, bara presenterad annorlunda.',
      isCorrect: false,
    },
    {
      text: 'Röstningen är frivillig och påverkar ingen på lokala beslut.',
      isCorrect: false,
    },
    {
      text: 'Det spelar ingen roll vilka man röstar på eftersom alla partier gör samma sak.',
      isCorrect: false,
    },
  ]

  // Shuffle options while keeping track of correct index
  const shuffled = [...comprehensionOptions].sort(() => Math.random() - 0.5)
  const correctIndex = shuffled.findIndex(opt => opt.isCorrect === true)

  const handleSubmit = () => {
    if (selectedOption === null) return

    const isAnswerCorrect = selectedOption === correctIndex
    setSubmitted(true)
    setIsCorrect(isAnswerCorrect)

    if (isAnswerCorrect) {
      playCelebrationSound()
      hapticSuccess()
      setTimeout(() => onComplete(50), 1200)
    } else {
      playWrongSound()
      hapticError()
      setAttemptCount(attemptCount + 1)
      if (attemptCount >= 1) {
        // Reveal answer after second wrong attempt
        setTimeout(() => {
          setSelectedOption(correctIndex)
        }, 2000)
      } else {
        // Allow one retry
        setTimeout(() => {
          setSubmitted(false)
          setSelectedOption(null)
        }, 2000)
      }
    }
  }

  return (
    <div
      className={`beat2-container ${isCorrect ? 'correct' : isCorrect === false ? 'incorrect' : ''}`}
    >
      <div className="question-box">
        <TextToSpeech text="Varför är denna fakta viktig för dig?" language={language} />
        <h3 className="question-text">Varför är denna fakta viktig för dig?</h3>

        <div className="options-list">
          {shuffled.map((option, idx) => (
            <label key={idx} className={`option ${selectedOption === idx ? 'selected' : ''}`}>
              <input
                type="radio"
                name="answer"
                value={idx}
                checked={selectedOption === idx}
                onChange={() => setSelectedOption(idx)}
                disabled={submitted && isCorrect !== true}
              />
              <span className="option-text">{option.text}</span>
            </label>
          ))}
        </div>

        {isCorrect === true && submitted && (
          <div className="feedback-box success">
            <p className="feedback-emoji">🎉</p>
            <p className="feedback-text">Perfekt! +50 XP</p>
          </div>
        )}

        {isCorrect === false && submitted && (
          <div className="feedback-box error">
            <p className="feedback-emoji">💭</p>
            <p className="feedback-text">
              {attemptCount >= 1 ? 'Rätt svar är...' : 'Försök igen!'}
            </p>
          </div>
        )}
      </div>

      {!submitted && (
        <button onClick={handleSubmit} className="submit-button" disabled={selectedOption === null}>
          Skicka svar
        </button>
      )}
      {submitted && isCorrect !== true && attemptCount < 2 && (
        <button
          onClick={() => {
            setSubmitted(false)
            setSelectedOption(null)
          }}
          className="retry-button"
        >
          Försök igen
        </button>
      )}
      {submitted && (attemptCount >= 2 || isCorrect) && (
        <button onClick={() => onComplete(isCorrect ? 50 : 0)} className="continue-button">
          Nästa →
        </button>
      )}
    </div>
  )
}
