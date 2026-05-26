import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ModeSelect from '../../src/components/ModeSelect'

describe('ModeSelect (Redesigned)', () => {
  it('should display XP and streak stats', () => {
    const mockOnModeSelect = vi.fn()
    render(<ModeSelect onModeSelect={mockOnModeSelect} userXP={150} streak={3} />)

    expect(screen.getByText('150 XP')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('should render both mode options with engaging copy', () => {
    const mockOnModeSelect = vi.fn()
    render(<ModeSelect onModeSelect={mockOnModeSelect} />)

    const headings = screen.getAllByText(/Lär dig/)
    expect(headings.length).toBeGreaterThan(0)
    expect(screen.getByText('Blixt')).toBeInTheDocument()
    expect(screen.getByText('Recommended')).toBeInTheDocument()
  })

  it('should call onModeSelect when Learn mode is clicked', async () => {
    const mockOnModeSelect = vi.fn()
    render(<ModeSelect onModeSelect={mockOnModeSelect} />)

    const buttons = screen.getAllByRole('button')
    const learnButton = buttons[0]

    fireEvent.click(learnButton)

    await waitFor(() => {
      expect(mockOnModeSelect).toHaveBeenCalledWith('learn')
    })
  })

  it('should show animated features for each mode', () => {
    const mockOnModeSelect = vi.fn()
    render(<ModeSelect onModeSelect={mockOnModeSelect} />)

    expect(screen.getByText('Alla språk & lättläst')).toBeInTheDocument()
    expect(screen.getByText('Tidsklocka')).toBeInTheDocument()
  })
})
