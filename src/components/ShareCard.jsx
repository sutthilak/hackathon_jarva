import React, { useRef, useState } from 'react'
import '../styles/ShareCard.css'

export default function ShareCard({ username, score, stage, language = 'sv' }) {
  const canvasRef = useRef(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const getTranslation = (key) => {
    const translations = {
      sv: {
        myScore: 'Min röstpoäng',
        stages: ['🥚 Nybörjare', '🌟 Mellanspelare', '🏆 Mäster'],
        shareText: 'Jag lärde mig om svenska val på Järva Röst!',
        download: 'Ladda ner bild',
        copy: 'Kopiera till urklipp',
      },
      en: {
        myScore: 'My voting score',
        stages: ['🥚 Beginner', '🌟 Intermediate', '🏆 Master'],
        shareText: 'I learned about Swedish elections on Järva Röst!',
        download: 'Download image',
        copy: 'Copy to clipboard',
      },
    }
    return translations[language]
  }

  const t = getTranslation(key) => getTranslation(key)[key] || key

  const generateCard = async () => {
    setIsGenerating(true)
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = 720
    const height = 1280

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, height)
    gradient.addColorStop(0, '#667eea')
    gradient.addColorStop(1, '#764ba2')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)

    // White content area
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 200, width, 880)

    // Logo
    ctx.font = 'bold 48px sans-serif'
    ctx.fillStyle = 'white'
    ctx.textAlign = 'center'
    ctx.fillText('🗳️', width / 2, 100)

    // Title
    ctx.font = 'bold 36px sans-serif'
    ctx.fillStyle = 'white'
    ctx.fillText('Järva Röst', width / 2, 160)

    // Score section
    ctx.fillStyle = '#1a202c'
    ctx.font = 'bold 32px sans-serif'
    ctx.fillText(getTranslation('myScore'), width / 2, 320)

    ctx.font = 'bold 72px sans-serif'
    ctx.fillStyle = '#667eea'
    ctx.fillText(score.toString(), width / 2, 420)

    // Stage
    ctx.font = '24px sans-serif'
    ctx.fillStyle = '#666'
    ctx.fillText(getTranslation('stages')[stage - 1] || 'Level ' + stage, width / 2, 480)

    // Username
    ctx.font = 'bold 28px sans-serif'
    ctx.fillStyle = '#1a202c'
    ctx.textAlign = 'center'
    ctx.fillText(username, width / 2, 600)

    // Share text
    ctx.font = '20px sans-serif'
    ctx.fillStyle = '#666'
    ctx.textAlign = 'center'
    const shareText = getTranslation('shareText')
    const words = shareText.split(' ')
    let line = ''
    let y = 700
    words.forEach((word) => {
      const testLine = line + word + ' '
      const metrics = ctx.measureText(testLine)
      if (metrics.width > width - 60) {
        ctx.fillText(line, width / 2, y)
        line = word + ' '
        y += 30
      } else {
        line = testLine
      }
    })
    ctx.fillText(line, width / 2, y)

    // Watermark
    ctx.font = '16px sans-serif'
    ctx.fillStyle = '#999'
    ctx.textAlign = 'center'
    ctx.fillText('jarva-rost.se • ' + new Date().toLocaleDateString(), width / 2, height - 40)

    setIsGenerating(false)
  }

  const handleDownload = async () => {
    await generateCard()
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    link.href = canvas.toDataURL('image/png')
    link.download = `jarva-rost-${username}-${Date.now()}.png`
    link.click()
  }

  const handleCopy = async () => {
    await generateCard()
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.toBlob((blob) => {
      navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
    })
  }

  return (
    <div className="share-card">
      <canvas ref={canvasRef} width={720} height={1280} style={{ display: 'none' }} />
      <div className="card-preview">
        <div className="preview-content">
          <div className="preview-logo">🗳️</div>
          <h2>Järva Röst</h2>
          <p className="preview-title">{getTranslation('myScore')}</p>
          <div className="preview-score">{score}</div>
          <p className="preview-stage">{getTranslation('stages')[stage - 1]}</p>
          <p className="preview-username">@{username}</p>
        </div>
      </div>
      <div className="card-actions">
        <button className="btn-download" onClick={handleDownload} disabled={isGenerating}>
          {isGenerating ? '⏳' : '⬇️'} {getTranslation('download')}
        </button>
        <button className="btn-copy" onClick={handleCopy} disabled={isGenerating}>
          {isGenerating ? '⏳' : '📋'} {getTranslation('copy')}
        </button>
      </div>
    </div>
  )
}
