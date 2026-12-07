// puzzles.js — the story's puzzles, solved from the story rather than by
// combining everything with everything. Each puzzle has one honest answer:
// the oil can fills at the drum, the key opens the stair door, the flint
// lights an oiled lamp, the lever signals a lit lamp. Bram remembers what
// you did: his lines change once you have met him, once he has lent you the
// flint, and once the lamp burns.

import { addItem, advanceClock, hasItem } from './state.js';
import { say, sayThought } from './dialogue.js';

const OIL_CAN = { id: 'oilcan', name: 'Oil can', desc: 'Empty. It sloshes with nothing.' };
const OIL_CAN_FULL = { id: 'oilcan', name: 'Oil can — full', desc: 'Heavy with lamp oil.' };
const BRASS_KEY = { id: 'key', name: 'Brass key', desc: 'Cold, old, and exactly stair-door shaped.' };
const FLINT = { id: 'flint', name: 'Flint striker', desc: "Bram's grandfather's striker. It throws good sparks." };

function useItemOn(state, itemId, hotspotId) {
  const f = state.flags;
  // Oil can + drum
  if (itemId === 'oilcan' && hotspotId === 'drum') {
    if (f.canFilled) { sayThought(state, 'The can is already full. No sense in spilling good oil.'); return; }
    f.canFilled = true;
    state.inventory = state.inventory.map((i) => (i.id === 'oilcan' ? OIL_CAN_FULL : i));
    advanceClock(state, 5);
    say(state, 'Mira', 'The can gurgles full. Heavy now — and it smells like every winter I can remember.');
    return;
  }
  // Brass key + stair door
  if (itemId === 'key' && hotspotId === 'stairdoor') {
    if (f.doorUnlocked) { sayThought(state, 'The door already stands open. Up we go.'); return; }
    f.doorUnlocked = true;
    advanceClock(state, 5);
    say(state, 'Mira', 'The key turns with a rusty sigh. The stairs are open — and they smell of salt and old rope.');
    return;
  }
  // Full oil can + lamp
  if (itemId === 'oilcan' && hotspotId === 'lamp') {
    if (!f.canFilled) { sayThought(state, 'The can is empty. The lamp would drink nothing.'); return; }
    if (f.lampOiled) { sayThought(state, 'The lamp is oiled already. It only needs a spark now.'); return; }
    f.lampOiled = true;
    state.inventory = state.inventory.map((i) => (i.id === 'oilcan' ? OIL_CAN : i));
    advanceClock(state, 5);
    say(state, 'Mira', 'Oil glugs into the lamp’s belly. Now — a spark, before the wick drinks it dry.');
    return;
  }
  // Flint + lamp
  if (itemId === 'flint' && hotspotId === 'lamp') {
    if (!f.lampOiled) { sayThought(state, 'No oil in the lamp yet. A spark would only frighten the dark.'); return; }
    if (f.lampLit) { sayThought(state, 'The lamp already burns. Look at her — she’s beautiful.'); return; }
    f.lampLit = true;
    advanceClock(state, 5);
    say(state, 'Mira', 'A spark catches — and the lamp blooms gold. Gull Rock is awake again.');
    return;
  }
  // Anything else
  const item = state.inventory.find((i) => i.id === itemId);
  sayThought(state, item ? `That doesn’t work here. The ${item.name.toLowerCase()} stays where it is.` : 'That doesn’t work here.');
}

function talkToBram(state) {
  const f = state.flags;
  if (f.lampLit) {
    say(state, 'Bram', 'Look at her burn, Mira! The ferry will see us from ten miles out. Your grandmother would be proud — and so am I.');
    return;
  }
  if (f.flintGiven) {
    say(state, 'Bram', 'Flint’s in your pocket now. Oil, key, lamp — in that order, and mind the stairs. The ferry waits for no keeper.', [
      { label: '“I’ll light it, Bram. I promise.”', run: () => say(state, 'Bram', 'That’s my girl. Now go — the dark is getting impatient.') },
      { label: '“Where was the key again?”', run: () => say(state, 'Bram', 'In the drawer under the stairs, where it’s always been. Your grandmother hid it there from me, if you can believe it.') },
    ]);
    return;
  }
  f.bramMet = true;
  say(state, 'Bram', 'Mira. The last ferry comes at midnight, and the lamp is dark. You’ll need oil, the stair key, and a steady hand.', [
    {
      label: '“Where’s the flint?”',
      run: () => {
        f.flintGiven = true;
        f.bramAskedFlint = true;
        addItem(state, FLINT);
        advanceClock(state, 5);
        say(state, 'Bram', 'Here — my grandfather’s striker. Don’t drop it in the sea. And Mira — don’t be afraid of the dark up there. It’s only the dark.');
      },
    },
    {
      label: '“What should I do first?”',
      run: () => say(state, 'Bram', 'The oil can’s on the bench. The drum’s inside, by the stairs, and the key’s in the drawer. One thing at a time, like your grandmother taught you.'),
    },
    {
      label: '“I’ll manage, Bram.”',
      run: () => say(state, 'Bram', 'I know you will. You’ve got her eyes — and her stubbornness. Now go.'),
    },
  ]);
}

