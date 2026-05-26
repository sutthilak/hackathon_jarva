import { describe, it, expect, vi, beforeEach } from 'vitest'
import ttsService from '../../src/services/ttsService'

// Mock SpeechSynthesisUtterance
global.SpeechSynthesisUtterance = vi.fn(function(text) {
  this.text = text
  this.lang = 'sv-SE'
  this.rate = 1
  this.pitch = 1
  this.volume = 1
  this.onend = null
})

describe('ttsService', () => {
  beforeEach(() => {
    window.speechSynthesis = {
      speak: vi.fn(),
      cancel: vi.fn(),
      speaking: false
    }
  })

  it('should detect TTS support', () => {
    const supported = ttsService.isSupported()
    expect(typeof supported).toBe('boolean')
  })

  it('should create utterance and speak', () => {
    ttsService.speak('Hello', 'sv')
    expect(window.speechSynthesis.speak).toHaveBeenCalled()
  })

  it('should cancel speech', () => {
    ttsService.speak('Hello', 'sv')
    ttsService.stop()
    expect(window.speechSynthesis.cancel).toHaveBeenCalled()
  })

  it('should set correct language code', () => {
    ttsService.speak('Hej', 'sv')
    const utterance = window.speechSynthesis.speak.mock.calls[0][0]
    expect(utterance.lang).toBe('sv-SE')
  })
})
