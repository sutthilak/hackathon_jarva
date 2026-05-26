import { useState, useEffect } from 'react'

export default function ElectionCountdown() {
  const [daysLeft, setDaysLeft] = useState(0)

  useEffect(() => {
    const election = new Date('2026-09-13T00:00:00').getTime()
    const interval = setInterval(() => {
      const now = new Date().getTime()
      const days = Math.ceil((election - now) / (1000 * 60 * 60 * 24))
      setDaysLeft(Math.max(0, days))
    }, 3600000) // Update hourly

    // Calculate initial
    const now = new Date().getTime()
    const days = Math.ceil((election - now) / (1000 * 60 * 60 * 24))
    setDaysLeft(Math.max(0, days))

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="countdown">
      <span className="countdown-label">Days until voting:</span>
      <span className="countdown-number">{daysLeft}</span>
    </div>
  )
}
