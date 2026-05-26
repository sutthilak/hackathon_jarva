const LEADERBOARD_KEY = 'jarva_leaderboard'

export const storageService = {
  addScore: (nickname, score, mode = 'learn') => {
    try {
      const board = JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || '[]')
      board.push({ nickname, score, mode, date: new Date().toISOString() })
      board.sort((a, b) => b.score - a.score)
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(board.slice(0, 100))) // Keep top 100
    } catch (e) {
      console.error('Storage error:', e)
    }
  },

  getLeaderboard: (mode = 'learn') => {
    try {
      const board = JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || '[]')
      return board.filter(e => e.mode === mode).slice(0, 20)
    } catch (e) {
      return []
    }
  },

  getUserRank: (nickname, mode = 'learn') => {
    try {
      const board = storageService.getLeaderboard(mode)
      return board.findIndex(e => e.nickname === nickname) + 1 || null
    } catch (e) {
      return null
    }
  }
}
