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
