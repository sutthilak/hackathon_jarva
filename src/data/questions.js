// All numbers are from Stockholm stad Områdesfakta Järva (Dec 2025) + 2022 election
// DO NOT let AI invent or alter these facts or their civics mappings.
//
// Translatable fields (guessPrompt, realAnswer, onYourBallot) are objects keyed
// by language code. Lookups fall back: requested lang -> sv -> en.
// `choices` (when present) are 4-button multi-choice options for non-numeric questions.
// Numeric questions (those with `stockholmComparison`) use a slider and have no choices.

export const QUESTIONS = [
  // A: The big picture
  {
    id: 'a1',
    stage: 1,
    category: 'A',
    guessPrompt: {
      sv: 'Hur stor andel av Järva röstade 2022, jämfört med resten av Stockholm?',
      en: 'What share of Järva voted in 2022, vs the rest of Stockholm?',
    },
    realAnswer: {
      sv: '56,1 % mot 79,9 %',
      en: '56.1% vs 79.9%',
    },
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: {
      sv: 'Lågt valdeltagande = partierna kampanjar någon annanstans. Att rösta är hur Järva slutar bli ignorerat.',
      en: 'Low turnout = parties campaign elsewhere. Voting is how Järva stops being ignored.',
    },
    issueTags: ['access'],
    stockholmComparison: { järva: 56.1, stockholm: 79.9, unit: '%' },
  },
  {
    id: 'a2',
    stage: 1,
    category: 'A',
    guessPrompt: {
      sv: 'Hur många separata röster lägger du på en valdag i Sverige?',
      en: 'How many separate votes do you cast on one election day in Sweden?',
    },
    realAnswer: {
      sv: 'Tre — kommun, region, riksdag',
      en: 'Three — kommun, region, riksdag',
    },
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: {
      sv: 'Tre röster, en dag. De flesta vet inte att det är tre olika saker.',
      en: 'Three votes, one day. Most people don\'t know they\'re three different things.',
    },
    issueTags: ['access'],
    stockholmComparison: null,
    choices: [
      { sv: 'En', en: 'One', isCorrect: false },
      { sv: 'Två', en: 'Two', isCorrect: false },
      { sv: 'Tre', en: 'Three', isCorrect: true },
      { sv: 'Fyra', en: 'Four', isCorrect: false },
    ],
  },
  {
    id: 'a3',
    stage: 1,
    category: 'A',
    guessPrompt: {
      sv: 'Hur många unga i åldern 16–24 bor i Järva?',
      en: 'How many young people aged 16–24 live in Järva?',
    },
    realAnswer: {
      sv: '~12 400',
      en: '~12,400',
    },
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: {
      sv: 'Om ni röstade som ett block skulle inget parti kunna ignorera er.',
      en: 'If you voted as a bloc, no party could ignore you.',
    },
    issueTags: ['access'],
    stockholmComparison: null,
    choices: [
      { sv: '~4 000', en: '~4,000', isCorrect: false },
      { sv: '~8 000', en: '~8,000', isCorrect: false },
      { sv: '~12 400', en: '~12,400', isCorrect: true },
      { sv: '~20 000', en: '~20,000', isCorrect: false },
    ],
  },
  {
    id: 'a4',
    stage: 1,
    category: 'A',
    guessPrompt: {
      sv: 'Krymper eller växer Järvas befolkning?',
      en: 'Is Järva\'s population shrinking or growing?',
    },
    realAnswer: {
      sv: 'Växer — netto +1 144 år 2025',
      en: 'Growing — net +1,144 in 2025',
    },
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: {
      sv: 'Ett växande område är en växande röst — om det röstar.',
      en: 'A growing area is a growing voice — if it votes.',
    },
    issueTags: ['access'],
    stockholmComparison: null,
    choices: [
      { sv: 'Växer', en: 'Growing', isCorrect: true },
      { sv: 'Krymper', en: 'Shrinking', isCorrect: false },
      { sv: 'Oförändrad', en: 'Unchanged', isCorrect: false },
      { sv: 'Vet ej', en: 'Don\'t know', isCorrect: false },
    ],
  },
  // B: The REGION vote
  {
    id: 'b1',
    stage: 1,
    category: 'B',
    guessPrompt: {
      sv: 'Vem driver SL-bussarna och tunnelbanan du åker med?',
      en: 'Who runs the SL buses and the metro you take?',
    },
    realAnswer: {
      sv: 'Regionen (Region Stockholm driver SL)',
      en: 'The Region (Region Stockholm runs SL)',
    },
    whoDecides: ['region'],
    onYourBallot: {
      sv: 'Din pendling är regionrösten — den ingen pratar om.',
      en: 'Your commute is the region vote — the one nobody talks about.',
    },
    issueTags: ['transport'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen (Stockholms stad)', en: 'The Municipality (Stockholms stad)', isCorrect: false },
      { sv: 'Regionen (Region Stockholm)', en: 'The Region (Region Stockholm)', isCorrect: true },
      { sv: 'Riksdagen (staten)', en: 'The Parliament (the state)', isCorrect: false },
      { sv: 'Ett privat företag', en: 'A private company', isCorrect: false },
    ],
  },
  {
    id: 'b2',
    stage: 2,
    category: 'B',
    guessPrompt: {
      sv: 'Vem ansvarar för din vårdcentral?',
      en: 'Who\'s responsible for your vårdcentral?',
    },
    realAnswer: {
      sv: 'Regionen',
      en: 'The Region',
    },
    whoDecides: ['region'],
    onYourBallot: {
      sv: 'Vården är regionrösten.',
      en: 'Healthcare is the region vote.',
    },
    issueTags: ['healthcare'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: false },
      { sv: 'Regionen', en: 'The Region', isCorrect: true },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: false },
      { sv: 'Försäkringskassan', en: 'Försäkringskassan', isCorrect: false },
    ],
  },
  {
    id: 'b3',
    stage: 2,
    category: 'B',
    guessPrompt: {
      sv: 'Vem driver BUP (barn- och ungdomspsykiatrin)?',
      en: 'Who runs BUP (youth mental-health care)?',
    },
    realAnswer: {
      sv: 'Regionen',
      en: 'The Region',
    },
    whoDecides: ['region'],
    onYourBallot: {
      sv: 'Psykisk hälsa = regionrösten.',
      en: 'Mental-health care = region vote.',
    },
    issueTags: ['healthcare'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: false },
      { sv: 'Regionen', en: 'The Region', isCorrect: true },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: false },
      { sv: 'Skolan', en: 'The school', isCorrect: false },
    ],
  },
  {
    id: 'b4',
    stage: 2,
    category: 'B',
    guessPrompt: {
      sv: 'Vem beslutar om nya tunnelbaneutbyggnader?',
      en: 'Who decides on new metro/tunnelbana extensions?',
    },
    realAnswer: {
      sv: 'Regionen',
      en: 'The Region',
    },
    whoDecides: ['region'],
    onYourBallot: {
      sv: 'Framtida transport till Järva = regionrösten.',
      en: 'Future transport to Järva = region vote.',
    },
    issueTags: ['transport'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: false },
      { sv: 'Regionen', en: 'The Region', isCorrect: true },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: false },
      { sv: 'SL själva', en: 'SL itself', isCorrect: false },
    ],
  },
  {
    id: 'b5',
    stage: 2,
    category: 'B',
    guessPrompt: {
      sv: 'Järvas ohälsodagar per person (2024) jämfört med Stockholm?',
      en: 'Järva\'s ill-health days per person (2024) vs Stockholm?',
    },
    realAnswer: {
      sv: '19,4 mot 14,9',
      en: '19.4 vs 14.9',
    },
    whoDecides: ['region'],
    onYourBallot: {
      sv: 'Vården är ett regionbeslut — din röst formar den.',
      en: 'Health services are a region decision — your vote shapes them.',
    },
    issueTags: ['healthcare'],
    stockholmComparison: { järva: 19.4, stockholm: 14.9, unit: 'days/person' },
  },
  // C: The KOMMUN vote
  {
    id: 'c1',
    stage: 1,
    category: 'C',
    guessPrompt: {
      sv: 'Vem driver egentligen din grundskola och gymnasium?',
      en: 'Who actually runs your grundskola and gymnasium?',
    },
    realAnswer: {
      sv: 'Kommunen (riksdagen sätter bara skollagen)',
      en: 'The Kommun (the riksdag only sets the school law)',
    },
    whoDecides: ['kommun', 'riksdag'],
    onYourBallot: {
      sv: 'Din skola är främst kommunrösten.',
      en: 'Your school is mainly the kommun vote.',
    },
    issueTags: ['school'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: true },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: false },
      { sv: 'Skolverket ensamt', en: 'Skolverket alone', isCorrect: false },
    ],
  },
  {
    id: 'c2',
    stage: 1,
    category: 'C',
    guessPrompt: {
      sv: 'Vem beslutar om sommarjobb för unga?',
      en: 'Who decides about summer jobs (sommarjobb) for young people?',
    },
    realAnswer: {
      sv: 'Kommunen (Stockholms stad)',
      en: 'The Kommun (Stockholm stad)',
    },
    whoDecides: ['kommun'],
    onYourBallot: {
      sv: 'Ditt sommarjobb = kommunrösten.',
      en: 'Your sommarjobb = kommun vote.',
    },
    issueTags: ['jobs'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: true },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: false },
      { sv: 'Arbetsförmedlingen', en: 'Arbetsförmedlingen', isCorrect: false },
    ],
  },
  {
    id: 'c3',
    stage: 1,
    category: 'C',
    guessPrompt: {
      sv: 'Vem driver fritidsgårdar, bibliotek och simhallar?',
      en: 'Who runs fritidsgårdar, libraries and swimming pools?',
    },
    realAnswer: {
      sv: 'Kommunen (stadsdelsnämnd Järva)',
      en: 'The Kommun (stadsdelsnämnd Järva)',
    },
    whoDecides: ['kommun'],
    onYourBallot: {
      sv: 'Någonstans att vara = kommunrösten.',
      en: 'Somewhere to go = kommun vote.',
    },
    issueTags: ['school'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: true },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: false },
      { sv: 'Privata aktörer', en: 'Private operators', isCorrect: false },
    ],
  },
  {
    id: 'c4',
    stage: 2,
    category: 'C',
    guessPrompt: {
      sv: 'Vem äger allmännyttans lägenheter i Järva?',
      en: 'Who owns the allmännytta (public-housing) flats in Järva?',
    },
    realAnswer: {
      sv: 'Kommunen',
      en: 'The Kommun',
    },
    whoDecides: ['kommun'],
    onYourBallot: {
      sv: 'Vad som byggs, och för vem = delvis kommunrösten.',
      en: 'Who gets built, and for whom = partly the kommun vote.',
    },
    issueTags: ['housing'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: true },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: false },
      { sv: 'Privata fastighetsbolag', en: 'Private property companies', isCorrect: false },
    ],
  },
  {
    id: 'c5',
    stage: 2,
    category: 'C',
    guessPrompt: {
      sv: 'Vem beslutar om ekonomiskt bistånd (försörjningsstöd)?',
      en: 'Who decides ekonomiskt bistånd (local income support)?',
    },
    realAnswer: {
      sv: 'Kommunen (socialtjänsten)',
      en: 'The Kommun (socialtjänst)',
    },
    whoDecides: ['kommun'],
    onYourBallot: {
      sv: 'Lokalt stöd = kommunrösten.',
      en: 'Local support = kommun vote.',
    },
    issueTags: ['money'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: true },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: false },
      { sv: 'Försäkringskassan', en: 'Försäkringskassan', isCorrect: false },
    ],
  },
  {
    id: 'c6',
    stage: 2,
    category: 'C',
    guessPrompt: {
      sv: 'Vem driver SFI (svenska för invandrare) och vuxenutbildning?',
      en: 'Who runs SFI (Swedish for immigrants) and adult education?',
    },
    realAnswer: {
      sv: 'Kommunen',
      en: 'The Kommun',
    },
    whoDecides: ['kommun'],
    onYourBallot: {
      sv: 'Att lära sig svenska & vidareutbilda sig = kommunrösten.',
      en: 'Learning Swedish & re-skilling = kommun vote.',
    },
    issueTags: ['school'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: true },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: false },
      { sv: 'Migrationsverket', en: 'Migrationsverket', isCorrect: false },
    ],
  },
  {
    id: 'c7',
    stage: 2,
    category: 'C',
    guessPrompt: {
      sv: 'Andel av Järvabor (25–65) med endast grundskola, mot Stockholm?',
      en: 'Järva 25–65-year-olds with only compulsory school, vs Stockholm?',
    },
    realAnswer: {
      sv: '17,4 % mot 6,7 %',
      en: '17.4% vs 6.7%',
    },
    whoDecides: ['kommun'],
    onYourBallot: {
      sv: 'Vuxenutbildning är ett kommunbeslut — och ett stort sådant här.',
      en: 'Adult education is a kommun choice — and a big one here.',
    },
    issueTags: ['school'],
    stockholmComparison: { järva: 17.4, stockholm: 6.7, unit: '%' },
  },
  {
    id: 'c8',
    stage: 3,
    category: 'C',
    guessPrompt: {
      sv: 'Vem sköter lokalt trygghetsarbete — fältassistenter, belysning, prevention?',
      en: 'Who does local safety work — fältassistenter, lighting, prevention?',
    },
    realAnswer: {
      sv: 'Kommunen (tillsammans med nationell polis)',
      en: 'The Kommun (alongside national police)',
    },
    whoDecides: ['kommun', 'riksdag'],
    onYourBallot: {
      sv: 'Lokal trygghet på din gata = kommunrösten.',
      en: 'Local safety on your street = kommun vote.',
    },
    issueTags: ['safety'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: true },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen ensamt', en: 'The Parliament alone', isCorrect: false },
      { sv: 'Privata vakter', en: 'Private security firms', isCorrect: false },
    ],
  },
  // D: The RIKSDAG vote
  {
    id: 'd1',
    stage: 2,
    category: 'D',
    guessPrompt: {
      sv: 'Vem beslutar om polisen och strafflagstiftningen?',
      en: 'Who decides about the police and criminal law?',
    },
    realAnswer: {
      sv: 'Riksdagen',
      en: 'The Riksdag',
    },
    whoDecides: ['riksdag'],
    onYourBallot: {
      sv: 'Polis och lagar = riksdagsrösten.',
      en: 'Police and laws = riksdag vote.',
    },
    issueTags: ['safety'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: false },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: true },
      { sv: 'Polisen själva', en: 'The police themselves', isCorrect: false },
    ],
  },
  {
    id: 'd2',
    stage: 3,
    category: 'D',
    guessPrompt: {
      sv: 'Vem beslutar om migrations- och medborgarskapsregler?',
      en: 'Who decides migration and citizenship rules?',
    },
    realAnswer: {
      sv: 'Riksdagen',
      en: 'The Riksdag',
    },
    whoDecides: ['riksdag'],
    onYourBallot: {
      sv: 'Migration = riksdagsrösten.',
      en: 'Migration = riksdag vote.',
    },
    issueTags: ['access'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: false },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: true },
      { sv: 'Migrationsverket ensamt', en: 'Migrationsverket alone', isCorrect: false },
    ],
  },
  {
    id: 'd3',
    stage: 2,
    category: 'D',
    guessPrompt: {
      sv: 'Vem driver CSN (studiebidrag / studielån)?',
      en: 'Who runs CSN (studiebidrag / student loans)?',
    },
    realAnswer: {
      sv: 'Riksdagen (nationellt)',
      en: 'The Riksdag (national)',
    },
    whoDecides: ['riksdag'],
    onYourBallot: {
      sv: 'Studiepengar = riksdagsrösten.',
      en: 'Student money = riksdag vote.',
    },
    issueTags: ['money'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: false },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: true },
      { sv: 'Universitetet', en: 'The university', isCorrect: false },
    ],
  },
  {
    id: 'd4',
    stage: 2,
    category: 'D',
    guessPrompt: {
      sv: 'Vem driver Försäkringskassan (sjuklön, bostadsbidrag, föräldrapenning)?',
      en: 'Who runs Försäkringskassan (sick pay, housing allowance, parental)?',
    },
    realAnswer: {
      sv: 'Riksdagen (nationellt)',
      en: 'The Riksdag (national)',
    },
    whoDecides: ['riksdag'],
    onYourBallot: {
      sv: 'Nationella bidrag = riksdagsrösten.',
      en: 'National benefits = riksdag vote.',
    },
    issueTags: ['money'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: false },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: true },
      { sv: 'Arbetsgivaren ensam', en: 'Your employer alone', isCorrect: false },
    ],
  },
  {
    id: 'd5',
    stage: 2,
    category: 'D',
    guessPrompt: {
      sv: 'Vem sätter arbetsmarknadspolitiken och Arbetsförmedlingens regler?',
      en: 'Who sets labour-market policy and Arbetsförmedlingen\'s rules?',
    },
    realAnswer: {
      sv: 'Riksdagen',
      en: 'The Riksdag',
    },
    whoDecides: ['riksdag'],
    onYourBallot: {
      sv: 'Jobbpolitik = riksdagsrösten.',
      en: 'Jobs policy = riksdag vote.',
    },
    issueTags: ['jobs'],
    stockholmComparison: null,
    choices: [
      { sv: 'Kommunen', en: 'The Municipality', isCorrect: false },
      { sv: 'Regionen', en: 'The Region', isCorrect: false },
      { sv: 'Riksdagen', en: 'The Parliament', isCorrect: true },
      { sv: 'Facket', en: 'Trade unions', isCorrect: false },
    ],
  },
  {
    id: 'd6',
    stage: 2,
    category: 'D',
    guessPrompt: {
      sv: 'Ungdomsarbetslöshet i Järva (20–24) mot Stockholm?',
      en: 'Järva youth unemployment (20–24) vs Stockholm?',
    },
    realAnswer: {
      sv: '4,6 % mot 3,0 %',
      en: '4.6% vs 3.0%',
    },
    whoDecides: ['riksdag', 'kommun'],
    onYourBallot: {
      sv: 'Jobben hänger på två röster: nationell politik och lokala sommarjobb.',
      en: 'Jobs sit across two votes: national policy and local sommarjobb.',
    },
    issueTags: ['jobs'],
    stockholmComparison: { järva: 4.6, stockholm: 3.0, unit: '%' },
  },
  // E: Can I vote? How do I vote? (access & process)
  {
    id: 'e1',
    stage: 3,
    category: 'E',
    guessPrompt: {
      sv: 'Hur gammal måste du vara för att rösta?',
      en: 'How old must you be to vote?',
    },
    realAnswer: {
      sv: '18 år på valdagen',
      en: '18 by election day',
    },
    whoDecides: ['access'],
    onYourBallot: {
      sv: 'Fyller du 18 senast 13 september 2026? Då är du med.',
      en: 'Turning 18 by 13 Sept 2026? You\'re in.',
    },
    issueTags: ['access'],
    stockholmComparison: null,
    choices: [
      { sv: '16', en: '16', isCorrect: false },
      { sv: '18', en: '18', isCorrect: true },
      { sv: '21', en: '21', isCorrect: false },
      { sv: '25', en: '25', isCorrect: false },
    ],
  },
  {
    id: 'e2',
    stage: 3,
    category: 'E',
    guessPrompt: {
      sv: 'Jag är inte svensk medborgare, så jag kan inte rösta. Sant eller falskt?',
      en: 'I\'m not a Swedish citizen, so I can\'t vote. True or false?',
    },
    realAnswer: {
      sv: 'Falskt (för kommun & region — om du varit folkbokförd i 3 år eller är EU-/nordisk medborgare)',
      en: 'False (for kommun & region — if 3 yrs registered or EU/Nordic citizen)',
    },
    whoDecides: ['kommun', 'region'],
    onYourBallot: {
      sv: 'De flesta i Järva har utländsk bakgrund — många som får rösta vet det inte. Kolla om det är du.',
      en: 'Most of Järva has a foreign background — many who can vote don\'t know it. Check if that\'s you.',
    },
    issueTags: ['access'],
    stockholmComparison: null,
    choices: [
      { sv: 'Sant — ingen utan medborgarskap får rösta', en: 'True — no one without citizenship can vote', isCorrect: false },
      { sv: 'Falskt — du kan rösta i kommun- & regionvalet', en: 'False — you can vote in kommun & region elections', isCorrect: true },
      { sv: 'Sant, men bara om jag är EU-medborgare', en: 'True, but only if I\'m an EU citizen', isCorrect: false },
      { sv: 'Falskt — alla får rösta i alla val', en: 'False — anyone can vote in any election', isCorrect: false },
    ],
  },
  {
    id: 'e3',
    stage: 3,
    category: 'E',
    guessPrompt: {
      sv: 'Behöver du ditt röstkort för att rösta?',
      en: 'Do you need your röstkort (voting card) to vote?',
    },
    realAnswer: {
      sv: 'Nej — giltig ID-handling räcker',
      en: 'No — a valid ID is enough',
    },
    whoDecides: ['access'],
    onYourBallot: {
      sv: 'Tappat kortet? Du kan ändå rösta.',
      en: 'Lost the card? You still vote.',
    },
    issueTags: ['access'],
    stockholmComparison: null,
    choices: [
      { sv: 'Ja, alltid', en: 'Yes, always', isCorrect: false },
      { sv: 'Nej, giltig ID räcker', en: 'No, valid ID is enough', isCorrect: true },
      { sv: 'Bara om man röstar i förtid', en: 'Only when voting early', isCorrect: false },
      { sv: 'Bara om man röstar utomlands', en: 'Only when voting abroad', isCorrect: false },
    ],
  },
  {
    id: 'e4',
    stage: 3,
    category: 'E',
    guessPrompt: {
      sv: 'När är nästa riksdagsval?',
      en: 'When is the next general election?',
    },
    realAnswer: {
      sv: 'Söndag 13 september 2026',
      en: 'Sunday 13 September 2026',
    },
    whoDecides: ['access'],
    onYourBallot: {
      sv: 'Markera datumet.',
      en: 'Mark the date.',
    },
    issueTags: ['access'],
    stockholmComparison: null,
    choices: [
      { sv: '14 juni 2026', en: '14 June 2026', isCorrect: false },
      { sv: '13 september 2026', en: '13 September 2026', isCorrect: true },
      { sv: '11 oktober 2026', en: '11 October 2026', isCorrect: false },
      { sv: '9 september 2025', en: '9 September 2025', isCorrect: false },
    ],
  },
  {
    id: 'e5',
    stage: 3,
    category: 'E',
    guessPrompt: {
      sv: 'Kan du rösta innan valdagen?',
      en: 'Can you vote before election day?',
    },
    realAnswer: {
      sv: 'Ja — förtidsröstning öppnar ~18 dagar innan, var som helst i Sverige',
      en: 'Yes — förtidsröstning opens ~18 days before, anywhere in Sweden',
    },
    whoDecides: ['access'],
    onYourBallot: {
      sv: 'Upptagen den 13:e? Rösta i förtid, var som helst i landet.',
      en: 'Busy on the 13th? Vote early, anywhere in the country.',
    },
    issueTags: ['access'],
    stockholmComparison: null,
    choices: [
      { sv: 'Ja, ca 18 dagar i förväg', en: 'Yes, about 18 days early', isCorrect: true },
      { sv: 'Nej, bara på valdagen', en: 'No, only on election day', isCorrect: false },
      { sv: 'Bara med läkarintyg', en: 'Only with a doctor\'s note', isCorrect: false },
      { sv: 'Bara om du är utomlands', en: 'Only if you\'re abroad', isCorrect: false },
    ],
  },
  {
    id: 'e6',
    stage: 3,
    category: 'E',
    guessPrompt: {
      sv: 'Kan man rösta online i Sverige?',
      en: 'Can you vote online in Sweden?',
    },
    realAnswer: {
      sv: 'Nej — röstningen sker bara på plats, på papper',
      en: 'No — voting is in person, on paper, only',
    },
    whoDecides: ['access'],
    onYourBallot: {
      sv: 'Den som säger åt dig att "rösta online" lurar dig.',
      en: 'Anyone telling you to "vote online" is scamming you.',
    },
    issueTags: ['access'],
    stockholmComparison: null,
    choices: [
      { sv: 'Ja, via BankID', en: 'Yes, via BankID', isCorrect: false },
      { sv: 'Ja, via en app', en: 'Yes, through an app', isCorrect: false },
      { sv: 'Nej — bara på plats, på papper', en: 'No — only in person, on paper', isCorrect: true },
      { sv: 'Bara om du är registrerad utomlands', en: 'Only if registered abroad', isCorrect: false },
    ],
  },
  {
    id: 'e7',
    stage: 3,
    category: 'E',
    guessPrompt: {
      sv: 'Kan någon ta reda på hur du röstat?',
      en: 'Can anyone find out how you voted?',
    },
    realAnswer: {
      sv: 'Nej — din röst är hemlig',
      en: 'No — your vote is secret',
    },
    whoDecides: ['access'],
    onYourBallot: {
      sv: 'Inte din familj, inte din chef. Ingen.',
      en: 'Not your family, not your boss. Nobody.',
    },
    issueTags: ['access'],
    stockholmComparison: null,
    choices: [
      { sv: 'Ja, om de frågar Valmyndigheten', en: 'Yes, if they ask the election authority', isCorrect: false },
      { sv: 'Ja, men bara polisen', en: 'Yes, but only the police', isCorrect: false },
      { sv: 'Nej — din röst är hemlig', en: 'No — your vote is secret', isCorrect: true },
      { sv: 'Bara om du berättar själv', en: 'Only if you tell someone yourself', isCorrect: false },
    ],
  },
  // F: Power, not pity (agency questions)
  {
    id: 'f1',
    stage: 3,
    category: 'F',
    guessPrompt: {
      sv: 'Järva innefattar Kista — vad är Kista känt som?',
      en: 'Järva contains Kista — what is Kista known as?',
    },
    realAnswer: {
      sv: 'Sveriges största tech-/IT-kluster (info & kom ~30 % av jobben)',
      en: 'Sweden\'s biggest tech/ICT hub (info & comms ~30% of jobs)',
    },
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: {
      sv: 'Du bor granne med en av Sveriges största jobbmotorer — dina röster avgör vem som investerar i den.',
      en: 'You live next to one of Sweden\'s biggest job engines — your votes shape who invests in it.',
    },
    issueTags: ['jobs'],
    stockholmComparison: null,
    choices: [
      { sv: 'Sveriges största tech-/IT-kluster', en: 'Sweden\'s biggest tech/ICT hub', isCorrect: true },
      { sv: 'Sveriges största jordbruksområde', en: 'Sweden\'s biggest farming area', isCorrect: false },
      { sv: 'Mest känt som turistmål', en: 'Mostly a tourist destination', isCorrect: false },
      { sv: 'Mest känt för bilfabriker', en: 'Mostly car factories', isCorrect: false },
    ],
  },
  {
    id: 'f2',
    stage: 3,
    category: 'F',
    guessPrompt: {
      sv: 'I vilket skolämne presterar Järvas niondeklassare särskilt högt?',
      en: 'In which school subject do Järva\'s 9th-graders score especially high?',
    },
    realAnswer: {
      sv: 'Engelska (23 % högsta betyg, mot 6 % i svenska)',
      en: 'English (23% top grades vs 6% in Swedish)',
    },
    whoDecides: ['kommun'],
    onYourBallot: {
      sv: 'Järvas flerspråkighet är en styrka, inte en brist.',
      en: 'Järva\'s multilingualism is a strength, not a deficit.',
    },
    issueTags: ['school'],
    stockholmComparison: null,
    choices: [
      { sv: 'Matematik', en: 'Math', isCorrect: false },
      { sv: 'Svenska', en: 'Swedish', isCorrect: false },
      { sv: 'Engelska', en: 'English', isCorrect: true },
      { sv: 'Idrott', en: 'Physical education', isCorrect: false },
    ],
  },
  {
    id: 'f3',
    stage: 3,
    category: 'F',
    guessPrompt: {
      sv: 'Andel Järvaelever som når högre utbildning inom 3 år, mot Stockholm?',
      en: 'Share of Järva students reaching higher education within 3 years, vs Stockholm?',
    },
    realAnswer: {
      sv: '65,7 % mot 64,4 % — Järva är högre',
      en: '65.7% vs 64.4% — Järva is higher',
    },
    whoDecides: ['kommun', 'riksdag'],
    onYourBallot: {
      sv: 'Berättelsen om "förorten utan ambitioner" är en myt. Datan säger emot.',
      en: 'The "low-ambition suburb" story is a myth. The data disagrees.',
    },
    issueTags: ['school'],
    stockholmComparison: { järva: 65.7, stockholm: 64.4, unit: '%' },
  },
  {
    id: 'f4',
    stage: 3,
    category: 'F',
    guessPrompt: {
      sv: 'Andel Järvabor (16–65) med utländsk bakgrund, mot Stockholm?',
      en: 'Share of Järva residents (16–65) with a foreign background, vs Stockholm?',
    },
    realAnswer: {
      sv: '81,4 % mot 39,6 %',
      en: '81.4% vs 39.6%',
    },
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: {
      sv: 'En av Sveriges mest internationella platser — och den mest underrepresenterade i valurnan. Det är gapet vi sluter.',
      en: 'One of the most international places in Sweden — and the most under-represented at the ballot box. That\'s the gap we close.',
    },
    issueTags: ['access'],
    stockholmComparison: { järva: 81.4, stockholm: 39.6, unit: '%' },
  },
  // G: Protect your vote (security)
  {
    id: 'g1',
    stage: 3,
    category: 'G',
    guessPrompt: {
      sv: 'Om någon erbjuder sig att "hämta" eller lägga din röst åt dig, är det OK?',
      en: 'If someone offers to "collect" or cast your vote for you, is that OK?',
    },
    realAnswer: {
      sv: 'Nej — du lägger din egen röst på plats; var försiktig med någon som pressar dig',
      en: 'No — you cast your own vote in person; be wary of anyone pressuring you',
    },
    whoDecides: ['access'],
    onYourBallot: {
      sv: 'Din röst är din. Ge den inte till någon.',
      en: 'Your vote is yours. Don\'t hand it to anyone.',
    },
    issueTags: ['safety'],
    stockholmComparison: null,
    choices: [
      { sv: 'Ja, om det är en familjemedlem', en: 'Yes, if it\'s a family member', isCorrect: false },
      { sv: 'Ja, om de visar legitimation', en: 'Yes, if they show ID', isCorrect: false },
      { sv: 'Nej — du lägger din egen röst', en: 'No — you cast your own vote', isCorrect: true },
      { sv: 'Bara om de jobbar för ett parti', en: 'Only if they work for a party', isCorrect: false },
    ],
  },
  {
    id: 'g2',
    stage: 3,
    category: 'G',
    guessPrompt: {
      sv: 'Kommer en riktig myndighet någonsin skicka dig en länk för att "registrera din röst"?',
      en: 'Will a real authority ever DM you a link to "register your vote"?',
    },
    realAnswer: {
      sv: 'Nej — det finns ingen online-registrering eller -röstning; ignorera sådana meddelanden',
      en: 'No — there\'s no online registration or voting; ignore those messages',
    },
    whoDecides: ['access'],
    onYourBallot: {
      sv: 'Riktig röstning sker aldrig via länk eller app. Känn igen bluffen.',
      en: 'Real voting never happens by link or app. Spot the scam.',
    },
    issueTags: ['safety'],
    stockholmComparison: null,
    choices: [
      { sv: 'Ja, via SMS', en: 'Yes, by SMS', isCorrect: false },
      { sv: 'Ja, via mejl', en: 'Yes, by email', isCorrect: false },
      { sv: 'Nej — riktig röstning sker aldrig så', en: 'No — real voting never happens that way', isCorrect: true },
      { sv: 'Bara på Valmyndighetens app', en: 'Only via the election authority\'s app', isCorrect: false },
    ],
  },
]

