// Demo-specific helpers for offline/failure scenarios

export const DEMO_QUESTIONS = [
  {
    id: 'demo1',
    guessPrompt: 'Vad är Järva känt för?',
    realAnswer: 'Teknologi och innovation',
    whoDecides: ['kommun'],
    onYourBallot: 'Din lokalröst formar hur investeringar görs.'
  },
  {
    id: 'demo2',
    guessPrompt: 'Hur många röster har du?',
    realAnswer: 'Tre: kommun, region, riksdag',
    whoDecides: ['kommun', 'region', 'riksdag'],
    onYourBallot: 'Alla tre röster är lika viktiga.'
  }
]

export const getDemoQuestion = () => {
  return DEMO_QUESTIONS[Math.floor(Math.random() * DEMO_QUESTIONS.length)]
}
