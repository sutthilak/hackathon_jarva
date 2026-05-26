import { describe, it, expect } from 'vitest'
import { generateBallotGuide } from '../../src/services/ballotGuideService'

describe('ballotGuideService', () => {
  it('should handle empty tags', async () => {
    const result = await generateBallotGuide([], 'sv')
    expect(typeof result).toBe('object')
  })
})
