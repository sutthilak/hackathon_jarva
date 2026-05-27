import React, { useState, useEffect } from 'react'
import { getLeaderboard, createRoom, getRoomLink, getRooms } from '../services/leaderboardService'
import '../styles/Leaderboard.css'

export default function Leaderboard({ language = 'sv' }) {
  const [roomId, setRoomId] = useState('public')
  const [showRoomModal, setShowRoomModal] = useState(false)
  const [newRoomName, setNewRoomName] = useState('')
  const [isPrivate, setIsPrivate] = useState(true)
  const [leaderboard, setLeaderboard] = useState([])
  const [rooms, setRooms] = useState([])
  const [copiedLink, setCopiedLink] = useState(false)

  const getTranslation = (key) => {
    const translations = {
      sv: {
        leaderboard: 'Topplista',
        rank: 'Plats',
        username: 'Namn',
        score: 'Poäng',
        date: 'Datum',
        selectRoom: 'Välj rum',
        publicLeaderboard: 'Öppen topplista',
        createRoom: 'Skapa privat rum',
        roomName: 'Rumets namn',
        create: 'Skapa',
        cancel: 'Avbryt',
        private: 'Privat',
        public: 'Öppen',
        shareLink: 'Dela länk',
        copyLink: 'Kopiera länk',
        linkCopied: 'Länk kopierad!',
      },
      en: {
        leaderboard: 'Leaderboard',
        rank: 'Rank',
        username: 'Name',
        score: 'Score',
        date: 'Date',
        selectRoom: 'Select room',
        publicLeaderboard: 'Public leaderboard',
        createRoom: 'Create private room',
        roomName: 'Room name',
        create: 'Create',
        cancel: 'Cancel',
        private: 'Private',
        public: 'Public',
        shareLink: 'Share link',
        copyLink: 'Copy link',
        linkCopied: 'Link copied!',
      },
    }
    return translations[language]?.[key] || translations['en'][key]
  }

  useEffect(() => {
    setLeaderboard(getLeaderboard(roomId))
    setRooms(getRooms())
  }, [roomId])

  const handleCreateRoom = () => {
    if (!newRoomName.trim()) return
    const newRoomId = createRoom(newRoomName, isPrivate)
    if (newRoomId) {
      setRoomId(newRoomId)
      setNewRoomName('')
      setShowRoomModal(false)
      setRooms(getRooms())
    }
  }

  const handleCopyLink = () => {
    const link = getRoomLink(roomId)
    navigator.clipboard.writeText(link).then(() => {
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2000)
    })
  }

  return (
    <div className="leaderboard">
      <h1>{getTranslation('leaderboard')}</h1>

      <div className="room-controls">
        <div className="room-selector">
          <label>{getTranslation('selectRoom')}</label>
          <select value={roomId} onChange={(e) => setRoomId(e.target.value)}>
            <option value="public">{getTranslation('publicLeaderboard')}</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.isPrivate ? '🔒' : '🔓'} {room.name}
              </option>
            ))}
          </select>
        </div>
        <button className="create-room-btn" onClick={() => setShowRoomModal(true)}>
          {getTranslation('createRoom')}
        </button>
        {roomId !== 'public' && (
          <button className={`share-btn ${copiedLink ? 'copied' : ''}`} onClick={handleCopyLink}>
            {copiedLink ? '✓' : '🔗'} {getTranslation(copiedLink ? 'linkCopied' : 'copyLink')}
          </button>
        )}
      </div>

      <div className="leaderboard-table">
        <div className="table-header">
          <div className="col rank">#</div>
          <div className="col username">{getTranslation('username')}</div>
          <div className="col score">{getTranslation('score')}</div>
          <div className="col date">{getTranslation('date')}</div>
        </div>
        {leaderboard.length > 0 ? (
          leaderboard.map((entry, idx) => (
            <div key={entry.id} className={`table-row rank-${Math.min(idx, 2)}`}>
              <div className="col rank">{idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}</div>
              <div className="col username">{entry.username}</div>
              <div className="col score">{entry.score}</div>
              <div className="col date">{new Date(entry.date).toLocaleDateString()}</div>
            </div>
          ))
        ) : (
          <div className="empty-state">{language === 'sv' ? 'Ingen på topplistan ännu' : 'No scores yet'}</div>
        )}
      </div>

      {showRoomModal && (
        <div className="modal-overlay" onClick={() => setShowRoomModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{getTranslation('createRoom')}</h2>
            <input
              type="text"
              placeholder={getTranslation('roomName')}
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleCreateRoom()}
            />
            <div className="privacy-toggle">
              <label>
                <input
                  type="checkbox"
                  checked={isPrivate}
                  onChange={(e) => setIsPrivate(e.target.checked)}
                />
                {getTranslation('private')}
              </label>
            </div>
            <div className="modal-buttons">
              <button className="btn-primary" onClick={handleCreateRoom}>
                {getTranslation('create')}
              </button>
              <button className="btn-secondary" onClick={() => setShowRoomModal(false)}>
                {getTranslation('cancel')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
