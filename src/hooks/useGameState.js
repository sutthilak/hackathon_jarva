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

  // Jump to a specific round index (with bounds clamp).
  const setRoundIndex = useCallback((idx) => {
    setCurrentRoundIndex(Math.max(0, idx))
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
    setRoundIndex,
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
