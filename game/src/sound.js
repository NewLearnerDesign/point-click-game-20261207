// sound.js — the game's small sounds, synthesised in the browser with the
// Web Audio API: no sound files, no network. A click, a chime for picking
// something up, and a little arpeggio when the lamp lights.

let audioCtx = null;

export function ensureAudio() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') void audioCtx.resume();
  } catch (e) {
    audioCtx = null;
  }
}

function tone(freq, startAt, duration, gainValue) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, audioCtx.currentTime + startAt);
  gain.gain.linearRampToValueAtTime(gainValue, audioCtx.currentTime + startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + startAt + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(audioCtx.currentTime + startAt);
  osc.stop(audioCtx.currentTime + startAt + duration + 0.05);
}

export function clickSound() {
  tone(620, 0, 0.08, 0.12);
}

export function pickupSound() {
  tone(520, 0, 0.12, 0.14);
  tone(780, 0.08, 0.14, 0.14);
}

export function successSound() {
  tone(523, 0, 0.18, 0.16);
  tone(659, 0.12, 0.18, 0.16);
  tone(784, 0.24, 0.3, 0.16);
}
