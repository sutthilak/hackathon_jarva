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
