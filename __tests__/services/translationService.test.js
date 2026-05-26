import { describe, it, expect, vi } from 'vitest'
import { translateText, translateBatch } from '../../src/services/translationService'

describe('translationService', () => {
  // Note: These tests verify API contract and error handling
  // Actual API calls are mocked in a real test environment

  it('should return original text for Swedish', async () => {
    const text = 'Test text'
    const result = await translateText(text, 'sv')
    expect(result).toBe(text)
  })

  it('should handle batch translation for Swedish', async () => {
    const texts = ['Text 1', 'Text 2', 'Text 3']
    const result = await translateBatch(texts, 'sv')
    expect(result).toEqual(texts)
  })

  it('should return original text on API failure', async () => {
    // Mock fetch to return error
    global.fetch = vi.fn(() => Promise.resolve({ ok: false, status: 500 }))
    const text = 'Test text'
    const result = await translateText(text, 'en')
    expect(result).toBe(text)
  })
})
