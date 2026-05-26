import { LANGUAGE_CODES } from './translationService'

let currentUtterance = null

export const ttsService = {
  isSupported: () => 'speechSynthesis' in window,

  speak: (text, language = 'sv', onEnd = null) => {
    if (!ttsService.isSupported()) return

    // Cancel any ongoing speech
    window.speechSynthesis.cancel()

    currentUtterance = new SpeechSynthesisUtterance(text)
    currentUtterance.lang = LANGUAGE_CODES[language]?.iso || 'sv-SE'
    currentUtterance.rate = 0.9 // Slightly slower for clarity
    currentUtterance.pitch = 1.0
    currentUtterance.volume = 1.0

    if (onEnd) {
      currentUtterance.onend = onEnd
    }

    window.speechSynthesis.speak(currentUtterance)
  },

  stop: () => {
    if (!ttsService.isSupported()) return
    window.speechSynthesis.cancel()
    currentUtterance = null
  },

  isSpeaking: () => window.speechSynthesis?.speaking || false
}

export default ttsService
