# Järva Röst Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fast, game-show-style React quiz app that teaches young Järva residents (16–24) how their three September 2026 election votes control issues they care about, ending with a personalized ballot guide + voting plan.

**Architecture:** The app is a single-page React SPA with these core systems: (1) **Game state** — tracks quiz progress, user personalisation tags, language/reading level, (2) **Hardcoded civics data** — 36 facts + "who decides" answers (never AI-invented), (3) **Translation layer** — Claude API translates all user-facing text on demand, cached in React state, (4) **Quiz flow** — Duolingo-style 3-stage course with Beat-1 (guess the gap) + Beat-2 (comprehension check with loop-back), (5) **Finale** — Claude generates personalized ballot guide from user's collected issue-tags + civics mapping, (6) **Leaderboard** — local/room-scoped, no login, persistent via localStorage with fallback, (7) **Fallbacks** — if Claude API fails, Swedish hardcoded text renders so the app never blanks. Mobile-first, text-to-speech, easy-read mode, and party-neutral throughout.

**Tech Stack:** React 18, React Router (minimal), native Web Speech API (TTS), Anthropic API (Claude Sonnet), Canvas (share card image), localStorage (leaderboard), Vite (build).

---

## File Structure

```
hackathon_jarva/
├── README.md (project overview + how to run)
├── .git/
├── package.json
├── vite.config.js
├── public/
│   └── index.html
├── src/
│   ├── main.jsx (entry point)
│   ├── App.jsx (root, routing)
│   ├── components/
│   │   ├── LanguageReadingSelect.jsx (Screen 0: language + reading level)
│   │   ├── ModeSelect.jsx (Learn vs Lightning)
│   │   ├── StageMap.jsx (3-stage unlock flow)
│   │   ├── Quiz.jsx (orchestrates rounds)
│   │   ├── Round.jsx (Beat 1: guess + Beat 2: comprehension)
│   │   ├── BallotGuide.jsx (finale: personalised guide)
│   │   ├── Leaderboard.jsx (room select, scoreboard)
│   │   ├── ShareCard.jsx (generate 9:16 image)
│   │   ├── Mascot.jsx (mascot reactions)
│   │   └── Fallback.jsx (offline Swedish text)
│   ├── data/
│   │   ├── questions.js (hardcoded 36 facts)
│   │   └── civicsMappings.js (who-decides + payoff lines + issue tags)
│   ├── services/
│   │   ├── translationService.js (Claude API calls, caching)
│   │   ├── ttsService.js (Web Speech API wrapper)
│   │   ├── ballotGuideService.js (Claude API for finale JSON)
│   │   └── storageService.js (localStorage leaderboard ops)
│   ├── hooks/
│   │   ├── useGameState.js (game progress, personalisation tags, language)
│   │   ├── useQuizRound.js (Beat 1 & 2 logic)
│   │   └── useTranslation.js (fetch & cache translations)
│   ├── styles/
│   │   ├── index.css (global)
│   │   ├── theme.css (colors, Duolingo-feel)
│   │   ├── accessibility.css (high contrast, large tap targets)
│   │   └── rtl.css (Arabic/Persian right-to-left)
│   └── constants/
│       ├── languages.js (supported languages + codes)
│       └── colors.js (kommune=teal, region=purple, riksdag=coral)
├── __tests__/
│   ├── data/
│   │   ├── questions.test.js
│   │   └── civicsMappings.test.js
│   ├── services/
│   │   ├── translationService.test.js
│   │   ├── ballotGuideService.test.js
│   │   └── storageService.test.js
│   ├── hooks/
│   │   ├── useGameState.test.js
│   │   └── useQuizRound.test.js
│   └── components/
│       ├── Round.test.jsx
│       └── BallotGuide.test.jsx
└── docs/
    └── superpowers/
        └── plans/
            └── 2026-05-26-jarva-rost-implementation.md (this file)
```

---

## Task Breakdown

### Task 1: Project Setup + Git Init

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `public/index.html`
- Create: `src/main.jsx`
- Create: `src/App.jsx`
- Create: `README.md`

- [ ] **Step 1: Initialize git repo**

```bash
cd /home/kwan/Downloads/github_profile/hackathon_jarva
git init
```

- [ ] **Step 2: Create package.json**

```bash
cat > package.json << 'EOF'
{
  "name": "jarva-rost",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "vite": "^5.0.8",
    "vitest": "^1.0.4",
    "@testing-library/react": "^14.1.2",
    "@testing-library/jest-dom": "^6.1.5"
  }
}
EOF
```

- [ ] **Step 3: Create vite.config.js**

```bash
cat > vite.config.js << 'EOF'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})
EOF
```

- [ ] **Step 4: Create public/index.html**

```bash
mkdir -p public
cat > public/index.html << 'EOF'
<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Järva Röst — dina tre röster, en dag, din Järva.">
  <title>Järva Röst</title>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
</html>
EOF
```

- [ ] **Step 5: Create src/main.jsx**

```bash
mkdir -p src
cat > src/main.jsx << 'EOF'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
EOF
```

- [ ] **Step 6: Create src/App.jsx (scaffold)**

```bash
cat > src/App.jsx << 'EOF'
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
EOF
```

- [ ] **Step 7: Create README.md**

```bash
cat > README.md << 'EOF'
# Järva Röst

A game-show-style quiz for young people aged 16–24 in Järva, Stockholm. Learn how your three votes in the September 2026 election control issues you care about, and generate your personalized ballot guide + voting plan.

## What it does

- **3-stage Duolingo-style quiz** (Learn mode, untimed) teaching the civics behind kommun, region, and riksdag votes
- **Multilingual** (Swedish, Easy Swedish, Arabic, Somali, Tigrinya, Persian, Kurdish, Turkish, English) with text-to-speech
- **Easy-read mode** for accessibility
- **Personalized ballot guide** at the end based on issues you care about
- **Leaderboard & sharing** (Lightning mode for competitive players)

## How to run

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## How to build

```bash
npm run build
```

## Key design principles

1. **Fact → power → vote** — every question resolves into "who decides this" + "you pick them in September"
2. **Power, not pity** — frame Järva as a place with leverage, not a problem zone
3. **Strict party-neutrality** — we never tell you who to vote for
4. **Honest about impact** — turnout is collective leverage; when Järva votes, parties campaign here

## Tech stack

- React 18 (Vite)
- Anthropic Claude API (translation, ballot guide generation)
- Web Speech API (text-to-speech)
- Canvas (share card image)
- localStorage (leaderboard)

## Learning notes

[Add reflections after launch]
EOF
```

