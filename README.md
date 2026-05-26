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
