import { useState, useEffect } from 'react'
import { CIVICS_LEVELS } from '../data/civicsMappings'
import { t } from '../i18n/t'
import { qt } from '../data/questions'

export default function Round({ question, onComplete, onSkip, language = 'sv' }) {
  const [beat, setBeat] = useState(1) // 1 = guess, 2 = comprehension check
  const [guessValue, setGuessValue] = useState('')
  const [selectedChoiceIdx, setSelectedChoiceIdx] = useState(null)
  const [selectedLevel, setSelectedLevel] = useState(null)
  const [showReveal, setShowReveal] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [attempts, setAttempts] = useState(0)

  // Reset local state whenever the question changes so a previous round's
  // reveal/selection doesn't leak into the next one.
  useEffect(() => {
    setBeat(1)
    setGuessValue('')
    setSelectedChoiceIdx(null)
    setSelectedLevel(null)
    setShowReveal(false)
    setFeedbackMessage('')
    setAttempts(0)
  }, [question?.id])

  // Defensive: during quick state transitions the parent can briefly pass
  // an out-of-range index. Render nothing instead of crashing.
  if (!question) return null

  const handleBeat1Submit = () => {
    setShowReveal(true)
    setAttempts(attempts + 1)
  }

  const handleBeat1Continue = () => {
    setBeat(2)
    setShowReveal(false)
  }

  const handleBeat2Submit = () => {
    if (!selectedLevel) {
      setFeedbackMessage(t('round.pleaseSelect', language))
      return
    }

    const isCorrect = question.whoDecides.includes(selectedLevel)

    if (isCorrect) {
      setFeedbackMessage(t('round.correct', language))
      setTimeout(() => {
        onComplete(question.id, true, 10) // 10 points for correct comprehension
      }, 500)
    } else {
      setFeedbackMessage(t('round.tryAgain', language))
      setTimeout(() => {
        onComplete(question.id, false) // Wrong answer, loop back
      }, 1000)
    }
  }

  return (
    <div className="round">
      <div className="round-container">
        {beat === 1 && (
          <div className="beat-1">
            <h2 className="question-prompt">{qt(question.guessPrompt, language)}</h2>
            <p className="subtitle">{t('round.makeGuess', language)}</p>

            <div className="guess-area">
              {question.stockholmComparison ? (
                // Numeric guess with slider
                <div className="slider-guess">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={guessValue || 50}
                    onChange={(e) => setGuessValue(parseInt(e.target.value))}
                    className="slider"
                  />
                  <div className="slider-label">{guessValue || 50}</div>
                </div>
              ) : question.choices ? (
                // Multi-choice for non-numeric questions
                <div className="choices">
                  {question.choices.map((choice, idx) => {
                    const isSelected = selectedChoiceIdx === idx
                    const showResult = showReveal
                    const isCorrect = choice.isCorrect
                    let className = 'choice-button'
                    if (showResult && isCorrect) className += ' correct'
                    else if (showResult && isSelected && !isCorrect) className += ' wrong'
                    else if (isSelected) className += ' selected'
                    return (
                      <button
                        key={idx}
                        className={className}
                        onClick={() => !showReveal && setSelectedChoiceIdx(idx)}
                        disabled={showReveal}
                      >
                        {qt(choice, language)}
                      </button>
                    )
                  })}
                </div>
              ) : (
                // Fallback text input (kept for safety; shouldn't trigger with current data)
                <input
                  type="text"
                  placeholder={t('round.yourAnswerPlaceholder', language)}
                  value={guessValue}
                  onChange={(e) => setGuessValue(e.target.value)}
                  className="text-input"
                />
              )}
            </div>

            {!showReveal && (
              <button
                className="btn-primary"
                onClick={handleBeat1Submit}
                disabled={question.choices && selectedChoiceIdx === null}
              >
                {t('round.revealAnswer', language)}
              </button>
            )}

            {showReveal && (
              <div className="reveal-section">
                <h3 className="real-answer">{t('round.theAnswer', language)} <strong>{qt(question.realAnswer, language)}</strong></h3>
                {question.stockholmComparison && (
                  <div className="comparison">
                    <div className="comparison-item jarva">
                      <span className="label">{t('round.jarva', language)}</span>
                      <span className="value">{question.stockholmComparison.järva} {question.stockholmComparison.unit}</span>
                    </div>
                    <div className="comparison-item stockholm">
                      <span className="label">{t('round.stockholm', language)}</span>
                      <span className="value">{question.stockholmComparison.stockholm} {question.stockholmComparison.unit}</span>
                    </div>
                  </div>
                )}
                <button className="btn-primary" onClick={handleBeat1Continue}>
                  {t('round.nextWhoDecides', language)}
                </button>
              </div>
            )}
          </div>
        )}

        {beat === 2 && (
          <div className="beat-2">
            <div className="question-recap">
              <span className="recap-label">{t('round.theAnswer', language)}</span>
              <strong>{qt(question.realAnswer, language)}</strong>
              <p className="recap-prompt">{qt(question.guessPrompt, language)}</p>
            </div>
            <h2 className="question-prompt">{t('round.whichVoteDecides', language)}</h2>
            <p className="subtitle hint">{t('round.chooseOne', language)}</p>

            <div className="civics-buttons">
              {['kommun', 'region', 'riksdag'].map(level => (
                <button
                  key={level}
                  className={`civics-button ${selectedLevel === level ? 'selected' : ''}`}
                  onClick={() => setSelectedLevel(level)}
                  style={{
                    borderColor: CIVICS_LEVELS[level].color,
                    backgroundColor: selectedLevel === level ? CIVICS_LEVELS[level].color + '20' : 'white'
                  }}
                >
                  <span className="level-label">{t(`civics.${level}.short`, language)}</span>
                  <span className="level-name">{t(`civics.${level}.name`, language)}</span>
                </button>
              ))}
            </div>

            {feedbackMessage && (
              <div className={`feedback ${feedbackMessage.includes('✓') ? 'correct' : 'incorrect'}`}>
                {feedbackMessage}
              </div>
            )}

            {!feedbackMessage && (
              <button className="btn-primary" onClick={handleBeat2Submit}>
                {t('round.submit', language)}
              </button>
            )}

            {attempts > 1 && !feedbackMessage && (
              <p className="hint-text">
                {t('round.hint', language)} {qt(question.onYourBallot, language)}
              </p>
            )}
          </div>
        )}
      </div>

      <style>{`
        .round {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100%;
          padding: 2rem 1rem;
        }

        .round-container {
          max-width: 600px;
          width: 100%;
        }

        .beat-1, .beat-2 {
          animation: fadeIn 0.3s ease-in;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .question-prompt {
          font-size: 1.5rem;
          color: #333;
          margin-bottom: 0.5rem;
        }

        .subtitle {
          color: #666;
          font-style: italic;
          margin-bottom: 1.5rem;
        }

        .guess-area {
          margin: 2rem 0;
        }

        .slider {
          width: 100%;
          height: 6px;
          border-radius: 3px;
          background: linear-gradient(to right, #f0f9f9, #0ea5a5);
          outline: none;
          -webkit-appearance: none;
          margin-bottom: 1rem;
        }

        .slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #0ea5a5;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #0ea5a5;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
          border: none;
        }

        .slider-label {
          text-align: center;
          font-size: 1.5rem;
          font-weight: 700;
          color: #0ea5a5;
        }

        .question-recap {
          background: #f0f9f9;
          border-left: 4px solid #0ea5a5;
          padding: 0.9rem 1.1rem;
          border-radius: 8px;
          margin-bottom: 1.25rem;
          font-size: 0.95rem;
          color: #333;
        }

        .question-recap .recap-label {
          color: #0ea5a5;
          font-weight: 700;
          margin-right: 0.4rem;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .question-recap .recap-prompt {
          margin: 0.5rem 0 0;
          color: #666;
          font-size: 0.9rem;
          font-style: italic;
        }

        .choices {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.6rem;
        }

        .choice-button {
          width: 100%;
          padding: 1rem 1.25rem;
          border: 2px solid #ddd;
          border-radius: 10px;
          background: white;
          font-size: 1rem;
          text-align: left;
          cursor: pointer;
          transition: all 0.15s ease;
          font-family: inherit;
          color: #333;
        }

        .choice-button:hover:not(:disabled) {
          border-color: #0ea5a5;
          background: #f0f9f9;
          transform: translateY(-1px);
        }

        .choice-button.selected {
          border-color: #0ea5a5;
          background: #e6f7f7;
          box-shadow: 0 0 0 3px rgba(14, 165, 165, 0.15);
        }

        .choice-button.correct {
          border-color: #10b981;
          background: #ecfdf5;
          color: #047857;
          font-weight: 600;
        }

        .choice-button.wrong {
          border-color: #f97316;
          background: #fef3f2;
          color: #b45309;
          text-decoration: line-through;
        }

        .choice-button:disabled {
          cursor: default;
        }

        .text-input {
          width: 100%;
          padding: 1rem;
          border: 2px solid #ddd;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.2s;
        }

        .text-input:focus {
          outline: none;
          border-color: #0ea5a5;
        }

        .btn-primary {
          width: 100%;
          background: #0ea5a5;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 1rem;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s;
          margin-top: 1rem;
        }

        .btn-primary:hover {
          background: #0d8a8a;
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }

        .btn-primary:active {
          transform: scale(0.98);
        }

        .reveal-section {
          margin-top: 2rem;
          padding: 1.5rem;
          background: #f0f9f9;
          border-radius: 8px;
          animation: slideUp 0.3s ease-out;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .real-answer {
          font-size: 1.25rem;
          color: #333;
          margin-bottom: 1rem;
        }

        .comparison {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .comparison-item {
          padding: 1rem;
          border-radius: 8px;
          text-align: center;
        }

        .comparison-item.jarva {
          background: #e6f7f7;
          border-left: 4px solid #0ea5a5;
        }

        .comparison-item.stockholm {
          background: #f5f5f5;
          border-left: 4px solid #999;
        }

        .comparison-item .label {
          display: block;
          font-size: 0.875rem;
          color: #666;
          margin-bottom: 0.25rem;
        }

        .comparison-item .value {
          display: block;
          font-size: 1.5rem;
          font-weight: 700;
          color: #333;
        }

        .civics-buttons {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 0.75rem;
          margin: 2rem 0;
        }

        .civics-button {
          padding: 1rem;
          border: 2px solid;
          border-radius: 8px;
          background: white;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          text-align: center;
        }

        .civics-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }

        .civics-button.selected {
          box-shadow: 0 0 0 3px rgba(14, 165, 165, 0.2);
        }

        .level-label {
          font-weight: 700;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .level-name {
          font-size: 0.8rem;
          color: #666;
        }

        .feedback {
          margin-top: 1rem;
          padding: 1rem;
          border-radius: 8px;
          text-align: center;
          font-weight: 600;
          font-size: 1.1rem;
          animation: slideUp 0.3s ease-out;
        }

        .feedback.correct {
          background: #f0fdf4;
          color: #10b981;
          border-left: 4px solid #10b981;
        }

        .feedback.incorrect {
          background: #fef3f2;
          color: #f97316;
          border-left: 4px solid #f97316;
        }

        .hint-text {
          margin-top: 1rem;
          padding: 1rem;
          background: #fef3f2;
          border-radius: 8px;
          font-size: 0.9rem;
          color: #666;
          line-height: 1.5;
          border-left: 4px solid #f97316;
        }
      `}</style>
    </div>
  )
}