export function onHotspot(state, hotspotId, itemId) {
  const f = state.flags;
  if (itemId) {
    useItemOn(state, itemId, hotspotId);
    state.selectedItem = null;
    return;
  }
  switch (hotspotId) {
    case 'bram':
      advanceClock(state, 5);
      talkToBram(state);
      break;
    case 'bench':
      if (f.canTaken) {
        sayThought(state, 'The bench is empty now, except for a coil of rope and the smell of tar.');
      } else {
        f.canTaken = true;
        addItem(state, OIL_CAN);
        advanceClock(state, 5);
        say(state, 'Mira', 'The oil can. Empty, dented, and mine now. The drum inside will fill it.');
      }
      break;
    case 'door':
      state.room = 'hall';
      state.mira.x = 640;
      state.mira.targetX = 640;
      advanceClock(state, 5);
      say(state, 'Mira', 'Inside. Warm lamplight, the smell of oil — and the stairs, waiting behind their locked door.');
      break;
    case 'drawer':
      if (f.keyFound) {
        sayThought(state, 'The drawer stands open and empty. The key is in my pocket, where it belongs.');
      } else {
        f.keyFound = true;
        addItem(state, BRASS_KEY);
        advanceClock(state, 5);
        say(state, 'Mira', 'Under the folded charts — the brass key. Grandmother hid it from Bram, and Bram hid it from me. Clever, both of them.');
      }
      break;
    case 'drum':
      if (hasItem(state, 'oilcan')) {
        useItemOn(state, 'oilcan', 'drum');
      } else {
        sayThought(state, 'The oil drum. Full, heavy, and useless until I have something to carry the oil in.');
      }
      break;
    case 'stairdoor':
      if (!f.doorUnlocked) {
        if (hasItem(state, 'key')) {
          useItemOn(state, 'key', 'stairdoor');
        } else {
          sayThought(state, 'Locked. The keyhole is brass and old — the key must be somewhere in this house.');
        }
      } else {
        state.room = 'lamp';
        state.mira.x = 640;
        state.mira.targetX = 640;
        advanceClock(state, 5);
        say(state, 'Mira', 'Up the spiral stairs, round and round, until the whole night opens up around me.');
      }
      break;
    case 'lamp':
      if (f.lampLit) {
        sayThought(state, 'The lamp burns steady and gold. Gull Rock is awake.');
      } else if (hasItem(state, 'oilcan') && f.canFilled && !f.lampOiled) {
        useItemOn(state, 'oilcan', 'lamp');
      } else if (hasItem(state, 'flint') && f.lampOiled) {
        useItemOn(state, 'flint', 'lamp');
      } else if (!f.lampOiled) {
        sayThought(state, 'The great lamp, cold and dry. It needs oil first — and then a spark.');
      } else {
        sayThought(state, 'The lamp is oiled and waiting. It only needs a spark now.');
      }
      break;
    case 'lever':
      if (!f.lampLit) {
        sayThought(state, 'No light, no signal. The lever can wait until the lamp burns.');
      } else if (f.ferrySignalled) {
        sayThought(state, 'The signal is already out. The ferry is coming — look at the sea.');
      } else {
        f.ferrySignalled = true;
        state.won = true;
        advanceClock(state, 5);
        say(state, 'Mira', 'The lever clunks down — and out on the black water, a light answers. The last ferry is coming home.');
      }
      break;
    case 'window':
      if (f.ferrySignalled) {
        say(state, 'Mira', 'There she is — the ferry, small and bright, steering by our light. We did it, Grandmother.');
      } else if (f.lampLit) {
        sayThought(state, 'The sea is black and empty. The ferry will come once I pull the signal lever.');
      } else {
        sayThought(state, 'The sea at night. Somewhere out there the last ferry is counting on a light that isn’t lit yet.');
      }
      break;
    default:
      sayThought(state, 'Nothing happens.');
  }
}
