import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import BallotGuide from '../../src/components/BallotGuide'

vi.mock('../../src/services/ballotGuideService', () => ({
  generateBallotGuide: vi.fn(() => Promise.resolve({
    headline: 'Your Ballot',
    issues: [{ issue: 'Transport', stake: 'Important', vote_line: 'REGION' }],
    plan: { when: 'Sept 13', where: 'Vallokal', bring: 'ID' },
    closing: 'Vote!'
  }))
}))

describe('BallotGuide', () => {
  it('renders ballot guide', async () => {
    render(<BallotGuide personalisation={['jobs']} onCommit={() => {}} />)
    expect(await screen.findByText('Your Ballot')).toBeInTheDocument()
  })
})
