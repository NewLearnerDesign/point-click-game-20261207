// rooms.js — the three rooms of Gull Rock lighthouse and everything in them
// you can click: where each hotspot sits, what it is called, and what verb
// the cursor shows for it. The puzzle logic lives in puzzles.js; this file
// only describes the world.

export const ROOMS = {
  porch: {
    id: 'porch',
    name: 'Cottage Porch',
    blurb: 'Gull Rock — the cottage porch, dusk',
    groundY: 470,
    hotspots: [
      { id: 'bram', x: 180, y: 300, w: 130, h: 190, label: 'Bram, the old keeper', verb: 'Talk to Bram' },
      { id: 'bench', x: 520, y: 400, w: 200, h: 90, label: 'Workbench — the oil can', verb: 'Take the oil can' },
      { id: 'door', x: 1020, y: 240, w: 140, h: 250, label: 'Cottage door', verb: 'Go inside' },
    ],
  },
  hall: {
    id: 'hall',
    name: 'Stair Hall',
    blurb: 'Inside — the stair hall, lamplight',
    groundY: 520,
    hotspots: [
      { id: 'drawer', x: 150, y: 380, w: 170, h: 130, label: 'Drawer under the stairs', verb: 'Open the drawer' },
      { id: 'drum', x: 520, y: 360, w: 170, h: 160, label: 'Oil drum', verb: 'Fill the oil can' },
      { id: 'stairdoor', x: 1000, y: 220, w: 150, h: 300, label: 'Stair door — locked', verb: 'Unlock the stair door' },
    ],
  },
  lamp: {
    id: 'lamp',
    name: 'Lamp Room',
    blurb: 'The top — the lamp room, night',
    groundY: 500,
    hotspots: [
      { id: 'lamp', x: 560, y: 180, w: 160, h: 260, label: 'The great lamp', verb: 'Tend the lamp' },
      { id: 'lever', x: 980, y: 330, w: 110, h: 160, label: 'Signal lever', verb: 'Pull the signal lever' },
      { id: 'window', x: 150, y: 200, w: 170, h: 200, label: 'Sea window', verb: 'Look out to sea' },
    ],
  },
};

export const ROOM_ORDER = ['porch', 'hall', 'lamp'];

export function roomOf(state) {
  return ROOMS[state.room];
}

export function hotspotAt(room, x, y) {
  for (const spot of room.hotspots) {
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) {
      return spot;
    }
  }
  return null;
}

export function hotspotById(room, hotspotId) {
  return room.hotspots.find((spot) => spot.id === hotspotId) || null;
}
