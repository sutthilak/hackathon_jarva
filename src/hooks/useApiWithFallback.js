import { useState } from 'react'

export function useApiWithFallback(fallbackValue) {
  const [data, setData] = useState(fallbackValue)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const callApi = async (fn) => {
    setLoading(true)
    try {
      const result = await fn()
      setData(result || fallbackValue)
      setError(null)
      return result
    } catch (e) {
      console.error('API error, using fallback:', e)
      setData(fallbackValue)
      setError(e.message)
      return fallbackValue
    } finally {
      setLoading(false)
    }
  }

  return { data, error, loading, callApi }
}
