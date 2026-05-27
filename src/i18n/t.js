import { STRINGS } from './strings'

// Look up a UI string by key for a given language. Falls back to Swedish (sv)
// if the language is missing for that key, then to the key itself if missing
// entirely (which makes missing keys visually obvious during development).
export function t(key, language = 'sv') {
  const entry = STRINGS[key]
  if (!entry) return key
  return entry[language] ?? entry.sv ?? key
}

// Languages that should render right-to-left.
const RTL_LANGS = new Set(['ar', 'fa', 'ckb'])

export function dirFor(language) {
  return RTL_LANGS.has(language) ? 'rtl' : 'ltr'
}
