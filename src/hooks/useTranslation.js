import { useState, useEffect, useCallback } from 'react'
import { translateText, translateBatch } from '../services/translationService'

export function useTranslation(language, readingLevel = 'normal') {
  const [cache, setCache] = useState({}) // { textKey: translatedText }
  const [loading, setLoading] = useState(false)

  // Translate a single text, with caching
  const translate = useCallback(async (text, key = null) => {
    const cacheKey = key || text

    // Return cached version if available
    if (cache[cacheKey]) {
      return cache[cacheKey]
    }

    setLoading(true)
    try {
      const translated = await translateText(text, language, readingLevel)
      setCache(prev => ({ ...prev, [cacheKey]: translated }))
      return translated
    } finally {
      setLoading(false)
    }
  }, [language, readingLevel, cache])

  // Translate multiple texts efficiently
  const translateMany = useCallback(async (texts) => {
    const uncached = texts.filter(t => !cache[t])

    if (uncached.length === 0) {
      return texts.map(t => cache[t])
    }

    setLoading(true)
    try {
      const translated = await translateBatch(uncached, language, readingLevel)
      const newCache = { ...cache }
      uncached.forEach((text, i) => {
        newCache[text] = translated[i] || text
      })
      setCache(newCache)
      return texts.map(t => newCache[t])
    } finally {
      setLoading(false)
    }
  }, [language, readingLevel, cache])

  // Clear cache when language changes
  useEffect(() => {
    setCache({})
  }, [language, readingLevel])

  return { translate, translateMany, loading, cache }
}
