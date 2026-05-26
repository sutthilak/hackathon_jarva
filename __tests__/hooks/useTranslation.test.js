import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTranslation } from '../../src/hooks/useTranslation'
import * as translationService from '../../src/services/translationService'

vi.mock('../../src/services/translationService', () => ({
  translateText: vi.fn((text, lang) => {
    // For Swedish, don't add prefix (mirror real behavior)
    if (lang === 'sv') return Promise.resolve(text)
    return Promise.resolve(`[${lang}] ${text}`)
  }),
  translateBatch: vi.fn((texts, lang) => {
    // For Swedish, return as-is (mirror real behavior)
    if (lang === 'sv') return Promise.resolve(texts)
    return Promise.resolve(texts.map(t => `[${lang}] ${t}`))
  })
}))

describe('useTranslation hook', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should initialize with empty cache', () => {
    const { result } = renderHook(() => useTranslation('sv'))
    expect(result.current.cache).toEqual({})
  })

  it('should not translate Swedish text', async () => {
    const { result } = renderHook(() => useTranslation('sv'))
    let translated
    await act(async () => {
      translated = await result.current.translate('Hello')
    })
    expect(translated).toBe('Hello')
  })

  it('should cache translations', async () => {
    const { result } = renderHook(() => useTranslation('en'))

    await act(async () => {
      await result.current.translate('Test', 'test-key')
      // Cache update happens after the translate call
    })
    // Check cache after the act block completes
    expect(result.current.cache['test-key']).toBeDefined()
  })

  it('should clear cache when language changes', async () => {
    const { result, rerender } = renderHook(
      ({ lang }) => useTranslation(lang),
      { initialProps: { lang: 'sv' } }
    )

    await act(async () => {
      rerender({ lang: 'en' })
    })

    expect(result.current.cache).toEqual({})
  })
})
