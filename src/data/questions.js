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
