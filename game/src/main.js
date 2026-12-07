// main.js — the entry point: boots the game, runs the loop, routes mouse and
// keyboard input, and keeps the DOM parts of the screen (objectives, clock,
// dialogue, inventory) in step with the state. The painted scene itself is
// drawn by paint.js on the canvas.

import { OBJECTIVES, clockLabel, createState, minutesToFerry, objectiveDone } from './state.js';
import { paintScene, SCENE_W, SCENE_H } from './paint.js';
import { hotspotAt, roomOf } from './rooms.js';
import { cursorFor, hoverAt, verbFor } from './hotspots.js';
import { closeDialogue, renderDialogue } from './dialogue.js';
import { renderInventory } from './inventory.js';
import { onHotspot } from './puzzles.js';
import { updateWalk, walkTo } from './walk.js';
import { clickSound, ensureAudio, pickupSound, successSound } from './sound.js';
import { applyShotParam } from './shots.js';

const state = createState();

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const roomNameEl = document.getElementById('room-name');
const clockEl = document.getElementById('clock');
const objectivesEl = document.getElementById('objectives');
const dialogueEl = document.getElementById('dialogue');
const speakerEl = document.getElementById('speaker');
const dialogueTextEl = document.getElementById('dialogue-text');
const choicesEl = document.getElementById('choices');
const inventoryEl = document.getElementById('inventory');
const verbEl = document.getElementById('verb');
const winEl = document.getElementById('win');
const againBtn = document.getElementById('play-again');

function renderObjectives() {
  objectivesEl.innerHTML = '';
  for (const obj of OBJECTIVES) {
    const li = document.createElement('li');
    li.className = objectiveDone(state, obj.id) ? 'done' : '';
    li.textContent = (objectiveDone(state, obj.id) ? '✓ ' : '○ ') + obj.label;
    objectivesEl.appendChild(li);
  }
}

function renderClock() {
  const mins = minutesToFerry(state);
  clockEl.textContent = `${clockLabel(state)} — ferry in ${mins} min`;
}

function renderAll() {
  roomNameEl.textContent = roomOf(state).name;
  renderObjectives();
  renderClock();
  renderDialogue(state, dialogueEl, dialogueTextEl, speakerEl, choicesEl);
  renderInventory(state, inventoryEl, (itemId) => {
    ensureAudio();
    clickSound();
    state.selectedItem = state.selectedItem === itemId ? null : itemId;
    renderAll();
  });
  verbEl.textContent = state.selectedItem
    ? 'Holding: ' + (state.inventory.find((i) => i.id === state.selectedItem)?.name || '') + ' — click a hotspot to use it, or click the item again to put it down.'
    : (state.hoverHotspot ? verbFor(state, hotspotAt(roomOf(state), state._hoverX || 0, state._hoverY || 0)) : 'Click a glowing spot to walk there. Tab cycles the spots, Enter uses one.');
  if (state.won) winEl.classList.remove('hidden');
  else winEl.classList.add('hidden');
}

function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (SCENE_W / rect.width),
    y: (event.clientY - rect.top) * (SCENE_H / rect.height),
  };
}

function handleArrive(action) {
  const before = { lit: state.flags.lampLit, won: state.won, inv: state.inventory.length };
  onHotspot(state, action.hotspotId, action.itemId);
  if (state.flags.lampLit && !before.lit) successSound();
  else if (state.inventory.length > before.inv) pickupSound();
  else clickSound();
  renderAll();
}

canvas.addEventListener('click', (event) => {
  ensureAudio();
  if (state.won) return;
  const pos = canvasPos(event);
  const spot = hotspotAt(roomOf(state), pos.x, pos.y);
  if (!spot) {
    // clicked empty ground: walk there, nothing else
    walkTo(state, pos.x, null);
    return;
  }
  const itemId = state.selectedItem;
  walkTo(state, spot.x + spot.w / 2, { hotspotId: spot.id, itemId });
  renderAll();
});

canvas.addEventListener('mousemove', (event) => {
  const pos = canvasPos(event);
  state._hoverX = pos.x;
  state._hoverY = pos.y;
  hoverAt(state, pos.x, pos.y);
  canvas.style.cursor = cursorFor(state);
  renderAll();
});

canvas.addEventListener('mouseleave', () => {
  state.hoverHotspot = null;
  renderAll();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeDialogue(state);
    state.selectedItem = null;
    renderAll();
    return;
  }
  if (state.won) return;
  if (event.key === 'Tab') {
    event.preventDefault();
    const spots = roomOf(state).hotspots;
    const idx = spots.findIndex((s) => s.id === state.hoverHotspot);
    const next = spots[(idx + 1) % spots.length];
    state.hoverHotspot = next.id;
    canvas.style.cursor = 'pointer';
    renderAll();
    return;
  }
  if (event.key === 'Enter' && state.hoverHotspot) {
    const spot = roomOf(state).hotspots.find((s) => s.id === state.hoverHotspot);
    if (spot) {
      walkTo(state, spot.x + spot.w / 2, { hotspotId: spot.id, itemId: state.selectedItem });
      renderAll();
    }
  }
  if (event.key >= '1' && event.key <= '9') {
    const idx = Number(event.key) - 1;
    const item = state.inventory[idx];
    if (item) {
      state.selectedItem = state.selectedItem === item.id ? null : item.id;
      renderAll();
    }
  }
});

againBtn.addEventListener('click', () => {
  window.location.search = '';
  window.location.reload();
});

applyShotParam(state);
renderAll();

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  updateWalk(state, dt, handleArrive);
  if (state.flags.lampLit && state.lampGlow < 1) state.lampGlow = Math.min(1, state.lampGlow + dt);
  paintScene(ctx, state, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
