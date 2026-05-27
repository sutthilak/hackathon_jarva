export function isHapticsSupported() {
  return navigator.vibrate || navigator.webkitVibrate || navigator.mozVibrate || navigator.msVibrate
}

function vibrate(pattern) {
  const vibe = navigator.vibrate || navigator.webkitVibrate || navigator.mozVibrate || navigator.msVibrate
  if (vibe) {
    vibe.call(navigator, pattern)
  }
}

export function hapticSuccess() {
  vibrate([50, 30, 50])
}

export function hapticError() {
  vibrate([100, 50, 100])
}

export function hapticLevelUp() {
  vibrate([30, 20, 30, 20, 30, 50])
}

export function hapticTap() {
  vibrate(10)
}
