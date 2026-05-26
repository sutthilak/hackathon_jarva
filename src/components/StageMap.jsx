export default function StageMap({ currentStage, stageProgress, onStartStage }) {
  const stages = [
    {
      num: 1,
      title: 'Your everyday',
      description: 'Getting around, school, somewhere to hang out',
      emoji: '🏘️'
    },
    {
      num: 2,
      title: 'Your money & future',
      description: 'Jobs, housing, healthcare, support',
      emoji: '💰'
    },
    {
      num: 3,
      title: 'Your rights & the vote',
      description: 'Who can vote, how to vote, police, migration',
      emoji: '🗳️'
    }
  ]

  return (
    <div className="stage-map">
      <div className="stage-map-container">
        <h1>Your Journey</h1>
        <p className="subtitle">Complete all three stages to unlock your personalized ballot guide.</p>

        <div className="stages-grid">
          {stages.map(stage => {
            const isUnlocked = stage.num <= currentStage
            const isCompleted = stageProgress[stage.num]?.correct === stageProgress[stage.num]?.total && stageProgress[stage.num]?.total > 0
            const progress = stageProgress[stage.num]?.total > 0 ? (stageProgress[stage.num]?.correct / stageProgress[stage.num]?.total) * 100 : 0

            return (
              <div key={stage.num} className={`stage-card ${isUnlocked ? 'unlocked' : 'locked'} ${isCompleted ? 'completed' : ''}`}>
                <div className="stage-icon">{stage.emoji}</div>
                <h2>Stage {stage.num}</h2>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>

                {isUnlocked && (
                  <div className="progress-ring-container">
                    <svg className="progress-ring" viewBox="0 0 120 120" width="120" height="120">
                      <circle cx="60" cy="60" r="50" className="progress-ring-circle" style={{
                        strokeDashoffset: 314 * (1 - progress / 100)
                      }} />
                    </svg>
                    <div className="progress-text">{Math.round(progress)}%</div>
                  </div>
                )}

                {!isUnlocked && (
                  <div className="lock-icon">🔒</div>
                )}

                <button
                  className={`stage-button ${isUnlocked ? 'start' : 'locked'}`}
                  onClick={() => isUnlocked && onStartStage(stage.num)}
                  disabled={!isUnlocked}
                >
                  {isCompleted ? '✓ Completed' : isUnlocked ? 'Start' : 'Locked'}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        .stage-map {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100%;
          padding: 2rem 1rem;
        }

        .stage-map-container {
          max-width: 900px;
          width: 100%;
        }

        .stage-map-container h1 {
          font-size: 1.75rem;
          text-align: center;
          margin-bottom: 0.5rem;
          color: #333;
        }

        .subtitle {
          text-align: center;
          color: #666;
          margin-bottom: 2rem;
          font-style: italic;
        }

        .stages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stage-card {
          background: white;
          border: 2px solid #ddd;
          border-radius: 16px;
          padding: 1.5rem;
          text-align: center;
          transition: all 0.2s;
          position: relative;
        }

        .stage-card.unlocked {
          border-color: #0ea5a5;
          background: linear-gradient(135deg, #f0f9f9 0%, white 100%);
        }

        .stage-card.completed {
          border-color: #10b981;
          background: linear-gradient(135deg, #f0fdf4 0%, white 100%);
        }

        .stage-card.locked {
          border-color: #ddd;
          background: #f9f9f9;
          opacity: 0.7;
        }

        .stage-icon {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }

        .stage-card h2 {
          font-size: 0.875rem;
          color: #999;
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stage-card h3 {
          font-size: 1.25rem;
          color: #333;
          margin: 0.5rem 0 0.75rem 0;
        }

        .stage-card p {
          font-size: 0.9rem;
          color: #666;
          margin: 0 0 1rem 0;
          line-height: 1.4;
        }

        .progress-ring-container {
          position: relative;
          width: 120px;
          height: 120px;
          margin: 1rem auto;
        }

        .progress-ring {
          transform: rotate(-90deg);
        }

        .progress-ring-circle {
          fill: none;
          stroke: #0ea5a5;
          stroke-width: 4;
          stroke-linecap: round;
          stroke-dasharray: 314;
          transition: stroke-dashoffset 0.3s;
        }

        .progress-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 1.25rem;
          font-weight: 700;
          color: #0ea5a5;
        }

        .lock-icon {
          font-size: 2rem;
          margin: 1rem 0;
        }

        .stage-button {
          background: #0ea5a5;
          color: white;
          border: none;
          border-radius: 999px;
          padding: 0.75rem 1.5rem;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.2s;
          width: 100%;
        }

        .stage-button:hover:not(:disabled) {
          background: #0d8a8a;
          transform: scale(1.02);
        }

        .stage-button:disabled {
          background: #ccc;
          cursor: not-allowed;
          opacity: 0.6;
        }

        .stage-button.locked {
          background: #ddd;
          color: #999;
        }
      `}</style>
    </div>
  )
}
