import { describe, it, expect, beforeEach } from 'vitest'
import { storageService } from '../../src/services/storageService'

describe('storageService', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('should add and retrieve scores', () => {
    storageService.addScore('Alice', 100)
    const board = storageService.getLeaderboard()
    expect(board.length).toBe(1)
    expect(board[0].nickname).toBe('Alice')
  })

  it('should sort scores descending', () => {
    storageService.addScore('Alice', 50)
    storageService.addScore('Bob', 100)
    const board = storageService.getLeaderboard()
    expect(board[0].score).toBe(100)
  })

  it('should get user rank', () => {
    storageService.addScore('Alice', 100)
    storageService.addScore('Bob', 50)
    expect(storageService.getUserRank('Alice')).toBe(1)
    expect(storageService.getUserRank('Bob')).toBe(2)
  })
})
