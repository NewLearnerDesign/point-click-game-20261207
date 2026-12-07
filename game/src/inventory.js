// inventory.js — the strip at the bottom of the screen: what Mira carries,
// drawn as named objects you can pick up and use. Click an object to hold
// it, then click a hotspot to use it there. Click it again to put it down.

export const ITEM_ICONS = {
  watch: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="26" r="16" fill="#f5e6c0" stroke="#8a6a2a" stroke-width="3"/><line x1="24" y1="26" x2="24" y2="14" stroke="#2e1c12" stroke-width="3"/><line x1="24" y1="26" x2="32" y2="30" stroke="#2e1c12" stroke-width="3"/><path d="M18 10 L30 10 L27 13 L21 13 Z" fill="#8a6a2a"/></svg>',
  lantern: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M18 8 Q24 2 30 8" fill="none" stroke="#8a6a2a" stroke-width="3"/><rect x="16" y="10" width="16" height="26" rx="3" fill="#3a2a18" stroke="#8a6a2a" stroke-width="2"/><rect x="20" y="16" width="8" height="14" fill="#ffd766"/></svg>',
  oilcan: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 20 h22 a6 6 0 0 1 6 6 v10 a4 4 0 0 1 -4 4 H14 a4 4 0 0 1 -4 -4 Z" fill="#b08a3e" stroke="#8a6a2a" stroke-width="2"/><path d="M32 22 L42 16" stroke="#8a6a2a" stroke-width="4"/><rect x="16" y="12" width="12" height="8" rx="2" fill="#8a6a2a"/></svg>',
  key: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="16" cy="24" r="9" fill="none" stroke="#d9b36a" stroke-width="4"/><line x1="24" y1="24" x2="42" y2="24" stroke="#d9b36a" stroke-width="4"/><line x1="36" y1="24" x2="36" y2="32" stroke="#d9b36a" stroke-width="4"/><line x1="42" y1="24" x2="42" y2="30" stroke="#d9b36a" stroke-width="4"/></svg>',
  flint: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 30 L22 12 L36 14 L40 28 L28 38 L14 36 Z" fill="#7a7a8a" stroke="#4a4a5a" stroke-width="2"/><path d="M30 8 L34 18 L28 22" fill="none" stroke="#ffd766" stroke-width="2"/><circle cx="33" cy="12" r="2" fill="#ffd766"/></svg>',
};

export function renderInventory(state, stripEl, onSelect) {
  stripEl.innerHTML = '';
  for (const item of state.inventory) {
    const slot = document.createElement('button');
    slot.className = 'slot' + (state.selectedItem === item.id ? ' selected' : '');
    slot.type = 'button';
    slot.innerHTML = (ITEM_ICONS[item.id] || '') + `<span class="slot-name">${item.name}</span>`;
    slot.title = item.desc;
    slot.addEventListener('click', () => onSelect(item.id));
    stripEl.appendChild(slot);
  }
  if (state.inventory.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'slot empty';
    empty.textContent = 'Nothing carried';
    stripEl.appendChild(empty);
  }
}
