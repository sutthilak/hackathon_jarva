import { CIVICS_CONTEXT, ISSUE_TO_LEVELS } from '../data/civicsMappings'

const API_URL = 'https://api.anthropic.com/v1/messages'

export async function generateBallotGuide(issueTags, language = 'sv', readingLevel = 'normal') {
  const levelsSet = new Set()
  issueTags.forEach(tag => {
    const levels = ISSUE_TO_LEVELS[tag] || []
    levels.forEach(level => levelsSet.add(level))
  })

  try {
    const prompt = `Generate personalized ballot guide in JSON format based on issues: ${issueTags.join(', ')}. Return ONLY valid JSON with: headline, issues (array), plan (object), closing.`

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1500,
        messages: [{ role: 'user', content: prompt }]
      })
    })

    if (!response.ok) return null

    const data = await response.json()
    const jsonStr = data.content.filter(b => b.type === 'text').map(b => b.text).join('\n')
    return JSON.parse(jsonStr)
  } catch (error) {
    console.error('Ballot guide error:', error)
    return null
  }
}
