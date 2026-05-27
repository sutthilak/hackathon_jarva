import { useState, useEffect } from 'react'
import { t } from '../i18n/t'

export default function StageMap({ currentStage, stageProgress, onStartStage, userXP = 0, language = 'sv' }) {
  const [unlockedAnimation, setUnlockedAnimation] = useState({})
  const [completedAnimation, setCompletedAnimation] = useState({})

  useEffect(() => {
    // Animate stage unlock
    if (currentStage > 1) {
      setUnlockedAnimation(prev => ({
        ...prev,
        [currentStage]: true
      }))
    }
  }, [currentStage])

  const stages = [
    {
      num: 1,
      title: t('stage.1.title', language),
      description: t('stage.1.desc', language),
      emoji: '🏘️',
      color: '#0ea5a5',
      xpReward: 50
    },
    {
      num: 2,
      title: t('stage.2.title', language),
      description: t('stage.2.desc', language),
      emoji: '💰',
      color: '#a855a8',
      xpReward: 100
    },
    {
      num: 3,
      title: t('stage.3.title', language),
      description: t('stage.3.desc', language),
      emoji: '🗳️',
      color: '#f97316',
      xpReward: 150
    }
  ]

  return (
    <div className="stage-map-redesigned">
      {/* XP Header */}
      <div className="stage-map-header">
        <h1>{t('stage.headerTitle', language)}</h1>
        <div className="xp-bar">
          <div className="xp-fill" style={{ width: `${Math.min((userXP % 100) / 100 * 100, 100)}%` }}></div>
          <span className="xp-text">{userXP % 100} / 100 XP</span>
        </div>
        <p className="stage-subtitle">{t('stage.subtitle', language)}</p>
      </div>

      <div className="stages-grid">
        {stages.map((stage, idx) => {
          const isUnlocked = stage.num <= currentStage
          const isCompleted = stageProgress[stage.num]?.correct === stageProgress[stage.num]?.total && stageProgress[stage.num]?.total > 0
          const progress = stageProgress[stage.num]?.total > 0 ? (stageProgress[stage.num]?.correct / stageProgress[stage.num]?.total) * 100 : 0

          return (
            <div
              key={stage.num}
              className={`stage-card ${isUnlocked ? 'unlocked' : 'locked'} ${isCompleted ? 'completed' : ''} ${unlockedAnimation[stage.num] ? 'unlock-animate' : ''}`}
              style={{ '--stage-color': stage.color }}
            >
              {/* Connection line to next stage */}
              {idx < stages.length - 1 && (
                <div className={`connection-line ${isCompleted ? 'complete' : ''}`}></div>
              )}

              <div className="stage-content">
                <div className="stage-icon-circle">{stage.emoji}</div>

                <div className="stage-info">
                  <h2>{t('stage.stageLabel', language)} {stage.num}</h2>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>

                {isUnlocked && (
                  <div className="progress-container">
                    <svg className="progress-ring" viewBox="0 0 120 120" width="100" height="100">
                      <circle cx="60" cy="60" r="50" className="progress-ring-bg" />
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        className="progress-ring-circle"
                        style={{
                          strokeDashoffset: 314 * (1 - progress / 100)
                        }}
                      />
                    </svg>
                    <div className="progress-text">{Math.round(progress)}%</div>
                  </div>
                )}

                {!isUnlocked && <div className="lock-badge">{t('stage.locked', language)}</div>}

                {isCompleted && <div className="complete-badge">{t('stage.done', language)}</div>}

                <button
                  className={`stage-button ${isUnlocked ? 'start' : 'locked'}`}
                  onClick={() => isUnlocked && onStartStage(stage.num)}
                  disabled={!isUnlocked}
                >
                  {isCompleted ? t('stage.replay', language) : isUnlocked ? t('stage.start', language) : '🔒'}
                </button>

                {isUnlocked && (
                  <div className="xp-reward">+{stage.xpReward} XP</div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        .stage-map-redesigned {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 2rem 1rem;
          min-height: 100%;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        }

        .stage-map-header {
          text-align: center;
          margin-bottom: 3rem;
          max-width: 600px;
        }

        .stage-map-header h1 {
          font-size: 2rem;
          margin: 0 0 1.5rem;
          color: #333;
        }

        .xp-bar {
          position: relative;
          width: 100%;
          height: 24px;
          background: white;
          border-radius: 999px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          margin-bottom: 1rem;
        }

        .xp-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
          border-radius: 999px;
          transition: width 0.5s ease;
          position: relative;
        }

        .xp-fill::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          animation: shimmer 2s infinite;
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .xp-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-weight: 700;
          color: white;
          text-shadow: 0 1px 2px rgba(0,0,0,0.2);
          font-size: 0.875rem;
        }

        .stage-subtitle {
          color: #666;
          font-style: italic;
          margin: 0;
        }

        .stages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 1000px;
          width: 100%;
          margin-bottom: 2rem;
        }

        .stage-card {
          background: white;
          border: 2px solid #ddd;
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          transition: all 0.3s ease;
          position: relative;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }

        .stage-card.unlocked {
          border-color: var(--stage-color);
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
        }

        .stage-card.completed {
          border-color: #10b981;
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%);
        }

        .stage-card.locked {
          opacity: 0.6;
          border-color: #ddd;
        }

        .stage-card.unlock-animate {
          animation: stageUnlock 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes stageUnlock {
          0% { transform: scale(0.8); opacity: 0; }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); opacity: 1; }
        }

        .connection-line {
          position: absolute;
          right: -2rem;
          top: 50%;
          width: 2rem;
          height: 3px;
          background: #ddd;
          transform: translateY(-50%);
        }

        .connection-line.complete {
          background: #10b981;
        }

        .stage-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .stage-icon-circle {
          font-size: 3rem;
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--stage-color, #667eea) 0%, rgba(102, 126, 234, 0.3) 100%);
          border-radius: 50%;
          animation: iconBounce 2s ease-in-out infinite;
        }

        @keyframes iconBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .stage-info {
          flex: 1;
        }

        .stage-info h2 {
          font-size: 0.875rem;
          color: #999;
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 700;
        }

        .stage-info h3 {
          font-size: 1.25rem;
          color: #333;
          margin: 0.5rem 0;
        }

        .stage-info p {
          color: #666;
          margin: 0;
          font-size: 0.9rem;
        }

        .progress-container {
          position: relative;
          width: 100px;
          height: 100px;
          margin: 1rem 0;
        }

        .progress-ring {
          transform: rotate(-90deg);
        }

        .progress-ring-bg {
          fill: none;
          stroke: #e5e7eb;
          stroke-width: 4;
        }

        .progress-ring-circle {
          fill: none;
          stroke: var(--stage-color, #667eea);
          stroke-width: 4;
          stroke-linecap: round;
          stroke-dasharray: 314;
          transition: stroke-dashoffset 0.5s ease;
        }

        .progress-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--stage-color, #667eea);
        }

        .lock-badge {
          font-size: 2rem;
          margin: 1rem 0;
        }

        .complete-badge {
          font-size: 1.5rem;
          animation: badgePop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes badgePop {
          0% { transform: scale(0); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }

        .stage-button {
          background: var(--stage-color, #667eea);
          color: white;
          border: none;
          border-radius: 12px;
          padding: 0.75rem 1.5rem;
          font-weight: 700;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.2s;
          width: 100%;
          margin-top: 0.5rem;
        }

        .stage-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
        }

        .stage-button:disabled {
          background: #ccc;
          cursor: not-allowed;
          opacity: 0.6;
        }

        .xp-reward {
          font-weight: 700;
          color: #667eea;
          font-size: 0.9rem;
          margin-top: 0.5rem;
        }

        @media (max-width: 700px) {
          .stages-grid {
            grid-template-columns: 1fr;
          }
          .connection-line {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}