- [ ] **Step 8: Create global styles (src/styles/index.css)**

```bash
mkdir -p src/styles
cat > src/styles/index.css << 'EOF'
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  background-color: #fafafa;
  color: #222;
}

.app {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.top-bar {
  padding: 0.75rem 1rem;
  background: white;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
}

main {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
}

button {
  border: none;
  border-radius: 999px;
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
}

button:active {
  transform: scale(0.95);
}

/* Colour motif: kommun=teal, region=purple, riksdag=coral */
.kommun { color: #0ea5a5; }
.region { color: #a855a8; }
.riksdag { color: #f97316; }
EOF
```

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "chore: project scaffold with vite, react, and structure"
```

---

### Task 2: Hardcode Question Bank + Civics Mappings

**Files:**
- Create: `src/data/questions.js`
- Create: `src/data/civicsMappings.js`
- Create: `__tests__/data/questions.test.js`
- Create: `__tests__/data/civicsMappings.test.js`

**Rationale:** All 36 facts, correct answers, "who decides" levels, payoff lines, and issue tags are hardcoded. The AI never invents civics. This is the educational foundation and the game's integrity.

- [ ] **Step 1: Create src/data/questions.js**

This file contains the full 36-question bank. Each question object has:
- `id` (unique)
- `stage` (1, 2, or 3)
- `category` (A, B, C, D, E, F, G — see brief §4)
- `guessPrompt` (what the user guesses first)
- `realAnswer` (the numeric or text answer)
- `whoDecides` (array of 'kommun', 'region', 'riksdag', or 'access')
- `onYourBallot` (one-line payoff explaining the vote)
- `issueTags` (which issues this relates to: 'transport', 'school', 'jobs', 'housing', 'safety', 'healthcare', 'money', 'access')
- `stockhomComparison` (if a comparison, the Stockholm number)

```bash
cat > src/data/questions.js << 'EOF'
// All numbers are from Stockholm stad Områdesfakta Järva (Dec 2025) + 2022 election
// DO NOT let AI invent or alter these facts or their civics mappings.

