const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || window.webkitAudioContext)() : null
let isMuted = localStorage.getItem('jarva_sound_muted') === 'true'

export function toggleSound() {
  isMuted = !isMuted
  localStorage.setItem('jarva_sound_muted', isMuted)
  return !isMuted
}

export function isSoundEnabled() {
  return !isMuted && audioContext
}

// Sine wave beep
function playBeep(frequency, duration, volume = 0.3) {
  if (isMuted || !audioContext) return

  const osc = audioContext.createOscillator()
  const gain = audioContext.createGain()
  osc.connect(gain)
  gain.connect(audioContext.destination)

  osc.frequency.value = frequency
  gain.gain.setValueAtTime(volume, audioContext.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)

  osc.start(audioContext.currentTime)
  osc.stop(audioContext.currentTime + duration)
}

export function playCorrectSound() {
  if (isMuted || !audioContext) return
  playBeep(800, 0.15, 0.3)
  setTimeout(() => playBeep(1000, 0.15, 0.3), 100)
}

export function playWrongSound() {
  if (isMuted || !audioContext) return
  playBeep(300, 0.2, 0.2)
}

export function playLevelUpSound() {
  if (isMuted || !audioContext) return
  playBeep(523, 0.1, 0.3)
  setTimeout(() => playBeep(659, 0.1, 0.3), 100)
  setTimeout(() => playBeep(784, 0.2, 0.3), 200)
}

export function playCelebrationSound() {
  if (isMuted || !audioContext) return
  playBeep(523, 0.1, 0.3)
  setTimeout(() => playBeep(659, 0.1, 0.3), 100)
  setTimeout(() => playBeep(784, 0.1, 0.3), 200)
  setTimeout(() => playBeep(1047, 0.3, 0.3), 300)
}
