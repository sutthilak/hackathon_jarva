import { useState, useEffect } from 'react'
import ttsService from '../services/ttsService'

export default function ListenButton({ text, language = 'sv', label = '🔊 Lyssna' }) {
  const [isSpeaking, setIsSpeaking] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsSpeaking(ttsService.isSpeaking())
    }, 100)
    return () => clearInterval(interval)
  }, [])

  const handleClick = () => {
    if (isSpeaking) {
      ttsService.stop()
      setIsSpeaking(false)
    } else {
      ttsService.speak(text, language, () => setIsSpeaking(false))
      setIsSpeaking(true)
    }
  }

  return (
    <button
      className="listen-button"
      onClick={handleClick}
      title={isSpeaking ? 'Stop' : 'Listen'}
    >
      {isSpeaking ? '⏸️' : label}
    </button>
  )
}
