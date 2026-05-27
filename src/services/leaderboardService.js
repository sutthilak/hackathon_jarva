const LEADERBOARD_KEY = 'jarva_leaderboard'
const ROOMS_KEY = 'jarva_rooms'

export function getLeaderboard(roomId = 'public') {
  try {
    const data = localStorage.getItem(LEADERBOARD_KEY)
    const leaderboard = data ? JSON.parse(data) : {}
    return (leaderboard[roomId] || []).sort((a, b) => b.score - a.score).slice(0, 10)
  } catch {
    return []
  }
}

export function addScore(username, score, stage, roomId = 'public') {
  if (!username || !username.trim()) return false

  try {
    const data = localStorage.getItem(LEADERBOARD_KEY)
    const leaderboard = data ? JSON.parse(data) : {}
    if (!leaderboard[roomId]) leaderboard[roomId] = []

    leaderboard[roomId].push({
      username: username.trim(),
      score,
      stage,
      date: new Date().toISOString(),
      id: Date.now(),
    })

    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard))
    return true
  } catch {
    return false
  }
}

export function createRoom(roomName, isPrivate = true) {
  try {
    const rooms = getRooms()
    const roomId = `room_${Date.now()}`
    rooms.push({
      id: roomId,
      name: roomName,
      isPrivate,
      createdAt: new Date().toISOString(),
      memberCount: 1,
    })
    localStorage.setItem(ROOMS_KEY, JSON.stringify(rooms))
    return roomId
  } catch {
    return null
  }
}

export function getRooms() {
  try {
    const data = localStorage.getItem(ROOMS_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function getRoom(roomId) {
  const rooms = getRooms()
  return rooms.find(r => r.id === roomId) || null
}

export function getRoomLink(roomId) {
  const baseUrl = window.location.origin + window.location.pathname
  return `${baseUrl}?room=${roomId}`
}

export function clearLeaderboard() {
  try {
    localStorage.removeItem(LEADERBOARD_KEY)
    return true
  } catch {
    return false
  }
}
