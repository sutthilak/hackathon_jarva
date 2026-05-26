import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Leaderboard from '../../src/components/Leaderboard'

vi.mock('../../src/services/storageService', () => ({
  storageService: {
    getLeaderboard: vi.fn(() => [
      { nickname: 'Alice', score: 100 },
      { nickname: 'Bob', score: 50 }
    ])
  }
}))

describe('Leaderboard', () => {
  it('should render leaderboard', () => {
    render(<Leaderboard />)
    expect(screen.getByText('Alice')).toBeInTheDocument()
  })
})
