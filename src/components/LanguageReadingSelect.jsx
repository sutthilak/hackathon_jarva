import { useState } from 'react'
import { LANGUAGES, isRTL } from '../constants/languages'
import '../styles/LanguageSelect.css'

export default function LanguageReadingSelect({ onConfirm }) {
  const [selectedLang, setSelectedLang] = useState('sv')

  const handleSelectLanguage = (langCode) => {
    setSelectedLang(langCode)
    const readingLevel = 'normal'
    setTimeout(() => {
      onConfirm(langCode, readingLevel)
    }, 300)
  }

  return (
    <div className="language-select-page">
      {/* Header */}
      <header className="language-header">
        <div className="header-right">
          <span className="language-note">Välj ditt språk</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="language-main">
        <h1 className="page-title">Välj ditt språk</h1>
        <p className="page-subtitle">Du kan byta språk när som helst</p>

        {/* Language Grid */}
        <div className="language-grid">
          {LANGUAGES.map((lang) => (
            <div
              key={lang.code}
              className={`language-card ${selectedLang === lang.code ? 'selected' : ''}`}
              onClick={() => handleSelectLanguage(lang.code)}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleSelectLanguage(lang.code)
              }}
              dir={lang.rtl ? 'rtl' : 'ltr'}
            >
              <div className="language-icon">{lang.flag}</div>
              <h3 className="language-name">{lang.name}</h3>
              <p className="language-native">{lang.nativeName}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="language-footer">
        <p className="footer-text">En röst för Järva. För framtiden. 🇸🇪</p>
      </footer>
    </div>
  )
}
