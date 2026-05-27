import React, { useState } from 'react'
import '../styles/TextToSpeech.css'

export default function TextToSpeech({ text, language = 'sv', autoPlay = false }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isSpeechSupported] = useState('speechSynthesis' in window)

  // Map language codes to Web Speech API voices
  const languageVoiceMap = {
    sv: 'sv-SE', // Swedish (Sweden)
    en: 'en-US', // English (US)
  }

  const voiceUri = languageVoiceMap[language] || 'en-US'

  const speak = () => {
    if (!isSpeechSupported || !text) return

    // Cancel any ongoing speech
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = voiceUri
    utterance.rate = 0.95 // Slightly slower for clarity
    utterance.pitch = 1.0
    utterance.volume = 1.0

    utterance.onstart = () => setIsPlaying(true)
    utterance.onend = () => setIsPlaying(false)
    utterance.onerror = () => setIsPlaying(false)

    window.speechSynthesis.speak(utterance)
  }

  const stop = () => {
    if (isSpeechSupported) {
      window.speechSynthesis.cancel()
      setIsPlaying(false)
    }
  }

  const toggleSpeech = () => {
    if (isPlaying) {
      stop()
    } else {
      speak()
    }
  }

  if (!isSpeechSupported) return null

  return (
    <button
      className={`text-to-speech-btn ${isPlaying ? 'playing' : ''}`}
      onClick={toggleSpeech}
      title={isPlaying ? 'Stop reading' : 'Read aloud'}
      aria-label={isPlaying ? 'Stop reading' : 'Read aloud'}
    >
      <span className="tts-icon">{isPlaying ? '⏸️' : '🔊'}</span>
    </button>
  )
}
