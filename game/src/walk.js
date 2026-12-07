// walk.js — Mira walks to whatever you click, and only then does the thing.
// Walking first, acting second is what makes the game feel like a point and
// click game instead of a menu: the answer comes at once, after she arrives.

const WALK_SPEED_PX_PER_SEC = 260;

export function walkTo(state, x, action) {
  const mira = state.mira;
  mira.targetX = Math.max(40, Math.min(1240, x));
  mira.face = mira.targetX >= mira.x ? 1 : -1;
  mira.walking = true;
  state.pendingAction = action || null;
}

export function updateWalk(state, dtSeconds, onArrive) {
  const mira = state.mira;
  if (!mira.walking) return;
  const dx = mira.targetX - mira.x;
  const step = WALK_SPEED_PX_PER_SEC * dtSeconds;
  if (Math.abs(dx) <= step) {
    mira.x = mira.targetX;
    mira.walking = false;
    mira.step = 0;
    const action = state.pendingAction;
    state.pendingAction = null;
    if (action && onArrive) onArrive(action);
  } else {
    mira.x += Math.sign(dx) * step;
    mira.step += dtSeconds;
  }
}

export function stopWalking(state) {
  state.mira.walking = false;
  state.pendingAction = null;
}
