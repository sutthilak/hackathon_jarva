import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import LanguageReadingSelect from '../../src/components/LanguageReadingSelect'

describe('LanguageReadingSelect', () => {
  it('should render language options', () => {
    const mockOnConfirm = vi.fn()
    render(<LanguageReadingSelect onConfirm={mockOnConfirm} />)

    expect(screen.getByText('Svenska')).toBeInTheDocument()
    expect(screen.getByText('English')).toBeInTheDocument()
    expect(screen.getByText('العربية')).toBeInTheDocument()
  })

  it('should call onConfirm with language code when button clicked', () => {
    const mockOnConfirm = vi.fn()
    render(<LanguageReadingSelect onConfirm={mockOnConfirm} />)

    const swedishButton = screen.getByText('Svenska').closest('button')
    fireEvent.click(swedishButton)

    expect(mockOnConfirm).toHaveBeenCalledWith('sv', 'normal')
  })

  it('should render all 9 languages', () => {
    const mockOnConfirm = vi.fn()
    render(<LanguageReadingSelect onConfirm={mockOnConfirm} />)

    const buttons = screen.getAllByRole('button')
    // 9 language buttons
    expect(buttons.length).toBe(9)
  })

  it('should set correct dir attribute for RTL languages', () => {
    const mockOnConfirm = vi.fn()
    render(<LanguageReadingSelect onConfirm={mockOnConfirm} />)

    const arabicButton = screen.getByText('العربية').closest('button')
    expect(arabicButton).toHaveAttribute('dir', 'rtl')

    const swedishButton = screen.getByText('Svenska').closest('button')
    expect(swedishButton).toHaveAttribute('dir', 'ltr')
  })
})
