import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import StageMap from '../../src/components/StageMap'

describe('StageMap (Redesigned)', () => {
  const mockOnStartStage = vi.fn()
  const defaultProps = {
    currentStage: 1,
    stageProgress: {
      1: { total: 6, correct: 0 },
      2: { total: 0, correct: 0 },
      3: { total: 0, correct: 0 }
    },
    onStartStage: mockOnStartStage,
    userXP: 150
  }

  it('should display XP progress bar', () => {
    const { container } = render(<StageMap {...defaultProps} />)

    const xpText = container.querySelector('.xp-text')
    expect(xpText).toHaveTextContent('50')
    expect(xpText).toHaveTextContent('100 XP')
  })

  it('should render all three stages with emojis and descriptions', () => {
    render(<StageMap {...defaultProps} />)

    expect(screen.getByText('Din vardag')).toBeInTheDocument()
    expect(screen.getByText('Pengar & framtid')).toBeInTheDocument()
    expect(screen.getByText('Röst & rättigheter')).toBeInTheDocument()
  })

  it('should unlock stages progressively and show animations', () => {
    const { rerender } = render(<StageMap {...defaultProps} currentStage={1} />)

    const lockedBadges = screen.getAllByText('🔒 Låst')
    expect(lockedBadges.length).toBeGreaterThan(0)

    rerender(<StageMap {...defaultProps} currentStage={2} />)

    const startButtons = screen.getAllByRole('button')
    expect(startButtons.length).toBeGreaterThan(0)
  })

  it('should show XP rewards for unlocked stages', () => {
    render(<StageMap {...defaultProps} currentStage={3} />)

    expect(screen.getByText('+50 XP')).toBeInTheDocument()
    expect(screen.getByText('+100 XP')).toBeInTheDocument()
    expect(screen.getByText('+150 XP')).toBeInTheDocument()
  })

  it('should show completion status with checkmark', () => {
    const completedProps = {
      ...defaultProps,
      stageProgress: {
        1: { total: 6, correct: 6 },
        2: { total: 0, correct: 0 },
        3: { total: 0, correct: 0 }
      }
    }

    render(<StageMap {...completedProps} />)

    expect(screen.getByText('✅ Klar!')).toBeInTheDocument()
  })
})
