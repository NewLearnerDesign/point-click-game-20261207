// state.js — the game's single source of truth: where Mira is, what she
// carries, what she has done, and how late it is. Every other module reads
// this state and never keeps its own copy of it.

export const CLOCK_START_MIN = 22 * 60 + 40; // 22:40 — the night begins
export const FERRY_MIN = 24 * 60; // midnight — the last ferry arrives
export const CLOCK_CAP_MIN = 23 * 60 + 55; // the clock stops just before midnight

export const OBJECTIVES = [
  { id: 'can', label: 'Take the oil can from the bench' },
  { id: 'key', label: 'Find the brass key in the drawer' },
  { id: 'oil', label: 'Fill the can at the oil drum' },
  { id: 'flint', label: 'Borrow the flint striker from Bram' },
  { id: 'lamp', label: 'Light the lamp' },
  { id: 'ferry', label: 'Signal the last ferry' },
];

export function createState() {
  return {
    room: 'porch',
    mira: { x: 780, y: 470, targetX: 780, walking: false, face: 1, step: 0 },
    pendingAction: null, // { hotspotId, itemId } — runs when Mira arrives
    inventory: [
      { id: 'watch', name: 'Pocket watch', desc: 'It ticks towards midnight.' },
      { id: 'lantern', name: 'Hand lantern', desc: 'A small warm light for dark stairs.' },
    ],
    selectedItem: null,
    flags: {
      canTaken: false,
      keyFound: false,
      doorUnlocked: false,
      canFilled: false,
      flintGiven: false,
      lampOiled: false,
      lampLit: false,
      ferrySignalled: false,
      bramMet: false,
      bramAskedFlint: false,
    },
    clockMin: CLOCK_START_MIN,
    dialogue: null, // { speaker, text, choices: [{label, run}] | null }
    toast: '',
    toastUntil: 0,
    won: false,
    hoverHotspot: null,
    lampGlow: 0, // 0..1, animated when the lamp is lit
  };
}

export function hasItem(state, itemId) {
  return state.inventory.some((item) => item.id === itemId);
}

export function addItem(state, item) {
  if (!hasItem(state, item.id)) state.inventory.push(item);
}

export function removeItem(state, itemId) {
  state.inventory = state.inventory.filter((item) => item.id !== itemId);
}

export function objectiveDone(state, objectiveId) {
  switch (objectiveId) {
    case 'can': return state.flags.canTaken;
    case 'key': return state.flags.keyFound;
    case 'oil': return state.flags.canFilled;
    case 'flint': return state.flags.flintGiven;
    case 'lamp': return state.flags.lampLit;
    case 'ferry': return state.flags.ferrySignalled;
    default: return false;
  }
}

export function advanceClock(state, minutes) {
  state.clockMin = Math.min(state.clockMin + minutes, CLOCK_CAP_MIN);
}

export function clockLabel(state) {
  const h = Math.floor(state.clockMin / 60) % 24;
  const m = state.clockMin % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(h)}:${pad(m)}`;
}

export function minutesToFerry(state) {
  return Math.max(0, FERRY_MIN - state.clockMin);
}
