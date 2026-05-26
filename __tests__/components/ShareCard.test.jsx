import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ShareCard from '../../src/components/ShareCard'

describe('ShareCard', () => {
  beforeEach(() => {
    // Mock canvas context methods
    const mockContext = {
      createLinearGradient: vi.fn(() => ({
        addColorStop: vi.fn()
      })),
      fillStyle: '',
      font: '',
      textAlign: '',
      fillText: vi.fn(),
      fillRect: vi.fn(),
      toBlob: vi.fn((callback) => {
        callback(new Blob(['test'], { type: 'image/png' }))
      })
    }
    HTMLCanvasElement.prototype.getContext = vi.fn(() => mockContext)
  })

  it('should render share controls', () => {
    render(<ShareCard nickname="Alice" score={100} hook="Test" />)
    expect(screen.getByText(/Generate card/)).toBeInTheDocument()
  })

  it('should have generate button available', () => {
    render(<ShareCard nickname="Alice" score={100} hook="Test" />)
    const button = screen.getByRole('button', { name: /Generate card/ })
    expect(button).toBeInTheDocument()
  })
})
