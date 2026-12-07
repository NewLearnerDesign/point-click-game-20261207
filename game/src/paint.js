// paint.js — every painted pixel of the game. All art is drawn in code on a
// canvas: no image files, no network. One palette throughout — deep indigo
// dusk against warm amber lamplight — so the game reads as one painted world
// even shrunk to a thumbnail.

export const SCENE_W = 1280;
export const SCENE_H = 640;

function sky(ctx, top, mid, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}

function stars(ctx, count, seed) {
  ctx.fillStyle = '#fff8e0';
  let s = seed;
  const rand = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < count; i++) {
    const x = rand() * SCENE_W;
    const y = rand() * 260;
    const r = 0.6 + rand() * 1.4;
    ctx.globalAlpha = 0.35 + rand() * 0.6;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function moon(ctx, x, y, r) {
  const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.2);
  g.addColorStop(0, 'rgba(255,244,200,0.55)');
  g.addColorStop(1, 'rgba(255,244,200,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffefc0';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(220,200,140,0.7)';
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.2, r * 0.22, 0, Math.PI * 2);
  ctx.arc(x + r * 0.35, y + r * 0.3, r * 0.16, 0, Math.PI * 2);
  ctx.fill();
}

function sea(ctx, topY, lampLit) {
  const g = ctx.createLinearGradient(0, topY, 0, SCENE_H);
  g.addColorStop(0, '#1d2f55');
  g.addColorStop(1, '#0a1226');
  ctx.fillStyle = g;
  ctx.fillRect(0, topY, SCENE_W, SCENE_H - topY);
  // moon path on the water
  ctx.fillStyle = 'rgba(255,238,180,0.28)';
  for (let i = 0; i < 7; i++) {
    const w = 60 + i * 26;
    ctx.fillRect(880 - w / 2, topY + 14 + i * 16, w, 5);
  }
  // slow waves
  ctx.strokeStyle = 'rgba(160,190,255,0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    const y = topY + 40 + i * 34;
    for (let x = 0; x <= SCENE_W; x += 40) {
      const yy = y + Math.sin((x + i * 90) / 90) * 5;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  if (lampLit) {
    // the lamp's beam sweeping the water
    ctx.fillStyle = 'rgba(255,220,120,0.20)';
    ctx.beginPath();
    ctx.moveTo(1120, 180);
    ctx.lineTo(300, SCENE_H);
    ctx.lineTo(760, SCENE_H);
    ctx.closePath();
    ctx.fill();
  }
}

function lighthouse(ctx, x, baseY, height, lampLit) {
  // tapered tower, dark against the dusk
  ctx.fillStyle = '#141a2e';
  ctx.beginPath();
  ctx.moveTo(x - 34, baseY);
  ctx.lineTo(x - 18, baseY - height);
  ctx.lineTo(x + 18, baseY - height);
  ctx.lineTo(x + 34, baseY);
  ctx.closePath();
  ctx.fill();
  // pale bands
  ctx.fillStyle = '#232c4a';
  ctx.fillRect(x - 27, baseY - height * 0.62, 54, 14);
  ctx.fillRect(x - 22, baseY - height * 0.34, 44, 14);
  // lamp room
  ctx.fillStyle = '#0c1020';
  ctx.fillRect(x - 26, baseY - height - 34, 52, 36);
  const glow = lampLit ? '#ffd766' : '#3a2f18';
  ctx.fillStyle = glow;
  ctx.fillRect(x - 18, baseY - height - 28, 36, 22);
  if (lampLit) {
    const g = ctx.createRadialGradient(x, baseY - height - 17, 4, x, baseY - height - 17, 120);
    g.addColorStop(0, 'rgba(255,214,102,0.85)');
    g.addColorStop(1, 'rgba(255,214,102,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, baseY - height - 17, 120, 0, Math.PI * 2);
    ctx.fill();
    // beam across the sky
    ctx.fillStyle = 'rgba(255,220,120,0.16)';
    ctx.beginPath();
    ctx.moveTo(x, baseY - height - 17);
    ctx.lineTo(x - 620, baseY - height - 120);
    ctx.lineTo(x - 620, baseY - height + 40);
    ctx.closePath();
    ctx.fill();
  }
  // roof
  ctx.fillStyle = '#0c1020';
  ctx.beginPath();
  ctx.moveTo(x - 30, baseY - height - 34);
  ctx.lineTo(x, baseY - height - 56);
  ctx.lineTo(x + 30, baseY - height - 34);
  ctx.closePath();
  ctx.fill();
}

function cottage(ctx, x, baseY) {
  // stone cottage with a warm lit window and a wooden door
  ctx.fillStyle = '#2a2438';
  ctx.fillRect(x, baseY - 190, 220, 190);
  ctx.fillStyle = '#1c1626';
  ctx.beginPath();
  ctx.moveTo(x - 16, baseY - 190);
  ctx.lineTo(x + 110, baseY - 268);
  ctx.lineTo(x + 236, baseY - 190);
  ctx.closePath();
  ctx.fill();
  // warm window
  ctx.fillStyle = '#ffca6a';
  ctx.fillRect(x + 36, baseY - 150, 52, 62);
  ctx.fillStyle = '#2a2438';
  ctx.fillRect(x + 60, baseY - 150, 5, 62);
  ctx.fillRect(x + 36, baseY - 121, 52, 5);
  // door
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(x + 140, baseY - 140, 56, 140);
  ctx.fillStyle = '#ffd766';
  ctx.beginPath();
  ctx.arc(x + 186, baseY - 70, 4, 0, Math.PI * 2);
  ctx.fill();
  // chimney with a wisp of smoke
  ctx.fillStyle = '#241d31';
  ctx.fillRect(x + 170, baseY - 260, 26, 60);
  ctx.strokeStyle = 'rgba(200,200,220,0.35)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 183, baseY - 262);
  ctx.quadraticCurveTo(x + 200, baseY - 300, x + 186, baseY - 330);
  ctx.stroke();
}

function oldKeeper(ctx, x, y) {
  // Bram: a broad old man in a fisherman's coat, pipe in hand, grey beard
  ctx.fillStyle = '#1f2a3d';
  ctx.beginPath();
  ctx.moveTo(x - 26, y);
  ctx.lineTo(x - 20, y - 96);
  ctx.lineTo(x + 20, y - 96);
  ctx.lineTo(x + 26, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9c8a8';
  ctx.beginPath();
  ctx.arc(x, y - 112, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.arc(x, y - 98, 13, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = '#2c3a4d';
  ctx.fillRect(x - 19, y - 126, 38, 10);
  ctx.fillStyle = '#8a6a3f';
  ctx.fillRect(x + 16, y - 88, 26, 5);
  ctx.fillStyle = '#3a2a18';
  ctx.beginPath();
  ctx.arc(x + 44, y - 88, 5, 0, Math.PI * 2);
  ctx.fill();
  // legs
  ctx.strokeStyle = '#1f2a3d';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 2);
  ctx.lineTo(x - 12, y + 22);
  ctx.moveTo(x + 10, y - 2);
  ctx.lineTo(x + 12, y + 22);
  ctx.stroke();
}

function workbench(ctx, x, y, canTaken) {
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(x, y - 16, 200, 14);
  ctx.fillStyle = '#2c1f12';
  ctx.fillRect(x + 10, y - 2, 12, 60);
  ctx.fillRect(x + 178, y - 2, 12, 60);
  if (!canTaken) {
    // the oil can, brass and waiting
    ctx.fillStyle = '#b08a3e';
    ctx.beginPath();
    ctx.roundRect(x + 70, y - 62, 60, 46, 8);
    ctx.fill();
    ctx.fillStyle = '#8a6a2a';
    ctx.fillRect(x + 122, y - 72, 26, 12);
    ctx.strokeStyle = '#8a6a2a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 70, y - 56);
    ctx.quadraticCurveTo(x + 48, y - 56, x + 52, y - 34);
    ctx.stroke();
  }
  // coiled rope
  ctx.strokeStyle = '#7a6248';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 30, y - 28, 12, 0, Math.PI * 2);
  ctx.arc(x + 30, y - 28, 6, 0, Math.PI * 2);
  ctx.stroke();
}

export function drawMira(ctx, mira, groundY) {
  const x = mira.x;
  const y = groundY;
  const bob = mira.walking ? Math.sin(mira.step * 10) * 3 : 0;
  // cloak
  ctx.fillStyle = '#5a2e3a';
  ctx.beginPath();
  ctx.moveTo(x - 16, y);
  ctx.lineTo(x - 11, y - 62 + bob);
  ctx.lineTo(x + 11, y - 62 + bob);
  ctx.lineTo(x + 16, y);
  ctx.closePath();
  ctx.fill();
  // head + hair
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(x, y - 74 + bob, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e1c12';
  ctx.beginPath();
  ctx.arc(x, y - 78 + bob, 12, Math.PI, Math.PI * 2);
  ctx.fill();
  // the red scarf — Mira reads by silhouette
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 62 + bob);
  ctx.lineTo(x + 12, y - 62 + bob);
  ctx.lineTo(x + 22 + mira.face * 4, y - 52 + bob);
  ctx.stroke();
  // legs
  const swing = mira.walking ? Math.sin(mira.step * 10) * 7 : 0;
  ctx.strokeStyle = '#3a2430';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 2);
  ctx.lineTo(x - 5 + swing, y + 16);
  ctx.moveTo(x + 5, y - 2);
  ctx.lineTo(x + 5 - swing, y + 16);
  ctx.stroke();
  // hand lantern glow
  const g = ctx.createRadialGradient(x + 20, y - 40, 2, x + 20, y - 40, 46);
  g.addColorStop(0, 'rgba(255,205,110,0.55)');
  g.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x + 20, y - 40, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a18';
  ctx.fillRect(x + 14, y - 48, 12, 16);
  ctx.fillStyle = '#ffd766';
  ctx.fillRect(x + 16, y - 45, 8, 10);
}

function hotspotRing(ctx, spot, hovered, pulse) {
  const cx = spot.x + spot.w / 2;
  const cy = spot.y + spot.h / 2;
  const r = Math.max(spot.w, spot.h) / 2 + 8 + Math.sin(pulse) * 3;
  ctx.strokeStyle = hovered ? '#ffd766' : 'rgba(255,215,102,0.75)';
  ctx.lineWidth = hovered ? 4 : 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = hovered ? '#ffd766' : 'rgba(255,215,102,0.9)';
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fill();
  // label above the hotspot, so the dialogue box never covers it — unless
  // it would slide under the objectives panel (top right), in which case it
  // goes below the hotspot, or inside it when neither fits
  ctx.font = '600 15px Georgia, serif';
  const label = spot.label;
  const tw = ctx.measureText(label).width;
  const lx = Math.max(8, Math.min(SCENE_W - tw - 16, cx - tw / 2));
  let ly = Math.max(24, spot.y - 12);
  if (lx + tw > 944 && ly < 260) {
    const belowLy = spot.y + spot.h + 22;
    ly = belowLy < 530 ? belowLy : spot.y + 34;
  }
  ctx.fillStyle = 'rgba(10,14,30,0.82)';
  ctx.beginPath();
  ctx.roundRect(lx - 8, ly - 17, tw + 16, 24, 6);
  ctx.fill();
  ctx.fillStyle = hovered ? '#ffe9a8' : '#f5e6c0';
  ctx.fillText(label, lx, ly);
}

function paintPorch(ctx, state, time) {
  sky(ctx, '#0d1230', '#3a2a5e', '#c96a3a');
  stars(ctx, 90, 12345);
  moon(ctx, 880, 110, 34);
  sea(ctx, 400, state.flags.lampLit);
  // cliff ground
  ctx.fillStyle = '#241a30';
  ctx.beginPath();
  ctx.moveTo(0, 640);
  ctx.lineTo(0, 470);
  ctx.quadraticCurveTo(400, 440, 760, 470);
  ctx.lineTo(1280, 460);
  ctx.lineTo(1280, 640);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2e2138';
  ctx.fillRect(0, 470, 1280, 10);
  lighthouse(ctx, 1150, 470, 300, state.flags.lampLit);
  cottage(ctx, 880, 470);
  oldKeeper(ctx, 245, 470);
  workbench(ctx, 520, 470, state.flags.canTaken);
  // fence posts along the cliff
  ctx.strokeStyle = '#1c1426';
  ctx.lineWidth = 6;
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 60;
    ctx.beginPath();
    ctx.moveTo(x, 470);
    ctx.lineTo(x, 420);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(40, 432);
  ctx.lineTo(320, 432);
  ctx.stroke();
}

function paintHall(ctx, state, time) {
  sky(ctx, '#171020', '#241a2e', '#2e2118');
  // stone walls
  ctx.fillStyle = '#2b2233';
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let y = 60; y < SCENE_H; y += 70) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(SCENE_W, y);
    ctx.stroke();
  }
  // wooden floor
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(0, 520, SCENE_W, 120);
  ctx.fillStyle = '#2e2115';
  for (let x = 0; x < SCENE_W; x += 90) ctx.fillRect(x, 520, 3, 120);
  // warm lamp glow from the wall lamp
  const g = ctx.createRadialGradient(640, 200, 10, 640, 200, 420);
  g.addColorStop(0, 'rgba(255,190,90,0.28)');
  g.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
  // wall lamp: a hanging lantern on a chain from the ceiling
  ctx.strokeStyle = '#1c1426';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(640, 60);
  ctx.lineTo(640, 118);
  ctx.stroke();
  ctx.fillStyle = '#ffd766';
  ctx.beginPath();
  ctx.arc(640, 140, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1426';
  ctx.fillRect(626, 118, 28, 8);
  ctx.fillRect(634, 156, 12, 8);
  // drawer cabinet under the stairs
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(150, 380, 170, 140);
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(160, 392, 150, 52);
  ctx.fillRect(160, 452, 150, 52);
  ctx.fillStyle = '#d9b36a';
  ctx.beginPath();
  ctx.arc(235, 418, 5, 0, Math.PI * 2);
  ctx.arc(235, 478, 5, 0, Math.PI * 2);
  ctx.fill();
  if (state.flags.keyFound) {
    // drawer stands open, empty
    ctx.fillStyle = '#241a12';
    ctx.fillRect(160, 392, 150, 52);
  }
  // oil drum
  ctx.fillStyle = '#5d3a2a';
  ctx.beginPath();
  ctx.roundRect(520, 360, 170, 160, 12);
  ctx.fill();
  ctx.fillStyle = '#7a4a34';
  ctx.fillRect(520, 400, 170, 10);
  ctx.fillRect(520, 470, 170, 10);
  ctx.fillStyle = '#d9b36a';
  ctx.font = '700 22px Georgia, serif';
  ctx.fillText('OIL', 580, 445);
  // stair door, tall and arched
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.moveTo(1000, 520);
  ctx.lineTo(1000, 280);
  ctx.quadraticCurveTo(1075, 210, 1150, 280);
  ctx.lineTo(1150, 520);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a2f1d';
  ctx.beginPath();
  ctx.moveTo(1012, 520);
  ctx.lineTo(1012, 286);
  ctx.quadraticCurveTo(1075, 228, 1138, 286);
  ctx.lineTo(1138, 520);
  ctx.closePath();
  ctx.fill();
  if (state.flags.doorUnlocked) {
    ctx.fillStyle = '#0d0a14';
    ctx.beginPath();
    ctx.moveTo(1024, 520);
    ctx.lineTo(1024, 292);
    ctx.quadraticCurveTo(1075, 244, 1126, 292);
    ctx.lineTo(1126, 520);
    ctx.closePath();
    ctx.fill();
    // stairs going up, lit
    ctx.fillStyle = '#ffd766';
    ctx.beginPath();
    ctx.moveTo(1040, 520);
    ctx.lineTo(1040, 400);
    ctx.lineTo(1110, 400);
    ctx.lineTo(1110, 520);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = '#d9b36a';
    ctx.beginPath();
    ctx.arc(1120, 400, 7, 0, Math.PI * 2);
    ctx.fill();
    // (the hotspot label above the door already says LOCKED / open)
  }
  // staircase silhouette climbing the wall — one solid stepped shape
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.moveTo(400, 496);
  for (let i = 0; i < 6; i++) {
    ctx.lineTo(400 + i * 22, 496 - i * 26);
    ctx.lineTo(400 + (i + 1) * 22, 496 - i * 26);
  }
  ctx.lineTo(532, 496 - 5 * 26);
  ctx.lineTo(532, 496);
  ctx.closePath();
  ctx.fill();
}

function paintLampRoom(ctx, state, time) {
  sky(ctx, '#070b1c', '#101736', '#1d2a52');
  stars(ctx, 120, 999);
  // round room, brass and glass
  ctx.fillStyle = '#1a1426';
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
  ctx.fillStyle = '#241c30';
  ctx.fillRect(0, 500, SCENE_W, 140);
  // great windows
  for (const wx of [150, 880]) {
    ctx.fillStyle = '#0a1226';
    ctx.beginPath();
    ctx.roundRect(wx, 180, 200, 240, 40);
    ctx.fill();
    ctx.fillStyle = '#16224a';
    ctx.beginPath();
    ctx.roundRect(wx + 10, 190, 180, 220, 34);
    ctx.fill();
    ctx.fillStyle = '#ffefc0';
    ctx.beginPath();
    ctx.arc(wx + 150, 230, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(160,190,255,0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wx + 10, 330);
    ctx.lineTo(wx + 190, 330);
    ctx.stroke();
  }
  // the great lamp — brass, glass, waiting for fire
  const lx = 640;
  ctx.fillStyle = '#6a5326';
  ctx.fillRect(lx - 60, 460, 120, 40);
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(lx - 44, 300, 88, 160);
  const glass = state.flags.lampLit ? '#ffd766' : '#3a3423';
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.roundRect(lx - 36, 220, 72, 90, 10);
  ctx.fill();
  ctx.fillStyle = '#4a3410';
  ctx.beginPath();
  ctx.moveTo(lx - 50, 220);
  ctx.lineTo(lx, 170);
  ctx.lineTo(lx + 50, 220);
  ctx.closePath();
  ctx.fill();
  if (state.flags.lampLit) {
    const g = ctx.createRadialGradient(lx, 265, 6, lx, 265, 260);
    g.addColorStop(0, 'rgba(255,214,102,0.9)');
    g.addColorStop(1, 'rgba(255,214,102,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(lx, 265, 260, 0, Math.PI * 2);
    ctx.fill();
    // beams out of both windows
    ctx.fillStyle = 'rgba(255,220,120,0.22)';
    ctx.beginPath();
    ctx.moveTo(lx, 265);
    ctx.lineTo(150, 200);
    ctx.lineTo(150, 420);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(lx, 265);
    ctx.lineTo(1080, 200);
    ctx.lineTo(1080, 420);
    ctx.closePath();
    ctx.fill();
  }
  // signal lever on the wall
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(980, 330, 110, 160);
  ctx.fillStyle = '#d9b36a';
  ctx.beginPath();
  ctx.arc(1035, 380, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a6a2a';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(1035, 380);
  ctx.lineTo(state.flags.ferrySignalled ? 1075 : 1000, 330);
  ctx.stroke();
  ctx.fillStyle = '#c9a24a';
  ctx.font = '700 15px Georgia, serif';
  ctx.fillText('SIGNAL', 995, 510);
  if (state.flags.ferrySignalled) {
    // the ferry, small and bright on the night sea, seen through the glass
    ctx.fillStyle = '#ffd766';
    ctx.fillRect(200, 330, 90, 26);
    ctx.fillStyle = '#fff3c0';
    for (let i = 0; i < 4; i++) ctx.fillRect(210 + i * 20, 338, 10, 10);
  }
}

export function paintScene(ctx, state, time) {
  ctx.clearRect(0, 0, SCENE_W, SCENE_H);
  if (state.room === 'porch') paintPorch(ctx, state, time);
  else if (state.room === 'hall') paintHall(ctx, state, time);
  else paintLampRoom(ctx, state, time);
  // Mira, standing on the ground of the current room
  const groundY = state.room === 'porch' ? 470 : state.room === 'hall' ? 520 : 500;
  drawMira(ctx, state.mira, groundY);
  // hotspot rings on top
  const roomSpots = state.room === 'porch'
    ? [{ id: 'bram', x: 180, y: 300, w: 130, h: 190, label: 'Bram, the old keeper' },
       { id: 'bench', x: 520, y: 400, w: 200, h: 90, label: 'Workbench — the oil can' },
       { id: 'door', x: 1020, y: 240, w: 140, h: 250, label: 'Cottage door' }]
    : state.room === 'hall'
      ? [{ id: 'drawer', x: 150, y: 380, w: 170, h: 130, label: 'Drawer under the stairs' },
         { id: 'drum', x: 520, y: 360, w: 170, h: 160, label: 'Oil drum' },
         { id: 'stairdoor', x: 1000, y: 220, w: 150, h: 300, label: state.flags.doorUnlocked ? 'Stair door — open' : 'Stair door — locked' }]
      : [{ id: 'lamp', x: 560, y: 180, w: 160, h: 260, label: 'The great lamp' },
         { id: 'lever', x: 980, y: 330, w: 110, h: 160, label: 'Signal lever' },
         { id: 'window', x: 150, y: 200, w: 170, h: 200, label: 'Sea window' }];
  for (const spot of roomSpots) {
    hotspotRing(ctx, spot, state.hoverHotspot === spot.id, time / 500);
  }
}