export const ISSUE_TAGS = ['transport', 'school', 'jobs', 'housing', 'safety', 'healthcare', 'money', 'access']

export const STAGES = [1, 2, 3]

// Resolve a translated field on a question. Falls back: requested lang -> sv -> en -> ''.
export function qt(field, language = 'sv') {
  if (!field) return ''
  if (typeof field === 'string') return field
  return field[language] ?? field.sv ?? field.en ?? ''
}

// Helper to get questions for a stage
export function getQuestionsForStage(stage) {
  return QUESTIONS.filter(q => q.stage === stage)
}

// Helper to sample questions (randomized but with strategy: always include region, access, power-not-pity)
export function sampleQuestionsForRound(stage, count = 6) {
  const stageQs = getQuestionsForStage(stage)

  const regionQs = stageQs.filter(q => q.category === 'B')
  const accessQs = stageQs.filter(q => q.category === 'E')
  const powerQs = stageQs.filter(q => q.category === 'F')
  const otherQs = stageQs.filter(q => !['B', 'E', 'F'].includes(q.category))

  const sampled = []

  if (regionQs.length > 0) sampled.push(regionQs[Math.floor(Math.random() * regionQs.length)])
  if (accessQs.length > 0) sampled.push(accessQs[Math.floor(Math.random() * accessQs.length)])
  if (powerQs.length > 0) sampled.push(powerQs[Math.floor(Math.random() * powerQs.length)])

  while (sampled.length < count && otherQs.length > 0) {
    const idx = Math.floor(Math.random() * otherQs.length)
    sampled.push(otherQs[idx])
    otherQs.splice(idx, 1)
  }

  return sampled
}
