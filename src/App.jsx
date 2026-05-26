import { useState } from 'react'

export default function App() {
  const [language, setLanguage] = useState('sv')
  const [readingLevel, setReadingLevel] = useState('normal')
  const [appState, setAppState] = useState('languageSelect') // languageSelect, modeSelect, quiz, finale

  return (
    <div className="app">
      <header className="top-bar">
        {/* Election countdown, progress, score go here */}
      </header>
      <main>
        {appState === 'languageSelect' && (
          <div>Language & Reading Level Select (TODO)</div>
        )}
        {appState === 'modeSelect' && (
          <div>Mode Select: Learn vs Lightning (TODO)</div>
        )}
        {appState === 'quiz' && (
          <div>Quiz (TODO)</div>
        )}
        {appState === 'finale' && (
          <div>Ballot Guide (TODO)</div>
        )}
      </main>
    </div>
  )
}
