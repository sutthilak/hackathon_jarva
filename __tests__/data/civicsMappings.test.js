import { describe, it, expect } from 'vitest'
import { CIVICS_LEVELS, ISSUE_TO_LEVELS } from '../../src/data/civicsMappings'

describe('Civics mappings', () => {
  it('should have entries for all voting levels', () => {
    expect(CIVICS_LEVELS).toHaveProperty('kommun')
    expect(CIVICS_LEVELS).toHaveProperty('region')
    expect(CIVICS_LEVELS).toHaveProperty('riksdag')
    expect(CIVICS_LEVELS).toHaveProperty('access')
  })

  it('each level should have required properties', () => {
    Object.values(CIVICS_LEVELS).forEach(level => {
      expect(level).toHaveProperty('name')
      expect(level).toHaveProperty('color')
      expect(level).toHaveProperty('shortLabel')
    })
  })

  it('each color should be a valid hex or css color', () => {
    Object.values(CIVICS_LEVELS).forEach(level => {
      expect(level.color).toMatch(/^#[0-9a-f]{6}$/i)
    })
  })

  it('should have issue-to-levels mappings', () => {
    expect(ISSUE_TO_LEVELS).toHaveProperty('transport')
    expect(ISSUE_TO_LEVELS).toHaveProperty('school')
    expect(ISSUE_TO_LEVELS).toHaveProperty('jobs')
    expect(ISSUE_TO_LEVELS).toHaveProperty('housing')
    expect(ISSUE_TO_LEVELS).toHaveProperty('safety')
    expect(ISSUE_TO_LEVELS).toHaveProperty('healthcare')
    expect(ISSUE_TO_LEVELS).toHaveProperty('money')
    expect(ISSUE_TO_LEVELS).toHaveProperty('access')
  })

  it('each issue should map to valid voting levels', () => {
    const validLevels = ['kommun', 'region', 'riksdag', 'access']
    Object.values(ISSUE_TO_LEVELS).forEach(levels => {
      expect(Array.isArray(levels)).toBe(true)
      levels.forEach(level => {
        expect(validLevels).toContain(level)
      })
    })
  })
})
