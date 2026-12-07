// shots.js — the screenshot driver. The game is fully playable from its
// opening state, but a screenshot of a later moment needs the game to be in
// that moment. ?shot=1 is the opening porch; ?shot=2 is the stair hall with
// Bram mid-conversation and the puzzle half solved; ?shot=3 is the lamp lit
// and the ferry signalled. Each is a real render of the game's own code in
// that state — nothing is drawn only for the screenshot.

import { addItem } from './state.js';
import { say } from './dialogue.js';

export function applyShotParam(state) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot === '2') {
    state.room = 'hall';
    state.mira.x = 700;
    state.mira.targetX = 700;
    state.flags.canTaken = true;
    state.flags.keyFound = true;
    state.flags.canFilled = true;
    state.flags.flintGiven = true;
    state.flags.bramMet = true;
    state.clockMin = 23 * 60 + 10;
    addItem(state, { id: 'oilcan', name: 'Oil can — full', desc: 'Heavy with lamp oil.' });
    addItem(state, { id: 'key', name: 'Brass key', desc: 'Cold, old, and exactly stair-door shaped.' });
    addItem(state, { id: 'flint', name: 'Flint striker', desc: "Bram's grandfather's striker. It throws good sparks." });
    state.selectedItem = 'oilcan';
    say(state, 'Mira', 'The can is full, the key is in my pocket — and Bram’s flint is warm in my hand. Up the stairs, then: the lamp.');
  } else if (shot === '3') {
    state.room = 'lamp';
    state.mira.x = 420;
    state.mira.targetX = 420;
    state.flags.canTaken = true;
    state.flags.keyFound = true;
    state.flags.canFilled = true;
    state.flags.flintGiven = true;
    state.flags.doorUnlocked = true;
    state.flags.lampOiled = true;
    state.flags.lampLit = true;
    state.flags.ferrySignalled = true;
    state.flags.bramMet = true;
    state.won = true;
    state.clockMin = 23 * 60 + 55;
    state.lampGlow = 1;
    addItem(state, { id: 'oilcan', name: 'Oil can', desc: 'Empty. It sloshes with nothing.' });
    addItem(state, { id: 'key', name: 'Brass key', desc: 'Cold, old, and exactly stair-door shaped.' });
    addItem(state, { id: 'flint', name: 'Flint striker', desc: "Bram's grandfather's striker. It throws good sparks." });
    say(state, 'Mira', 'The lever clunks down — and out on the black water, a light answers. The last ferry is coming home.');
  } else {
    // shot 1 — the opening, as a new player sees it
    say(state, 'Bram', 'Mira. The last ferry comes at midnight, and the lamp is dark. You’ll need oil, the stair key, and a steady hand.');
  }
}
