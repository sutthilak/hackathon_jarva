import { useRef, useState } from 'react'

export default function ShareCard({ nickname, score, hook, votingDate = null }) {
  const canvasRef = useRef(null)
  const [imageUrl, setImageUrl] = useState(null)

  const generateImage = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = 1080
    const height = 1920

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height)
    gradient.addColorStop(0, '#f0f9f9')
    gradient.addColorStop(1, '#fef3f2')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)

    // Title
    ctx.fillStyle = '#333'
    ctx.font = 'bold 72px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('Järva Röst', width / 2, 200)

    // Score
    ctx.font = 'bold 96px Arial'
    ctx.fillStyle = '#0ea5a5'
    ctx.fillText(score.toString(), width / 2, 400)

    // Nickname
    ctx.font = '48px Arial'
    ctx.fillStyle = '#666'
    ctx.fillText(`@${nickname}`, width / 2, 550)

    // Hook
    ctx.font = '40px Arial'
    ctx.fillStyle = '#333'
    ctx.textAlign = 'center'
    const lines = hook?.split('\n') || []
    let y = 750
    lines.forEach(line => {
      ctx.fillText(line, width / 2, y)
      y += 80
    })

    // Voting plan
    if (votingDate) {
      ctx.font = 'bold 40px Arial'
      ctx.fillStyle = '#0ea5a5'
      ctx.fillText('Jag röstar:', width / 2, 1400)
      ctx.font = '48px Arial'
      ctx.fillText(votingDate, width / 2, 1500)
    }

    // CTA
    ctx.font = 'bold 40px Arial'
    ctx.fillStyle = '#f97316'
    ctx.fillText('Beat my score 🗳️', width / 2, 1750)

    canvas.toBlob(blob => {
      const url = URL.createObjectURL(blob)
      setImageUrl(url)
    })
  }

  const handleShare = async () => {
    if (!imageUrl) {
      generateImage()
      return
    }

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Järva Röst',
          text: `Beat my score: ${score}!`,
          url: window.location.href
        })
      } catch (e) {
        console.log('Share cancelled:', e)
      }
    }
  }

  return (
    <div className="share-card">
      <div className="share-controls">
        <button onClick={generateImage}>📸 Generate card</button>
        {imageUrl && <button onClick={handleShare}>Share</button>}
      </div>
      {imageUrl && <img src={imageUrl} alt="Share card" className="share-image" />}
      <canvas ref={canvasRef} width="1080" height="1920" style={{ display: 'none' }} />
    </div>
  )
}
