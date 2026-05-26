import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import StageMap from '../../src/components/StageMap'

describe('StageMap', () => {
  const mockOnStartStage = vi.fn()
  const defaultProps = {
    currentStage: 1,
    stageProgress: {
      1: { total: 6, correct: 0 },
      2: { total: 0, correct: 0 },
      3: { total: 0, correct: 0 }
    },
    onStartStage: mockOnStartStage
  }

  it('should render all three stages', () => {
    render(<StageMap {...defaultProps} />)
    
    expect(screen.getByText(/Your everyday/)).toBeInTheDocument()
    expect(screen.getByText(/Your money/)).toBeInTheDocument()
    expect(screen.getByText(/Your rights/)).toBeInTheDocument()
  })

  it('should unlock stages up to current stage', () => {
    render(<StageMap {...defaultProps} currentStage={2} />)
    
    const buttons = screen.getAllByRole('button', { name: /Start|Locked/ })
    expect(buttons[0]).not.toBeDisabled() // Stage 1: unlocked
    expect(buttons[1]).not.toBeDisabled() // Stage 2: unlocked
    expect(buttons[2]).toBeDisabled() // Stage 3: locked
  })

  it('should call onStartStage when unlocked stage is clicked', () => {
    render(<StageMap {...defaultProps} currentStage={2} />)
    
    const startButtons = screen.getAllByRole('button', { name: /Start/ })
    fireEvent.click(startButtons[0])
    
    expect(mockOnStartStage).toHaveBeenCalledWith(1)
  })

  it('should show progress ring for unlocked stages', () => {
    const { container } = render(<StageMap {...defaultProps} currentStage={2} />)
    
    const progressRings = container.querySelectorAll('.progress-ring')
    expect(progressRings.length).toBe(2) // Stages 1 and 2 are unlocked
  })

  it('should show locked icon for locked stages', () => {
    render(<StageMap {...defaultProps} currentStage={1} />)
    
    const lockIcons = screen.getAllByText('🔒')
    expect(lockIcons.length).toBe(2) // Stages 2 and 3 are locked
  })
})
