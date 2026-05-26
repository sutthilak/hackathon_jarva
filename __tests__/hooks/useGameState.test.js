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
