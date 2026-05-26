# Järva Röst

A game-show-style quiz teaching young Järva residents (16–24) how their three September 2026 election votes control issues they care about, ending with a personalized ballot guide + voting plan.

## Features

- **3-stage Duolingo-style quiz** (Learn mode) teaching kommun/region/riksdag votes
- **9 languages** (Swedish, Arabic, Somali, Tigrinya, Persian, Kurdish, Turkish, English) with text-to-speech
- **Easy-read mode** for accessibility
- **Personalized ballot guide** generated via Claude API based on user interests
- **Leaderboard** with localStorage persistence
- **Shareable result cards** (Canvas-based 9:16 images for social media)
- **Gamification** (election countdown, confetti, mascot reactions)
- **Robust error handling** (API failures gracefully fall back to Swedish)

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173. The app works fully offline on the Swedish happy path.

## Architecture

- **State**: `useGameState` hook (single source of truth)
- **API**: Claude for translations + ballot guide generation (with fallbacks)
- **Storage**: localStorage for leaderboard
- **Accessibility**: Web Speech API (TTS), easy-read mode, high contrast colors
- **Robustness**: Error boundary, API fallbacks, demo mode

## Test Coverage

```bash
npm test
```

- Unit tests: 50+ tests covering hooks, components, services
- Integration tests: App-level flow verification
- E2E: Manual testing via dev server

## Data Integrity

All 36 civics facts are hardcoded from Stockholm stad Områdesfakta + 2022 election results. No AI invention. Claude only translates + generates finale.

## Learning Notes

Built by learning how to:
- React hooks + state management
- Claude API integration with fallbacks
- Accessibility (WCAG, i18n, TTS)
- Game design (engagement loops, scoring, progression)
- Swedish civics + electoral system

## Deploy

Static build:
```bash
npm run build
```

Output in `dist/`. Deploy to Vercel, Netlify, or any static host.

---

**Vallomål**: When Järva votes, Järva can't be ignored.
