export const LANGUAGES = [
  { code: 'sv', name: 'Svenska', nativeName: 'Swedish', flag: '🇸🇪', rtl: false },
  { code: 'sv-easy', name: 'Svenska (lättläst)', nativeName: 'Easy-read Swedish', flag: '🇸🇪', rtl: false },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', rtl: false },
  { code: 'ar', name: 'العربية', nativeName: 'Arabic', flag: '🇸🇦', rtl: true },
  { code: 'fa', name: 'فارسی', nativeName: 'Persian', flag: '🇮🇷', rtl: true },
  { code: 'ckb', name: 'کوردی', nativeName: 'Kurdish', flag: '🇮🇶', rtl: true },
  { code: 'so', name: 'Somali', nativeName: 'Somali', flag: '🇸🇴', rtl: false },
  { code: 'ti', name: 'ትግርኛ', nativeName: 'Tigrinya', flag: '🇪🇷', rtl: false },
  { code: 'es', name: 'Español', nativeName: 'Spanish', flag: '🇪🇸', rtl: false },
  { code: 'tr', name: 'Türkçe', nativeName: 'Turkish', flag: '🇹🇷', rtl: false }
]

export const READING_LEVELS = [
  { code: 'normal', label: 'Normal text', description: 'Regular Swedish text' },
  { code: 'easyRead', label: 'Easy-read (lättläst)', description: 'Simpler language, short sentences, icons' }
]

export function getLanguageByCode(code) {
  return LANGUAGES.find(l => l.code === code)
}

export function isRTL(languageCode) {
  const lang = getLanguageByCode(languageCode)
  return lang?.rtl || false
}
