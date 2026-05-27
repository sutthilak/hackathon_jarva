import { CIVICS_CONTEXT, ISSUE_TO_LEVELS } from '../data/civicsMappings'

const API_URL = 'https://api.anthropic.com/v1/messages'
const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

// Fallback guide if API fails
const FALLBACK_GUIDES = {
  sv: {
    headline: 'Din personliga röstguide',
    issues: [
      {
        issue: 'Välja din röst',
        stake: 'Du har lärt dig om tre olika nivåer av röster på en valdag. Varje röst spelar roll.',
        vote_line: 'Kommun, Region, Riksdag — använd alla tre.',
      },
      {
        issue: 'Ge Järva en röst',
        stake: 'Lågt valdeltagande betyder att partier kampanjar någon annanstans. Din röst gör Järva synlig.',
        vote_line: 'Se till att Järva räknas.',
      },
    ],
    plan: {
      when: 'Söndag 13 september 2026.',
      where: 'Din närmaste vallokal.',
      bring: 'Ta med ditt pass eller körkort.',
    },
    closing: 'En röst för Järva. För framtiden.',
  },
  en: {
    headline: 'Your personal voting guide',
    issues: [
      {
        issue: 'Choose your votes',
        stake: 'You learned about three different levels of voting on election day. Each vote matters.',
        vote_line: 'Kommun, Region, Riksdag — use all three.',
      },
      {
        issue: 'Give Järva a voice',
        stake: 'Low turnout means parties campaign elsewhere. Your vote makes Järva visible.',
        vote_line: 'Make sure Järva counts.',
      },
    ],
    plan: {
      when: 'Sunday, September 13, 2026.',
      where: 'Your nearest polling station.',
      bring: 'Bring your passport or driver\'s license.',
    },
    closing: 'One vote for Järva. For the future.',
  },
}

const API_TIMEOUT = 5000 // 5 second timeout

export async function generateBallotGuide(issueTags = [], language = 'sv', readingLevel = 'normal') {
  // If no API key, return fallback
  if (!API_KEY) {
    return FALLBACK_GUIDES[language] || FALLBACK_GUIDES['en']
  }

  try {
    const issuesStr = issueTags && issueTags.length > 0 ? issueTags.join(', ') : 'voting rights'

    const systemPrompt =
      language === 'sv'
        ? `Du är en neutral rådgivare för väljare i Stockholm. Skapa en personlig röstguide baserad på användarens intressen.
        Svara BARA med valid JSON, ingen förklarande text före eller efter.
        Partierna är: Moderaterna, Socialdemokraterna, Sverige Demokraterna, Miljöpartiet, Vänsterpartiet, Centerpartiet, Folkpartiet, Kristdemokraterna, Piratpartiet, Jobbpartiet.
        Var neutral — förklara vad varje partis fokus är utan att rekommendera en vinnare.
        Användarens intressen: ${issuesStr}`
        : `You are a neutral voting advisor for Stockholm. Create a personalized voting guide based on the user's interests.
        Reply ONLY with valid JSON, no explanatory text before or after.
        The parties are: Moderaterna, Socialdemokraterna, Sverige Demokraterna, Miljöpartiet, Vänsterpartiet, Centerpartiet, Folkpartiet, Kristdemokraterna, Piratpartiet, Jobbpartiet.
        Be neutral — explain what each party's focus is without recommending a winner.
        User interests: ${issuesStr}`

    const userPrompt =
      language === 'sv'
        ? `Generera en personlig röstguide i JSON-format med dessa fält:
{
  "headline": "Din röstguide",
  "summary": "En kort personlig sammanfattning",
  "issues": [
    {
      "issue": "Tema",
      "context": "Varför det spelar roll",
      "parties": ["Party1 fokuserar på...", "Party2 fokuserar på..."]
    }
  ],
  "your_votes": {
    "kommun": "Vad du röstar på lokalt",
    "region": "Vad du röstar på regionalt",
    "riksdag": "Vad du röstar på nationellt"
  },
  "plan": {
    "when": "13 september 2026",
    "where": "Din vallokal",
    "bring": "Pass eller körkort"
  },
  "closing": "Avslutande inspirerande budskap"
}`
        : `Generate a personal voting guide in JSON format with these fields:
{
  "headline": "Your Voting Guide",
  "summary": "A brief personal summary",
  "issues": [
    {
      "issue": "Topic",
      "context": "Why it matters",
      "parties": ["Party1 focuses on...", "Party2 focuses on..."]
    }
  ],
  "your_votes": {
    "kommun": "What you're voting on locally",
    "region": "What you're voting on regionally",
    "riksdag": "What you're voting on nationally"
  },
  "plan": {
    "when": "September 13, 2026",
    "where": "Your polling station",
    "bring": "Passport or driver's license"
  },
  "closing": "Inspiring closing message"
}`

    // Add timeout to fetch
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT)

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
      },
      body: JSON.stringify({
        model: 'claude-opus-4-1-20250805',
        max_tokens: 2000,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      }),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      console.warn('Ballot guide API error:', response.status, 'using fallback')
      return FALLBACK_GUIDES[language] || FALLBACK_GUIDES['en']
    }

    const data = await response.json()
    const content = data.content?.[0]?.text || ''

    // Extract JSON from response (may include markdown code blocks)
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      console.warn('Could not parse ballot guide JSON, using fallback')
      return FALLBACK_GUIDES[language] || FALLBACK_GUIDES['en']
    }

    const guide = JSON.parse(jsonMatch[0])
    return guide
  } catch (error) {
    if (error.name === 'AbortError') {
      console.warn('Ballot guide API timeout, using fallback')
    } else {
      console.error('Ballot guide generation error:', error)
    }
    return FALLBACK_GUIDES[language] || FALLBACK_GUIDES['en']
  }
}