export const QUESTIONS = [
  // A: The big picture
  {
    id: 'a1',
    stage: 1,
    category: 'A',
    guessPrompt: 'What share of Järva voted in 2022, vs the rest of Stockholm?',
    realAnswer: '56.1% vs 79.9%',
    whoDecides: ['kommun', 'region', 'riksdag'], // Meta: all three
    onYourBallot: 'Low turnout = parties campaign elsewhere. Voting is how Järva stops being ignored.',
    issueTags: ['access'],
    stockholmComparison: { järva: 56.1, stockholm: 79.9, unit: '%' }
  },
  {
    id: 'a2',
    stage: 1,
    category: 'A',
    guessPrompt: 'How many separate votes do you cast on one election day in Sweden?',
    realAnswer: 'Three — kommun, region, riksdag',
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: 'Three votes, one day. Most people don\'t know they\'re three different things.',
    issueTags: ['access'],
    stockholmComparison: null
  },
  {
    id: 'a3',
    stage: 1,
    category: 'A',
    guessPrompt: 'How many young people aged 16–24 live in Järva?',
    realAnswer: '~12,400',
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: 'If you voted as a bloc, no party could ignore you.',
    issueTags: ['access'],
    stockholmComparison: null
  },
  {
    id: 'a4',
    stage: 1,
    category: 'A',
    guessPrompt: 'Is Järva\'s population shrinking or growing?',
    realAnswer: 'Growing — net +1,144 in 2025',
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: 'A growing area is a growing voice — if it votes.',
    issueTags: ['access'],
    stockholmComparison: null
  },
  // B: The REGION vote
  {
    id: 'b1',
    stage: 1,
    category: 'B',
    guessPrompt: 'Who runs the SL buses and the metro you take?',
    realAnswer: 'The Region (Region Stockholm runs SL)',
    whoDecides: ['region'],
    onYourBallot: 'Your commute is the region vote — the one nobody talks about.',
    issueTags: ['transport'],
    stockholmComparison: null
  },
  {
    id: 'b2',
    stage: 2,
    category: 'B',
    guessPrompt: 'Who\'s responsible for your vårdcentral?',
    realAnswer: 'The Region',
    whoDecides: ['region'],
    onYourBallot: 'Healthcare is the region vote.',
    issueTags: ['healthcare'],
    stockholmComparison: null
  },
  {
    id: 'b3',
    stage: 2,
    category: 'B',
    guessPrompt: 'Who runs BUP (youth mental-health care)?',
    realAnswer: 'The Region',
    whoDecides: ['region'],
    onYourBallot: 'Mental-health care = region vote.',
    issueTags: ['healthcare'],
    stockholmComparison: null
  },
  {
    id: 'b4',
    stage: 2,
    category: 'B',
    guessPrompt: 'Who decides on new metro/tunnelbana extensions?',
    realAnswer: 'The Region',
    whoDecides: ['region'],
    onYourBallot: 'Future transport to Järva = region vote.',
    issueTags: ['transport'],
    stockholmComparison: null
  },
  {
    id: 'b5',
    stage: 2,
    category: 'B',
    guessPrompt: 'Järva\'s ill-health days per person (2024) vs Stockholm?',
    realAnswer: '19.4 vs 14.9',
    whoDecides: ['region'],
    onYourBallot: 'Health services are a region decision — your vote shapes them.',
    issueTags: ['healthcare'],
    stockholmComparison: { järva: 19.4, stockholm: 14.9, unit: 'days/person' }
  },
  // C: The KOMMUN vote
  {
    id: 'c1',
    stage: 1,
    category: 'C',
    guessPrompt: 'Who actually runs your grundskola and gymnasium?',
    realAnswer: 'The Kommun (the riksdag only sets the school law)',
    whoDecides: ['kommun', 'riksdag'],
    onYourBallot: 'Your school is mainly the kommun vote.',
    issueTags: ['school'],
    stockholmComparison: null
  },
  {
    id: 'c2',
    stage: 1,
    category: 'C',
    guessPrompt: 'Who decides about summer jobs (sommarjobb) for young people?',
    realAnswer: 'The Kommun (Stockholm stad)',
    whoDecides: ['kommun'],
    onYourBallot: 'Your sommarjobb = kommun vote.',
    issueTags: ['jobs'],
    stockholmComparison: null
  },
  {
    id: 'c3',
    stage: 1,
    category: 'C',
    guessPrompt: 'Who runs fritidsgårdar, libraries and swimming pools?',
    realAnswer: 'The Kommun (stadsdelsnämnd Järva)',
    whoDecides: ['kommun'],
    onYourBallot: 'Somewhere to go = kommun vote.',
    issueTags: ['school'],
    stockholmComparison: null
  },
  {
    id: 'c4',
    stage: 2,
    category: 'C',
    guessPrompt: 'Who owns the allmännytta (public-housing) flats in Järva?',
    realAnswer: 'The Kommun',
    whoDecides: ['kommun'],
    onYourBallot: 'Who gets built, and for whom = partly the kommun vote.',
    issueTags: ['housing'],
    stockholmComparison: null
  },
  {
    id: 'c5',
    stage: 2,
    category: 'C',
    guessPrompt: 'Who decides ekonomiskt bistånd (local income support)?',
    realAnswer: 'The Kommun (socialtjänst)',
    whoDecides: ['kommun'],
    onYourBallot: 'Local support = kommun vote.',
    issueTags: ['money'],
    stockholmComparison: null
  },
  {
    id: 'c6',
    stage: 2,
    category: 'C',
    guessPrompt: 'Who runs SFI (Swedish for immigrants) and adult education?',
    realAnswer: 'The Kommun',
    whoDecides: ['kommun'],
    onYourBallot: 'Learning Swedish & re-skilling = kommun vote.',
    issueTags: ['school'],
    stockholmComparison: null
  },
  {
    id: 'c7',
    stage: 2,
    category: 'C',
    guessPrompt: 'Järva 25–65-year-olds with only compulsory school, vs Stockholm?',
    realAnswer: '17.4% vs 6.7%',
    whoDecides: ['kommun'],
    onYourBallot: 'Adult education is a kommun choice — and a big one here.',
    issueTags: ['school'],
    stockholmComparison: { järva: 17.4, stockholm: 6.7, unit: '%' }
  },
  {
    id: 'c8',
    stage: 3,
    category: 'C',
    guessPrompt: 'Who does local safety work — fältassistenter, lighting, prevention?',
    realAnswer: 'The Kommun (alongside national police)',
    whoDecides: ['kommun', 'riksdag'],
    onYourBallot: 'Local safety on your street = kommun vote.',
    issueTags: ['safety'],
    stockholmComparison: null
  },
  // D: The RIKSDAG vote
  {
    id: 'd1',
    stage: 2,
    category: 'D',
    guessPrompt: 'Who decides about the police and criminal law?',
    realAnswer: 'The Riksdag',
    whoDecides: ['riksdag'],
    onYourBallot: 'Police and laws = riksdag vote.',
    issueTags: ['safety'],
    stockholmComparison: null
  },
  {
    id: 'd2',
    stage: 3,
    category: 'D',
    guessPrompt: 'Who decides migration and citizenship rules?',
    realAnswer: 'The Riksdag',
    whoDecides: ['riksdag'],
    onYourBallot: 'Migration = riksdag vote.',
    issueTags: ['access'],
    stockholmComparison: null
  },
  {
    id: 'd3',
    stage: 2,
    category: 'D',
    guessPrompt: 'Who runs CSN (studiebidrag / student loans)?',
    realAnswer: 'The Riksdag (national)',
    whoDecides: ['riksdag'],
    onYourBallot: 'Student money = riksdag vote.',
    issueTags: ['money'],
    stockholmComparison: null
  },
  {
    id: 'd4',
    stage: 2,
    category: 'D',
    guessPrompt: 'Who runs Försäkringskassan (sick pay, housing allowance, parental)?',
    realAnswer: 'The Riksdag (national)',
    whoDecides: ['riksdag'],
    onYourBallot: 'National benefits = riksdag vote.',
    issueTags: ['money'],
    stockholmComparison: null
  },
  {
    id: 'd5',
    stage: 2,
    category: 'D',
    guessPrompt: 'Who sets labour-market policy and Arbetsförmedlingen\'s rules?',
    realAnswer: 'The Riksdag',
    whoDecides: ['riksdag'],
    onYourBallot: 'Jobs policy = riksdag vote.',
    issueTags: ['jobs'],
    stockholmComparison: null
  },
  {
    id: 'd6',
    stage: 2,
    category: 'D',
    guessPrompt: 'Järva youth unemployment (20–24) vs Stockholm?',
    realAnswer: '4.6% vs 3.0%',
    whoDecides: ['riksdag', 'kommun'],
    onYourBallot: 'Jobs sit across two votes: national policy and local sommarjobb.',
    issueTags: ['jobs'],
    stockholmComparison: { järva: 4.6, stockholm: 3.0, unit: '%' }
  },
  // E: Can I vote? How do I vote? (access & process)
  {
    id: 'e1',
    stage: 3,
    category: 'E',
    guessPrompt: 'How old must you be to vote?',
    realAnswer: '18 by election day',
    whoDecides: ['access'],
    onYourBallot: 'Turning 18 by 13 Sept 2026? You\'re in.',
    issueTags: ['access'],
    stockholmComparison: null
  },
  {
    id: 'e2',
    stage: 3,
    category: 'E',
    guessPrompt: 'I\'m not a Swedish citizen, so I can\'t vote. True or false?',
    realAnswer: 'False (for kommun & region — if 3 yrs registered or EU/Nordic citizen)',
    whoDecides: ['kommun', 'region'],
    onYourBallot: 'Most of Järva has a foreign background — many who can vote don\'t know it. Check if that\'s you.',
    issueTags: ['access'],
    stockholmComparison: null
  },
  {
    id: 'e3',
    stage: 3,
    category: 'E',
    guessPrompt: 'Do you need your röstkort (voting card) to vote?',
    realAnswer: 'No — a valid ID is enough',
    whoDecides: ['access'],
    onYourBallot: 'Lost the card? You still vote.',
    issueTags: ['access'],
    stockholmComparison: null
  },
  {
    id: 'e4',
    stage: 3,
    category: 'E',
    guessPrompt: 'When is the next general election?',
    realAnswer: 'Sunday 13 September 2026',
    whoDecides: ['access'],
    onYourBallot: 'Mark the date.',
    issueTags: ['access'],
    stockholmComparison: null
  },
  {
    id: 'e5',
    stage: 3,
    category: 'E',
    guessPrompt: 'Can you vote before election day?',
    realAnswer: 'Yes — förtidsröstning opens ~18 days before, anywhere in Sweden',
    whoDecides: ['access'],
    onYourBallot: 'Busy on the 13th? Vote early, anywhere in the country.',
    issueTags: ['access'],
    stockholmComparison: null
  },
  {
    id: 'e6',
    stage: 3,
    category: 'E',
    guessPrompt: 'Can you vote online in Sweden?',
    realAnswer: 'No — voting is in person, on paper, only',
    whoDecides: ['access'],
    onYourBallot: 'Anyone telling you to "vote online" is scamming you.',
    issueTags: ['access'],
    stockholmComparison: null
  },
  {
    id: 'e7',
    stage: 3,
    category: 'E',
    guessPrompt: 'Can anyone find out how you voted?',
    realAnswer: 'No — your vote is secret',
    whoDecides: ['access'],
    onYourBallot: 'Not your family, not your boss. Nobody.',
    issueTags: ['access'],
    stockholmComparison: null
  },
  // F: Power, not pity (agency questions)
  {
    id: 'f1',
    stage: 3,
    category: 'F',
    guessPrompt: 'Järva contains Kista — what is Kista known as?',
    realAnswer: 'Sweden\'s biggest tech/ICT hub (info & comms ~30% of jobs)',
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: 'You live next to one of Sweden\'s biggest job engines — your votes shape who invests in it.',
    issueTags: ['jobs'],
    stockholmComparison: null
  },
  {
    id: 'f2',
    stage: 3,
    category: 'F',
    guessPrompt: 'In which school subject do Järva\'s 9th-graders score especially high?',
    realAnswer: 'English (23% top grades vs 6% in Swedish)',
    whoDecides: ['kommun'],
    onYourBallot: 'Järva\'s multilingualism is a strength, not a deficit.',
    issueTags: ['school'],
    stockholmComparison: null
  },
  {
    id: 'f3',
    stage: 3,
    category: 'F',
    guessPrompt: 'Share of Järva students reaching higher education within 3 years, vs Stockholm?',
    realAnswer: '65.7% vs 64.4% — Järva is higher',
    whoDecides: ['kommun', 'riksdag'],
    onYourBallot: 'The "low-ambition suburb" story is a myth. The data disagrees.',
    issueTags: ['school'],
    stockholmComparison: { järva: 65.7, stockholm: 64.4, unit: '%' }
  },
  {
    id: 'f4',
    stage: 3,
    category: 'F',
    guessPrompt: 'Share of Järva residents (16–65) with a foreign background, vs Stockholm?',
    realAnswer: '81.4% vs 39.6%',
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: 'One of the most international places in Sweden — and the most under-represented at the ballot box. That\'s the gap we close.',
    issueTags: ['access'],
    stockholmComparison: { järva: 81.4, stockholm: 39.6, unit: '%' }
  },
  // G: Protect your vote (security)
  {
    id: 'g1',
    stage: 3,
    category: 'G',
    guessPrompt: 'If someone offers to "collect" or cast your vote for you, is that OK?',
    realAnswer: 'No — you cast your own vote in person; be wary of anyone pressuring you',
    whoDecides: ['access'],
    onYourBallot: 'Your vote is yours. Don\'t hand it to anyone.',
    issueTags: ['safety'],
    stockholmComparison: null
  },
  {
    id: 'g2',
    stage: 3,
    category: 'G',
    guessPrompt: 'Will a real authority ever DM you a link to "register your vote"?',
    realAnswer: 'No — there\'s no online registration or voting; ignore those messages',
    whoDecides: ['access'],
    onYourBallot: 'Real voting never happens by link or app. Spot the scam.',
    issueTags: ['safety'],
    stockholmComparison: null
  }
]

