import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useApiWithFallback } from '../../src/hooks/useApiWithFallback'

describe('useApiWithFallback', () => {
  it('should return fallback value initially', () => {
    const { result } = renderHook(() => useApiWithFallback('fallback'))
    expect(result.current.data).toBe('fallback')
  })

  it('should call API and set data', async () => {
    const { result } = renderHook(() => useApiWithFallback('fallback'))
    
    await act(async () => {
      await result.current.callApi(() => Promise.resolve('success'))
    })

    expect(result.current.data).toBe('success')
  })

  it('should use fallback on error', async () => {
    const { result } = renderHook(() => useApiWithFallback('fallback'))
    
    await act(async () => {
      await result.current.callApi(() => Promise.reject(new Error('API failed')))
    })

    expect(result.current.data).toBe('fallback')
    expect(result.current.error).toBeTruthy()
  })
})
