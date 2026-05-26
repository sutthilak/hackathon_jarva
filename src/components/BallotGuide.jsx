import { useState, useEffect } from 'react'
import { generateBallotGuide } from '../services/ballotGuideService'
import { CIVICS_LEVELS } from '../data/civicsMappings'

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

  if (loading) return <div className="ballot-guide"><p>Loading...</p></div>
  if (!guide) return <div className="ballot-guide"><h1>Din röstguide</h1><p>Söndag 13 september 2026.</p></div>

  return (
    <div className="ballot-guide">
      <h1>{guide.headline || 'Din röstguide'}</h1>
      {guide.issues?.map((issue, i) => (
        <div key={i} className="issue-card">
          <h3>{issue.issue}</h3>
          <p>{issue.stake}</p>
          <p><strong>{issue.vote_line}</strong></p>
        </div>
      ))}
      <div className="plan-card">
        <h2>Your voting plan</h2>
        <p>{guide.plan?.when}</p>
        <p>{guide.plan?.where}</p>
        <p>{guide.plan?.bring}</p>
        <label>
          When will you vote?
          <input type="date" value={votingDay} onChange={(e) => setVotingDay(e.target.value)} />
        </label>
        <label>
          Who will you bring?
          <input type="text" placeholder="Friend name" value={buddy} onChange={(e) => setBuddy(e.target.value)} />
        </label>
        <button onClick={handleCommit} disabled={!votingDay || !buddy}>✓ Commit</button>
      </div>
      <p><strong>{guide.closing}</strong></p>
    </div>
  )
}