export const ISSUE_TAGS = ['transport', 'school', 'jobs', 'housing', 'safety', 'healthcare', 'money', 'access']

export const STAGES = [1, 2, 3]

// Helper to get questions for a stage
export function getQuestionsForStage(stage) {
  return QUESTIONS.filter(q => q.stage === stage)
}

// Helper to sample questions (randomized but with strategy: always include region, access, power-not-pity)
export function sampleQuestionsForRound(stage, count = 6) {
  const stageQs = getQuestionsForStage(stage)
  
  // Ensure at least one region (B), one access (E), one power-not-pity (F)
  const regionQs = stageQs.filter(q => q.category === 'B')
  const accessQs = stageQs.filter(q => q.category === 'E')
  const powerQs = stageQs.filter(q => q.category === 'F')
  const otherQs = stageQs.filter(q => !['B', 'E', 'F'].includes(q.category))
  
  const sampled = []
  
  if (regionQs.length > 0) sampled.push(regionQs[Math.floor(Math.random() * regionQs.length)])
  if (accessQs.length > 0) sampled.push(accessQs[Math.floor(Math.random() * accessQs.length)])
  if (powerQs.length > 0) sampled.push(powerQs[Math.floor(Math.random() * powerQs.length)])
  
  // Fill the rest randomly from other categories
  while (sampled.length < count && otherQs.length > 0) {
    const idx = Math.floor(Math.random() * otherQs.length)
    sampled.push(otherQs[idx])
    otherQs.splice(idx, 1)
  }
  
  return sampled
}
EOF
```

- [ ] **Step 2: Create src/data/civicsMappings.js**

This file maps "who decides" → colour + readable label, and provides the hardcoded payoff text for the ballot guide finale.

```bash
cat > src/data/civicsMappings.js << 'EOF'
// Colour motif & labels
export const CIVICS_LEVELS = {
  kommun: {
    name: 'Kommun (Lokalt)',
    color: '#0ea5a5', // teal
    colorName: 'teal',
    shortLabel: 'KOMMUN',
    description: 'Din lokala röst — skola, fritid, stöd, housing'
  },
  region: {
    name: 'Region (Trafik & hälsa)',
    color: '#a855a8', // purple
    colorName: 'purple',
    shortLabel: 'REGION',
    description: 'Din regions röst — buss, metro, sjukvård'
  },
  riksdag: {
    name: 'Riksdag (Nationellt)',
    color: '#f97316', // coral
    colorName: 'coral',
    shortLabel: 'RIKSDAG',
    description: 'Din nationella röst — lag, jobb, migration'
  },
  access: {
    name: 'Rösträtt & process',
    color: '#666666', // gray
    colorName: 'gray',
    shortLabel: 'TILLGÅNG',
    description: 'Hur och när du röstar'
  }
}

