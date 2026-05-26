import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ListenButton from '../../src/components/ListenButton'

// Mock SpeechSynthesisUtterance
global.SpeechSynthesisUtterance = vi.fn(function(text) {
  this.text = text
  this.lang = 'sv-SE'
  this.rate = 1
  this.pitch = 1
  this.volume = 1
  this.onend = null
})

describe('ListenButton', () => {
  beforeEach(() => {
    window.speechSynthesis = {
      speak: vi.fn(),
      cancel: vi.fn(),
      speaking: false
    }
  })

  it('should render listen button', () => {
    render(<ListenButton text="Test" />)
    const button = screen.getByTitle('Listen')
    expect(button).toBeInTheDocument()
  })

  it('should call ttsService.speak on click', () => {
    render(<ListenButton text="Test text" language="sv" />)
    const button = screen.getByRole('button')
    fireEvent.click(button)
    expect(window.speechSynthesis.speak).toHaveBeenCalled()
  })

  it('should stop speaking on second click', () => {
    render(<ListenButton text="Test" />)
    const button = screen.getByRole('button')

    fireEvent.click(button) // Start
    fireEvent.click(button) // Stop

    expect(window.speechSynthesis.cancel).toHaveBeenCalled()
  })

  it('should render custom label', () => {
    render(<ListenButton text="Test" label="Click me" />)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })
})
