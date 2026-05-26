const API_URL = 'https://api.anthropic.com/v1/messages'

// Language-to-ISO mappings for Text-to-Speech
const LANGUAGE_CODES = {
  sv: { iso: 'sv-SE', name: 'Swedish' },
  'sv-easy': { iso: 'sv-SE', name: 'Swedish (Easy)' },
  ar: { iso: 'ar-SA', name: 'Arabic' },
  so: { iso: 'so-SO', name: 'Somali' },
  ti: { iso: 'ti-ET', name: 'Tigrinya' },
  fa: { iso: 'fa-IR', name: 'Persian' },
  ckb: { iso: 'ckb-IQ', name: 'Kurdish (Sorani)' },
  tr: { iso: 'tr-TR', name: 'Turkish' },
  en: { iso: 'en-US', name: 'English' }
}

// Translate a single text string to target language
export async function translateText(text, targetLanguage, readingLevel = 'normal') {
  if (!text || targetLanguage === 'sv') {
    return text // No translation needed for Swedish
  }

  try {
    const prompt = readingLevel === 'easyRead'
      ? `Translate this text to ${LANGUAGE_CODES[targetLanguage]?.name || targetLanguage} in simple, easy-to-read language (short sentences, one idea per line). Only return the translated text, nothing else.\n\n"${text}"`
      : `Translate this text to ${LANGUAGE_CODES[targetLanguage]?.name || targetLanguage}. Only return the translated text, nothing else.\n\n"${text}"`

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 200,
        messages: [{ role: 'user', content: prompt }]
      })
    })

    if (!response.ok) {
      console.error('Translation API error:', response.status)
      return text // Fallback to original
    }

    const data = await response.json()
    const translated = data.content
      .filter(b => b.type === 'text')
      .map(b => b.text)
      .join('\n')
      .trim()

    return translated || text
  } catch (error) {
    console.error('Translation error:', error)
    return text // Fallback to original
  }
}

// Batch translate multiple strings (for efficiency)
export async function translateBatch(texts, targetLanguage, readingLevel = 'normal') {
  if (targetLanguage === 'sv') {
    return texts // No translation needed for Swedish
  }

  try {
    const textList = texts.map((t, i) => `${i + 1}. "${t}"`).join('\n')
    const prompt = readingLevel === 'easyRead'
      ? `Translate these texts to ${LANGUAGE_CODES[targetLanguage]?.name || targetLanguage} in simple, easy-to-read language. Return ONLY the translated texts in the same order, one per line.\n\n${textList}`
      : `Translate these texts to ${LANGUAGE_CODES[targetLanguage]?.name || targetLanguage}. Return ONLY the translated texts in the same order, one per line.\n\n${textList}`

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    })

    if (!response.ok) {
      console.error('Batch translation API error:', response.status)
      return texts // Fallback
    }

    const data = await response.json()
    const translated = data.content
      .filter(b => b.type === 'text')
      .map(b => b.text)
      .join('\n')
      .trim()
      .split('\n')

    // Return translated texts, padding with originals if API returned fewer
    return translated.length === texts.length
      ? translated
      : [...translated, ...texts.slice(translated.length)]
  } catch (error) {
    console.error('Batch translation error:', error)
    return texts // Fallback
  }
}

export { LANGUAGE_CODES }