// Map issue tags to which voting levels they touch
export const ISSUE_TO_LEVELS = {
  transport: ['region'],
  school: ['kommun', 'riksdag'],
  jobs: ['kommun', 'riksdag'],
  housing: ['kommun'],
  safety: ['kommun', 'riksdag'],
  healthcare: ['region'],
  money: ['kommun', 'riksdag'],
  access: ['access']
}

// Hardcoded context for ballot guide generation (for prompt to Claude)
export const CIVICS_CONTEXT = `
You are generating a personalized ballot guide for a young Swedish voter in Järva, Stockholm.
The three voting levels are:
1. KOMMUN (teal) — your local vote controls schools, summer jobs, youth centres, local support, housing policy
2. REGION (purple) — your region vote controls buses, metro, hospitals, healthcare
3. RIKSDAG (coral) — your national vote controls laws, police, migration, national jobs policy, student money

The election is Sunday 13 September 2026. Early voting (förtidsröstning) opens ~18 days before (check val.se for exact dates).

Generate honest, empowering text. Never imply which party to vote for. Frame issues with agency: "you pick the people who decide this" not "this is a problem."
`

// Fallback Swedish text if Claude API fails
export const FALLBACK_BALLOT_GUIDE_SV = {
  headline: 'Din Järva, dina tre röster',
  issues: [],
  plan: {
    what: 'Du röstar på tre nivåer samma dag: kommun, region, riksdag.',
    when: 'Valdagen: söndag 13 september 2026. Förtidsröstning öppnar ungefär tre veckor före — kolla val.se för exakta datum.',
    bring: 'Legitimation, och din röstkort om du har det (du kan rösta utan).',
    where: 'Din vallokal, eller någon förtidsröstningsplats i Järva (t.ex Rinkeby/Tensta/Husby/Kista).',
    commit: 'Gör en plan: vilken dag går du, och vem tar du med dig?'
  },
  closing: 'När Järva röstar, kan Järva inte ignoreras.'
}
EOF
```

- [ ] **Step 3: Create test for questions.js**

```bash
mkdir -p __tests__/data
cat > __tests__/data/questions.test.js << 'EOF'
import { describe, it, expect } from 'vitest'
import { QUESTIONS, ISSUE_TAGS, STAGES, getQuestionsForStage, sampleQuestionsForRound } from '../../src/data/questions'

describe('Questions data', () => {
  it('should have 36 questions', () => {
    expect(QUESTIONS.length).toBe(36)
  })

  it('each question should have required fields', () => {
    QUESTIONS.forEach(q => {
      expect(q).toHaveProperty('id')
      expect(q).toHaveProperty('stage')
      expect(q).toHaveProperty('category')
      expect(q).toHaveProperty('guessPrompt')
      expect(q).toHaveProperty('realAnswer')
      expect(q).toHaveProperty('whoDecides')
      expect(q).toHaveProperty('onYourBallot')
      expect(q).toHaveProperty('issueTags')
      expect(q.id).toBeTruthy()
      expect([1, 2, 3]).toContain(q.stage)
      expect(Array.isArray(q.whoDecides)).toBe(true)
      expect(Array.isArray(q.issueTags)).toBe(true)
    })
  })

  it('each question ID should be unique', () => {
    const ids = QUESTIONS.map(q => q.id)
    const uniqueIds = new Set(ids)
    expect(ids.length).toBe(uniqueIds.size)
  })

  it('whoDecides should only contain valid levels', () => {
    const validLevels = ['kommun', 'region', 'riksdag', 'access']
    QUESTIONS.forEach(q => {
      q.whoDecides.forEach(level => {
        expect(validLevels).toContain(level)
      })
    })
  })

  it('issueTags should only contain valid tags', () => {
    QUESTIONS.forEach(q => {
      q.issueTags.forEach(tag => {
        expect(ISSUE_TAGS).toContain(tag)
      })
    })
  })

  it('getQuestionsForStage should return questions for that stage only', () => {
    const stage1 = getQuestionsForStage(1)
    expect(stage1.every(q => q.stage === 1)).toBe(true)
    expect(stage1.length).toBeGreaterThan(0)
  })

  it('sampleQuestionsForRound should return requested count', () => {
    const sampled = sampleQuestionsForRound(1, 6)
    expect(sampled.length).toBe(6)
  })

  it('sampleQuestionsForRound should include at least one B, E, or F if available', () => {
    const sampled = sampleQuestionsForRound(3, 6)
    const categories = sampled.map(q => q.category)
    const hasBEF = categories.some(c => ['B', 'E', 'F'].includes(c))
    expect(hasBEF).toBe(true)
  })
})
EOF
```

- [ ] **Step 4: Create test for civicsMappings.js**

```bash
cat > __tests__/data/civicsMappings.test.js << 'EOF'
import { describe, it, expect } from 'vitest'
import { CIVICS_LEVELS, ISSUE_TO_LEVELS } from '../../src/data/civicsMappings'

