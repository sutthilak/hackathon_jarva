import { useState, useEffect } from 'react'
import { generateBallotGuide } from '../services/ballotGuideService'
import '../styles/BallotGuide.css'

export default function BallotGuide({ personalisation, language = 'sv', onCommit }) {
  const [guide, setGuide] = useState(null)
  const [loading, setLoading] = useState(true)
  const [votingDay, setVotingDay] = useState('')
  const [buddy, setBuddy] = useState('')

  useEffect(() => {
    loadGuide()
  }, [personalisation, language])

  async function loadGuide() {
    setLoading(true)
    const generated = await generateBallotGuide(personalisation, language)
    setGuide(generated)
    setLoading(false)
  }

  const handleCommit = () => {
    if (votingDay && buddy) onCommit({ votingDay, buddy })
  }

  const getTranslation = (key) => {
    const translations = {
      sv: {
        loading: 'Skapar din personliga röstguide...',
        votingPlan: 'Din röstplan',
        whenVote: 'När kommer du att rösta?',
        whoToInvite: 'Vem tar du med?',
        commit: '✓ Bekräfta mitt val',
        yourVotes: 'Dina röster',
        electionDay: '13 september 2026',
      },
      en: {
        loading: 'Creating your personal voting guide...',
        votingPlan: 'Your voting plan',
        whenVote: 'When will you vote?',
        whoToInvite: 'Who will you bring?',
        commit: '✓ Confirm my choice',
        yourVotes: 'Your votes',
        electionDay: 'September 13, 2026',
      },
    }
    return translations[language]?.[key] || translations['en'][key]
  }

  if (loading) {
    return (
      <div className="ballot-guide loading-state">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>{getTranslation('loading')}</p>
        </div>
      </div>
    )
  }

  if (!guide) {
    return (
      <div className="ballot-guide error-state">
        <h1>{language === 'sv' ? 'Din röstguide' : 'Your voting guide'}</h1>
        <p>{language === 'sv' ? 'Söndag 13 september 2026.' : 'Sunday, September 13, 2026.'}</p>
      </div>
    )
  }

  return (
    <div className="ballot-guide">
      <div className="guide-header">
        <h1>{guide.headline || (language === 'sv' ? 'Din röstguide' : 'Your voting guide')}</h1>
        {guide.summary && <p className="guide-summary">{guide.summary}</p>}
      </div>

      {guide.issues && guide.issues.length > 0 && (
        <div className="issues-section">
          <h2>{language === 'sv' ? 'Dina intressen' : 'Your interests'}</h2>
          {guide.issues.map((issue, i) => (
            <div key={i} className="issue-card">
              <h3>{issue.issue}</h3>
              {issue.context && <p className="context">{issue.context}</p>}
              {issue.parties && issue.parties.length > 0 && (
                <div className="parties-list">
                  {issue.parties.map((party, j) => (
                    <p key={j} className="party-item">• {party}</p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {guide.your_votes && (
        <div className="votes-section">
          <h2>{getTranslation('yourVotes')}</h2>
          <div className="votes-grid">
            {guide.your_votes.kommun && (
              <div className="vote-card kommun">
                <h4>Kommun</h4>
                <p>{guide.your_votes.kommun}</p>
              </div>
            )}
            {guide.your_votes.region && (
              <div className="vote-card region">
                <h4>Region</h4>
                <p>{guide.your_votes.region}</p>
              </div>
            )}
            {guide.your_votes.riksdag && (
              <div className="vote-card riksdag">
                <h4>Riksdag</h4>
                <p>{guide.your_votes.riksdag}</p>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="plan-card">
        <h2>{getTranslation('votingPlan')}</h2>
        {guide.plan && (
          <div className="plan-info">
            {guide.plan.when && (
              <p>
                <strong>📅 {language === 'sv' ? 'När:' : 'When:'}</strong> {guide.plan.when}
              </p>
            )}
            {guide.plan.where && (
              <p>
                <strong>📍 {language === 'sv' ? 'Var:' : 'Where:'}</strong> {guide.plan.where}
              </p>
            )}
            {guide.plan.bring && (
              <p>
                <strong>💳 {language === 'sv' ? 'Ta med:' : 'Bring:'}</strong> {guide.plan.bring}
              </p>
            )}
          </div>
        )}

        <div className="form-section">
          <label className="form-group">
            <span>{getTranslation('whenVote')}</span>
            <input
              type="date"
              value={votingDay}
              onChange={(e) => setVotingDay(e.target.value)}
              min="2026-09-13"
              max="2026-09-20"
            />
          </label>
          <label className="form-group">
            <span>{getTranslation('whoToInvite')}</span>
            <input
              type="text"
              placeholder={language === 'sv' ? 'Namn på vän' : 'Friend name'}
              value={buddy}
              onChange={(e) => setBuddy(e.target.value)}
            />
          </label>
          <button
            className="commit-button"
            onClick={handleCommit}
            disabled={!votingDay || !buddy}
          >
            {getTranslation('commit')}
          </button>
        </div>
      </div>

      {guide.closing && (
        <div className="closing-banner">
          <p>{guide.closing}</p>
        </div>
      )}
    </div>
  )
}
