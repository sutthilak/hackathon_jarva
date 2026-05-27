import { useState } from 'react'
import { t } from '../i18n/t'

export default function ModeSelect({ onModeSelect, userXP = 0, streak = 0, language = 'sv' }) {
  const [hoveredMode, setHoveredMode] = useState(null)
  const [selectedMode, setSelectedMode] = useState(null)

  const handleModeSelect = (mode) => {
    setSelectedMode(mode)
    // Trigger confetti animation (we'll add the library later)
    setTimeout(() => onModeSelect(mode), 300)
  }

  return (
    <div className="mode-select-redesigned">
      {/* Header with XP & Streak */}
      <div className="mode-header">
        <h1>{t('mode.title', language)}</h1>
        <div className="header-stats">
          <div className="stat">
            <span className="stat-icon">⭐</span>
            <span className="stat-value">{userXP} XP</span>
          </div>
          {streak > 0 && (
            <div className="stat streak">
              <span className="stat-icon">🔥</span>
              <span className="stat-value">{streak}</span>
            </div>
          )}
        </div>
      </div>

      <p className="mode-subtitle">{t('mode.subtitle', language)}</p>

      <div className="mode-cards-container">
        {/* LEARN MODE */}
        <button
          className={`mode-card learn ${hoveredMode === 'learn' ? 'hovered' : ''} ${selectedMode === 'learn' ? 'selected' : ''}`}
          onClick={() => handleModeSelect('learn')}
          onMouseEnter={() => setHoveredMode('learn')}
          onMouseLeave={() => setHoveredMode(null)}
        >
          <div className="mode-header-inner">
            <span className="mode-emoji">📚</span>
            <h2>{t('mode.learn.title', language)}</h2>
            <span className="mode-badge">{t('mode.learn.badge', language)}</span>
          </div>

          <p className="mode-tagline">{t('mode.learn.tagline', language)}</p>

          <div className="mode-features">
            <div className="feature">
              <span className="feature-icon">🌍</span>
              <span>{t('mode.feature.languages', language)}</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🎧</span>
              <span>{t('mode.feature.listen', language)}</span>
            </div>
            <div className="feature">
              <span className="feature-icon">⏱️</span>
              <span>{t('mode.feature.pace', language)}</span>
            </div>
            <div className="feature">
              <span className="feature-icon">📋</span>
              <span>{t('mode.feature.guide', language)}</span>
            </div>
          </div>

          <div className="mode-cta">{t('mode.cta.start', language)}</div>
        </button>

        {/* LIGHTNING MODE */}
        <button
          className={`mode-card lightning ${hoveredMode === 'lightning' ? 'hovered' : ''} ${selectedMode === 'lightning' ? 'selected' : ''}`}
          onClick={() => handleModeSelect('lightning')}
          onMouseEnter={() => setHoveredMode('lightning')}
          onMouseLeave={() => setHoveredMode(null)}
        >
          <div className="mode-header-inner">
            <span className="mode-emoji">⚡</span>
            <h2>{t('mode.lightning.title', language)}</h2>
            <span className="mode-badge unlock-soon">{t('mode.lightning.badge', language)}</span>
          </div>

          <p className="mode-tagline">{t('mode.lightning.tagline', language)}</p>

          <div className="mode-features">
            <div className="feature">
              <span className="feature-icon">⏰</span>
              <span>{t('mode.feature.timer', language)}</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🏆</span>
              <span>{t('mode.feature.compScore', language)}</span>
            </div>
            <div className="feature">
              <span className="feature-icon">📊</span>
              <span>{t('mode.feature.leaderboard', language)}</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🔗</span>
              <span>{t('mode.feature.share', language)}</span>
            </div>
          </div>

          <div className="mode-cta">{t('mode.cta.locked', language)}</div>
        </button>
      </div>

      <p className="mode-note">{t('mode.note', language)}</p>

      <style>{`
        .mode-select-redesigned {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100%;
          padding: 2rem 1rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          position: relative;
          overflow: hidden;
        }

        /* Animated background effect */
        .mode-select-redesigned::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
                      radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%);
          pointer-events: none;
          animation: gradientShift 15s ease infinite;
        }

        @keyframes gradientShift {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(10px, 10px); }
        }

        .mode-header {
          position: relative;
          z-index: 1;
          text-align: center;
          margin-bottom: 1rem;
          width: 100%;
          max-width: 600px;
        }

        .mode-header h1 {
          font-size: 2rem;
          margin: 0;
          color: white;
          text-shadow: 0 2px 10px rgba(0,0,0,0.2);
        }

        .header-stats {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-top: 0.75rem;
        }

        .stat {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          color: white;
          font-weight: 600;
        }

        .stat.streak {
          animation: streakPulse 1.5s ease-in-out infinite;
        }

        @keyframes streakPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .stat-icon {
          font-size: 1.25rem;
        }

        .mode-subtitle {
          color: rgba(255,255,255,0.9);
          font-size: 1rem;
          margin: 1rem 0 2rem;
          position: relative;
          z-index: 1;
        }

        .mode-cards-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          max-width: 700px;
          width: 100%;
          margin-bottom: 2rem;
          position: relative;
          z-index: 1;
        }

        .mode-card {
          background: white;
          border: none;
          border-radius: 20px;
          padding: 2rem 1.5rem;
          text-align: left;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          display: flex;
          flex-direction: column;
          gap: 1rem;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          position: relative;
          overflow: hidden;
        }

        .mode-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.5s;
        }

        .mode-card:hover::before {
          left: 100%;
        }

        .mode-card.hovered {
          transform: translateY(-8px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.2);
        }

        .mode-card.selected {
          transform: scale(1.02);
          border: 3px solid #667eea;
        }

        .mode-card.learn {
          border: 2px solid #667eea;
          background: linear-gradient(135deg, #f5f7ff 0%, #f0f1ff 100%);
        }

        .mode-card.learn.hovered {
          border-color: #667eea;
          background: linear-gradient(135deg, #eef2ff 0%, #e8ebff 100%);
        }

        .mode-card.lightning {
          border: 2px solid #fbbf24;
          background: linear-gradient(135deg, #fffbf0 0%, #fffahe 100%);
          opacity: 0.7;
        }

        .mode-card.lightning .mode-cta {
          color: #999;
        }

        .mode-header-inner {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .mode-emoji {
          font-size: 2.5rem;
          line-height: 1;
        }

        .mode-card h2 {
          font-size: 1.5rem;
          margin: 0;
          color: #333;
        }

        .mode-badge {
          display: inline-block;
          background: #10b981;
          color: white;
          padding: 0.3rem 0.8rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 700;
          width: fit-content;
        }

        .mode-badge.unlock-soon {
          background: #ccc;
          color: #666;
        }

        .mode-tagline {
          font-size: 0.95rem;
          color: #666;
          margin: 0;
          line-height: 1.4;
        }

        .mode-features {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.9rem;
          color: #555;
        }

        .feature-icon {
          font-size: 1.1rem;
        }

        .mode-cta {
          align-self: flex-start;
          font-weight: 700;
          color: #667eea;
          margin-top: 0.5rem;
          transition: all 0.2s;
          font-size: 1rem;
        }

        .mode-card.hovered .mode-cta {
          transform: translateX(4px);
        }

        .mode-note {
          color: rgba(255,255,255,0.8);
          font-size: 0.875rem;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 600px) {
          .mode-header h1 {
            font-size: 1.5rem;
          }
          .mode-card {
            padding: 1.5rem 1rem;
          }
        }
      `}</style>
    </div>
  )
}