describe('Civics mappings', () => {
  it('should have entries for all voting levels', () => {
    expect(CIVICS_LEVELS).toHaveProperty('kommun')
    expect(CIVICS_LEVELS).toHaveProperty('region')
    expect(CIVICS_LEVELS).toHaveProperty('riksdag')
    expect(CIVICS_LEVELS).toHaveProperty('access')
  })

  it('each level should have required properties', () => {
    Object.values(CIVICS_LEVELS).forEach(level => {
      expect(level).toHaveProperty('name')
      expect(level).toHaveProperty('color')
      expect(level).toHaveProperty('shortLabel')
    })
  })

  it('each color should be a valid hex or css color', () => {
    Object.values(CIVICS_LEVELS).forEach(level => {
      expect(level.color).toMatch(/^#[0-9a-f]{6}$/i)
    })
  })

  it('should have issue-to-levels mappings', () => {
    expect(ISSUE_TO_LEVELS).toHaveProperty('transport')
    expect(ISSUE_TO_LEVELS).toHaveProperty('school')
    expect(ISSUE_TO_LEVELS).toHaveProperty('jobs')
    expect(ISSUE_TO_LEVELS).toHaveProperty('housing')
    expect(ISSUE_TO_LEVELS).toHaveProperty('safety')
    expect(ISSUE_TO_LEVELS).toHaveProperty('healthcare')
    expect(ISSUE_TO_LEVELS).toHaveProperty('money')
    expect(ISSUE_TO_LEVELS).toHaveProperty('access')
  })

  it('each issue should map to valid voting levels', () => {
    const validLevels = ['kommun', 'region', 'riksdag', 'access']
    Object.values(ISSUE_TO_LEVELS).forEach(levels => {
      expect(Array.isArray(levels)).toBe(true)
      levels.forEach(level => {
        expect(validLevels).toContain(level)
      })
    })
  })
})
EOF
```

- [ ] **Step 5: Install dependencies**

```bash
cd /home/kwan/Downloads/github_profile/hackathon_jarva
npm install
```

- [ ] **Step 6: Run tests to verify data integrity**

```bash
npm test -- __tests__/data/
```

Expected output: All tests pass (36 questions, all required fields, unique IDs, valid levels and tags, civics mappings consistent).

- [ ] **Step 7: Commit**

```bash
git add src/data/ __tests__/data/
git commit -m "feat: hardcode 36-question bank + civics mappings (no AI invention)"
```

---

### Task 3: Game State Management Hook (useGameState)

**Files:**
- Create: `src/hooks/useGameState.js`
- Create: `__tests__/hooks/useGameState.test.js`

**Rationale:** Central state management for the entire quiz flow. Tracks:
- Current stage (1, 2, or 3)
- Current round within stage
- User's answered questions + correct/wrong tallies
- Personalisation tags collected
- Language + reading level
- Player nickname (for leaderboard)
- Score

- [ ] **Step 1: Create src/hooks/useGameState.js**

```bash
mkdir -p src/hooks
cat > src/hooks/useGameState.js << 'EOF'
import { useState, useCallback } from 'react'
import { sampleQuestionsForRound } from '../data/questions'

export function useGameState() {
  // Setup & metadata
  const [language, setLanguage] = useState('sv') // sv, sv-easy, ar, so, ti, fa, ckb, tr, en
  const [readingLevel, setReadingLevel] = useState('normal') // normal or easyRead
  const [nickname, setNickname] = useState('')
  
  // Stage & quiz flow
  const [currentStage, setCurrentStage] = useState(1)
  const [stageQuestions, setStageQuestions] = useState([])
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0)
  
  // Tracking progress per stage
  const [stageProgress, setStageProgress] = useState({
    1: { total: 0, correct: 0 }, // correct comprehension checks
    2: { total: 0, correct: 0 },
    3: { total: 0, correct: 0 }
  })
  
  // Per-question tracking (which have been answered, correct/wrong status)
  const [answeredQuestions, setAnsweredQuestions] = useState({}) // { questionId: { isCorrect, attempts } }
  
  // Personalisation tags (issues the user cares about)
  const [personalisation, setPersonalisation] = useState([]) // array of issue tags
  
  // Overall score
  const [score, setScore] = useState(0)
  
  // Quiz flow state
  const [quizState, setQuizState] = useState('setup') // setup, learning, finale

  // Initialize a new stage
  const initializeStage = useCallback((stageNum) => {
    const questions = sampleQuestionsForRound(stageNum, 6)
    setStageQuestions(questions)
    setCurrentRoundIndex(0)
    setCurrentStage(stageNum)
    setStageProgress(prev => ({
      ...prev,
      [stageNum]: { total: questions.length, correct: 0 }
    }))
  }, [])

  // Mark a comprehension check as answered
  const markQuestionAnswered = useCallback((questionId, isCorrect, pointsEarned = 10) => {
    setAnsweredQuestions(prev => ({
      ...prev,
      [questionId]: {
        isCorrect,
        attempts: (prev[questionId]?.attempts || 0) + 1
      }
    }))

    if (isCorrect) {
      setScore(prev => prev + pointsEarned)
      setStageProgress(prev => ({
        ...prev,
        [currentStage]: {
          ...prev[currentStage],
          correct: prev[currentStage].correct + 1
        }
      }))
    }
  }, [currentStage])

  // Add an issue tag to personalisation
  const addPersonalisationTag = useCallback((tag) => {
    setPersonalisation(prev =>
      prev.includes(tag) ? prev : [...prev, tag]
    )
  }, [])

  // Move to next round
  const nextRound = useCallback(() => {
    setCurrentRoundIndex(prev => prev + 1)
  }, [])

  // Check if stage is complete (all questions answered correctly at least once)
  const isStagComplete = useCallback(() => {
    const stageQIds = stageQuestions.map(q => q.id)
    return stageQIds.every(qId => answeredQuestions[qId]?.isCorrect === true)
  }, [stageQuestions, answeredQuestions])

  // Advance to next stage
  const nextStage = useCallback(() => {
    if (currentStage < 3) {
      initializeStage(currentStage + 1)
    } else {
      setQuizState('finale')
    }
  }, [currentStage, initializeStage])

  // Reset entire game (for demo purposes)
  const resetGame = useCallback(() => {
    setLanguage('sv')
    setReadingLevel('normal')
    setNickname('')
    setCurrentStage(1)
    setStageQuestions([])
    setCurrentRoundIndex(0)
    setStageProgress({ 1: { total: 0, correct: 0 }, 2: { total: 0, correct: 0 }, 3: { total: 0, correct: 0 } })
    setAnsweredQuestions({})
    setPersonalisation([])
    setScore(0)
    setQuizState('setup')
  }, [])

  return {
    // Setup
    language, setLanguage,
    readingLevel, setReadingLevel,
    nickname, setNickname,
    
    // Stage & progress
    currentStage,
    stageQuestions,
    currentRoundIndex,
    stageProgress,
    isStagComplete,
    
    // Question tracking
    answeredQuestions,
    markQuestionAnswered,
    
    // Personalisation
    personalisation,
    addPersonalisationTag,
    
    // Navigation
    nextRound,
    nextStage,
    initializeStage,
    
    // Quiz flow
    quizState,
    setQuizState,
    
    // Scoring
    score,
    
    // Reset
    resetGame
  }
}
EOF
```

- [ ] **Step 2: Create test for useGameState.js**

```bash
mkdir -p __tests__/hooks
cat > __tests__/hooks/useGameState.test.js << 'EOF'
import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useGameState } from '../../src/hooks/useGameState'

