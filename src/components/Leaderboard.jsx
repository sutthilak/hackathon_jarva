import { useState, useEffect } from 'react'
import { storageService } from '../services/storageService'

export default function Leaderboard({ mode = 'learn' }) {
  const [board, setBoard] = useState([])

  useEffect(() => {
    setBoard(storageService.getLeaderboard(mode))
  }, [mode])

  return (
    <div className="leaderboard">
      <h2>🏆 Top scores</h2>
      {board.length === 0 ? (
        <p>No scores yet. Be the first!</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Nickname</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {board.map((entry, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{entry.nickname}</td>
                <td>{entry.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
