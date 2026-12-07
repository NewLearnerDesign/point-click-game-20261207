// dialogue.js — the dialogue box: one line at a time, spoken by Mira, Bram,
// or the room itself, with choices when someone asks you something. Bram
// remembers what you did — his lines change after you meet him, after he
// lends you the flint, and after the lamp is lit.

export function say(state, speaker, text, choices) {
  state.dialogue = { speaker, text, choices: choices || null };
}

export function sayThought(state, text) {
  say(state, 'Mira', text, null);
}

export function closeDialogue(state) {
  state.dialogue = null;
}

export function renderDialogue(state, boxEl, textEl, speakerEl, choicesEl) {
  if (!state.dialogue) {
    boxEl.classList.add('hidden');
    return;
  }
  boxEl.classList.remove('hidden');
  speakerEl.textContent = state.dialogue.speaker;
  textEl.textContent = state.dialogue.text;
  choicesEl.innerHTML = '';
  if (state.dialogue.choices) {
    for (const choice of state.dialogue.choices) {
      const btn = document.createElement('button');
      btn.className = 'choice';
      btn.type = 'button';
      btn.textContent = choice.label;
      btn.addEventListener('click', () => choice.run());
      choicesEl.appendChild(btn);
    }
  }
}