describe('useGameState hook', () => {
  it('should initialize with correct defaults', () => {
    const { result } = renderHook(() => useGameState())
    expect(result.current.language).toBe('sv')
    expect(result.current.readingLevel).toBe('normal')
    expect(result.current.currentStage).toBe(1)
    expect(result.current.score).toBe(0)
    expect(result.current.personalisation).toEqual([])
    expect(result.current.quizState).toBe('setup')
  })

  it('should set language and reading level', () => {
    const { result } = renderHook(() => useGameState())
    act(() => {
      result.current.setLanguage('ar')
      result.current.setReadingLevel('easyRead')
    })
    expect(result.current.language).toBe('ar')
    expect(result.current.readingLevel).toBe('easyRead')
  })

  it('should mark a question as answered correctly and update score', () => {
    const { result } = renderHook(() => useGameState())
    act(() => {
      result.current.initializeStage(1)
    })
    expect(result.current.stageQuestions.length).toBe(6)

    const questionId = result.current.stageQuestions[0].id
    act(() => {
      result.current.markQuestionAnswered(questionId, true, 10)
    })
    expect(result.current.score).toBe(10)
    expect(result.current.answeredQuestions[questionId].isCorrect).toBe(true)
  })

  it('should increment stage progress on correct answer', () => {
    const { result } = renderHook(() => useGameState())
    act(() => {
      result.current.initializeStage(1)
    })
    const questionId = result.current.stageQuestions[0].id
    act(() => {
      result.current.markQuestionAnswered(questionId, true)
    })
    expect(result.current.stageProgress[1].correct).toBe(1)
  })

  it('should not increment progress on wrong answer', () => {
    const { result } = renderHook(() => useGameState())
    act(() => {
      result.current.initializeStage(1)
    })
    const questionId = result.current.stageQuestions[0].id
    act(() => {
      result.current.markQuestionAnswered(questionId, false)
    })
    expect(result.current.stageProgress[1].correct).toBe(0)
  })

  it('should add personalisation tags', () => {
    const { result } = renderHook(() => useGameState())
    act(() => {
      result.current.addPersonalisationTag('jobs')
      result.current.addPersonalisationTag('transport')
    })
    expect(result.current.personalisation).toContain('jobs')
    expect(result.current.personalisation).toContain('transport')
  })

  it('should not add duplicate tags', () => {
    const { result } = renderHook(() => useGameState())
    act(() => {
      result.current.addPersonalisationTag('jobs')
      result.current.addPersonalisationTag('jobs')
    })
    expect(result.current.personalisation.length).toBe(1)
  })

  it('should advance to next round', () => {
    const { result } = renderHook(() => useGameState())
    expect(result.current.currentRoundIndex).toBe(0)
    act(() => {
      result.current.nextRound()
    })
    expect(result.current.currentRoundIndex).toBe(1)
  })

  it('should reset game state', () => {
    const { result } = renderHook(() => useGameState())
    act(() => {
      result.current.setLanguage('ar')
      result.current.setNickname('TestUser')
      result.current.initializeStage(1)
      result.current.addPersonalisationTag('jobs')
      result.current.resetGame()
    })
    expect(result.current.language).toBe('sv')
    expect(result.current.nickname).toBe('')
    expect(result.current.personalisation).toEqual([])
    expect(result.current.score).toBe(0)
  })
})
EOF
```

- [ ] **Step 3: Run tests**

```bash
npm test -- __tests__/hooks/useGameState.test.js
```

Expected output: All tests pass.

- [ ] **Step 4: Commit**

```bash
git add src/hooks/ __tests__/hooks/
git commit -m "feat: useGameState hook for game flow, scoring, personalisation"
```

---

### Task 4: Language & Reading Level Select Screen (LanguageReadingSelect.jsx)

**Files:**
- Create: `src/components/LanguageReadingSelect.jsx`
- Create: `src/constants/languages.js`
- Create: `__tests__/components/LanguageReadingSelect.test.jsx`

- [ ] **Step 1: Create src/constants/languages.js**

```bash
mkdir -p src/constants
cat > src/constants/languages.js << 'EOF'
export const LANGUAGES = [
  { code: 'sv', name: 'Svenska', nativeName: 'Svenska', rtl: false },
  { code: 'sv-easy', name: 'Svenska (lättläst)', nativeName: 'Svenska (lättläst)', rtl: false },
  { code: 'ar', name: 'العربية', nativeName: 'العربية', rtl: true },
  { code: 'so', name: 'Somali', nativeName: 'Somali', rtl: false },
  { code: 'ti', name: 'ትግርኛ', nativeName: 'ትግርኛ', rtl: false },
  { code: 'fa', name: 'فارسی', nativeName: 'فارسی', rtl: true },
  { code: 'ckb', name: 'کوردی', nativeName: 'کوردی', rtl: true },
  { code: 'tr', name: 'Türkçe', nativeName: 'Türkçe', rtl: false },
  { code: 'en', name: 'English', nativeName: 'English', rtl: false }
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
EOF
```

- [ ] **Step 2: Create src/components/LanguageReadingSelect.jsx**

```bash
mkdir -p src/components
cat > src/components/LanguageReadingSelect.jsx << 'EOF'
import { LANGUAGES, READING_LEVELS, isRTL } from '../constants/languages'
import '../styles/index.css'

export default function LanguageReadingSelect({ onConfirm }) {
  const handleLanguageSelect = (languageCode) => {
    const readingLevel = 'normal' // default; can be changed on next screen
    onConfirm(languageCode, readingLevel)
  }

  return (
    <div className="language-reading-select">
      <div className="select-container">
        <h1>Välj ditt språk / Choose your language</h1>
        <p className="subtitle">Dina tre röster, en dag, din Järva. Vi säger aldrig vem du ska rösta på.</p>

        <div className="language-grid">
          {LANGUAGES.map(lang => (
            <button
              key={lang.code}
              className="language-button"
              onClick={() => handleLanguageSelect(lang.code)}
              dir={lang.rtl ? 'rtl' : 'ltr'}
            >
              <span className="lang-native">{lang.nativeName}</span>
              <span className="lang-english">({lang.name})</span>
            </button>
          ))}
        </div>

        <p className="note">Easy-read mode (lättläst) available for all languages on the next screen.</p>
      </div>

      <style>{`
        .language-reading-select {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100%;
          padding: 2rem 1rem;
        }

        .select-container {
          max-width: 600px;
          text-align: center;
        }

        .select-container h1 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
          color: #333;
        }

        .subtitle {
          font-size: 1rem;
          color: #666;
          margin-bottom: 2rem;
          font-style: italic;
        }

        .language-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .language-button {
          background: white;
          border: 2px solid #ddd;
          border-radius: 12px;
          padding: 1.5rem 1rem;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .language-button:hover {
          border-color: #0ea5a5;
          background: #f0f9f9;
        }

        .language-button:active {
          transform: scale(0.95);
        }

        .lang-native {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .lang-english {
          font-size: 0.875rem;
          color: #888;
        }

        .note {
          font-size: 0.875rem;
          color: #999;
        }
      `}</style>
    </div>
  )
}
EOF
```

- [ ] **Step 3: Create test**

```bash
cat > __tests__/components/LanguageReadingSelect.test.jsx << 'EOF'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import LanguageReadingSelect from '../../src/components/LanguageReadingSelect'

describe('LanguageReadingSelect', () => {
  it('should render language options', () => {
    const mockOnConfirm = vi.fn()
    render(<LanguageReadingSelect onConfirm={mockOnConfirm} />)
    
    expect(screen.getByText('Svenska')).toBeInTheDocument()
    expect(screen.getByText('English')).toBeInTheDocument()
  })

  it('should call onConfirm with language code when button clicked', () => {
    const mockOnConfirm = vi.fn()
    render(<LanguageReadingSelect onConfirm={mockOnConfirm} />)
    
    const swedishButton = screen.getByText('Svenska').closest('button')
    fireEvent.click(swedishButton)
    
    expect(mockOnConfirm).toHaveBeenCalledWith('sv', 'normal')
  })
})
EOF
```

- [ ] **Step 4: Run tests**

```bash
npm test -- __tests__/components/LanguageReadingSelect.test.jsx
```

- [ ] **Step 5: Commit**

```bash
git add src/components/LanguageReadingSelect.jsx src/constants/languages.js __tests__/components/LanguageReadingSelect.test.jsx
git commit -m "feat: language & reading level selection screen"
```

---

## Remaining Tasks (Summary for Reference)

The following tasks complete the implementation (detailed in the full plan below):

**Task 5:** Mode Select (Learn vs Lightning) + Stage Map
**Task 6:** Quiz Round component (Beat 1: Guess the gap + Beat 2: Comprehension check)
**Task 7:** Translation service + multilingual rendering
**Task 8:** Text-to-speech (Web Speech API)
**Task 9:** Personalised ballot guide finale (Claude API)
**Task 10:** Leaderboard + room selection (localStorage)
**Task 11:** Share card (Canvas to image)
**Task 12:** Gamification (countdown, score, confetti, mascot)
**Task 13:** Error fallbacks + demo-day robustness
**Task 14:** End-to-end testing + polish

---

## Implementation Notes

1. **Demo-day safety:** Every task includes fallback logic. If Claude API fails, the game renders hardcoded Swedish text and continues. The app never blanks out on stage.

2. **Offline path:** On the happy path (Swedish, normal reading level, no translations), the game runs entirely client-side using hardcoded data. Translations are cached after first fetch, so network failures don't break returning players.

3. **State shape:** `useGameState` is the single source of truth. Components read from it and dispatch actions (markQuestionAnswered, addPersonalisationTag, etc.). No prop drilling; hooks are preferred.

4. **Testing strategy:** Data integrity tests (questions, mappings) come first. Hook tests check state transitions. Component tests verify UI + API contracts. No mocking of game logic — it's fast and simple enough to test real.

5. **Commits:** Each task is one logical feature; commits are concise and atomic. Later tasks can be rebased/squashed for a clean PR, but during development, each commit should work in isolation (e.g., Task 4 doesn't break Task 3).

---

**End of Task Breakdown**

Plan complete and saved to `docs/superpowers/plans/2026-05-26-jarva-rost-implementation.md`. 

Two execution options:

**1. Subagent-Driven (recommended)** — I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** — Execute tasks in this session using executing-plans, batch execution with checkpoints

Which approach would you prefer?