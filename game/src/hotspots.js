// hotspots.js — turning a mouse position into a thing you can click, and a
// cursor that says what will answer back. The cursor is the game's main
// affordance: over a hotspot it becomes a pointer with a verb label.

import { hotspotAt, roomOf } from './rooms.js';

export function hoverAt(state, canvasX, canvasY) {
  const room = roomOf(state);
  const spot = hotspotAt(room, canvasX, canvasY);
  state.hoverHotspot = spot ? spot.id : null;
  return spot;
}

export function cursorFor(state) {
  if (state.selectedItem) return 'pointer';
  return state.hoverHotspot ? 'pointer' : 'default';
}

export function verbFor(state, spot) {
  if (!spot) return '';
  if (state.selectedItem) {
    const item = state.inventory.find((i) => i.id === state.selectedItem);
    return item ? `Use ${item.name} on ${spot.label}` : spot.verb;
  }
  return spot.verb;
}
