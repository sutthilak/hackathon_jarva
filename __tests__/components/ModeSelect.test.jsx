import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ModeSelect from '../../src/components/ModeSelect'

describe('ModeSelect', () => {
  it('should render both mode options', () => {
    const mockOnModeSelect = vi.fn()
    render(<ModeSelect onModeSelect={mockOnModeSelect} />)

    expect(screen.getAllByText(/Lär dig/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Blixt/).length).toBeGreaterThan(0)
  })

  it('should call onModeSelect with learn when Learn button clicked', () => {
    const mockOnModeSelect = vi.fn()
    render(<ModeSelect onModeSelect={mockOnModeSelect} />)
    
    const learnButton = screen.getByRole('button', { name: /Lär dig/i })
    fireEvent.click(learnButton)
    
    expect(mockOnModeSelect).toHaveBeenCalledWith('learn')
  })

  it('should call onModeSelect with lightning when Lightning button clicked', () => {
    const mockOnModeSelect = vi.fn()
    render(<ModeSelect onModeSelect={mockOnModeSelect} />)
    
    const lightningButton = screen.getByRole('button', { name: /Blixt/i })
    fireEvent.click(lightningButton)
    
    expect(mockOnModeSelect).toHaveBeenCalledWith('lightning')
  })
})
