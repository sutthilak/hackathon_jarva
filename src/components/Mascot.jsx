import { useState, useEffect } from 'react'

export default function Mascot({ reaction = 'neutral' }) {
  const [emoji, setEmoji] = useState('🗳️')

  useEffect(() => {
    const reactions = {
      neutral: '🗳️',
      happy: '😊',
      celebrate: '🎉',
      thinking: '🤔',
      confused: '😕'
    }
    setEmoji(reactions[reaction] || '🗳️')
  }, [reaction])

  return (
    <div className="mascot">
      <div className="mascot-emoji" style={{ fontSize: '4rem' }}>
        {emoji}
      </div>
      <p className="mascot-text">Rösti</p>
    </div>
  )
}
