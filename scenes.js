// "CLARA · 2027'de Bir Kere Denemek" — Ultra-Smooth 60FPS Pixel-Art Story Engine
// Characters:
//  - Nako: Voluminous curly black hair, black-framed glasses, black hoodie & dark jeans
//  - Clara (from photo): Jet-black layered wolf-cut hair + wispy bangs, fair porcelain skin + rosy blush,
//    large hazel-brown eyes with dark lashes + under-eye beauty mark, dusty-rose lips,
//    silver pendant necklace, black top + silver-zipper black jacket
//  - Gunsio: Short messy dark-brown hair, slate-teal streetwear hoodie, smartphone informant

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function px(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

// ── NAKO (Curly Black Hair + Black-Framed Glasses + Black Hoodie) ──────────
function drawCurlyHair(ctx, cx, cy, p) {
  const puffs = [
    [-4.2, -3.2, 2.5, '#0b0c12'],
    [-2.4, -4.6, 2.8, '#0b0c12'],
    [0.0,  -5.0, 3.0, '#0e1018'],
    [2.4,  -4.5, 2.7, '#0b0c12'],
    [4.0,  -3.0, 2.3, '#0b0c12'],
    [-4.6, -1.0, 2.3, '#10121c'],
    [-3.4, -2.5, 2.2, '#141724'],
    [-1.2, -3.6, 2.4, '#181c2b'],
    [1.4,  -3.5, 2.4, '#141724'],
    [3.4,  -1.8, 2.0, '#10121c'],
    [-4.0,  0.8, 2.0, '#0d0f17'],
    [-3.0,  1.8, 1.7, '#0b0c12'],
  ];
  for (const [ox, oy, r, col] of puffs) {
    px(ctx, cx + (ox - r * 0.5) * p, cy + (oy - r * 0.5) * p, r * p, r * p, col);
  }
  const curls = [
    [-2.8, -4.2], [-0.8, -4.7], [1.5, -4.3], [-3.8, -2.0],
    [-1.8, -2.8], [0.6, -3.1], [2.6, -2.4], [-3.6, -0.2],
  ];
  for (const [ox, oy] of curls) {
    px(ctx, cx + ox * p, cy + oy * p, p * 0.85, p * 0.65, '#2d334a');
  }
}

function drawNako(ctx, x, y, scale, t, opts = {}) {
  const {
    facing = 1,
    walking = false,
    running = false,
    sad = false,
    angry = false,
    cursing = false,
    hopeful = false,
    holdingPhone = false,
    reaching = false,
    alpha = 1,
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha *= alpha;
  const p = 2.7 * scale;
  const dir = facing;

  const speed = running ? 11.5 : 6.4;
  const bob = (walking || running)
    ? Math.abs(Math.sin(t * speed)) * -p * 1.15
    : cursing
      ? Math.sin(t * 10) * -p * 0.5
      : Math.sin(t * 1.9) * p * 0.25;
  const stride = (walking || running) ? Math.sin(t * speed) * p * (running ? 3.2 : 2.5) : 0;
  const headDrop = sad ? p * 1.0 : 0;

  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.ellipse(0, 0, p * 5.8, p * 1.4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(0, bob);
  ctx.scale(dir, 1);

  // Dark jeans & white-sole sneakers
  px(ctx, -p * 2.2 + stride * 0.55, -p * 9.5, p * 2.0, p * 8.4, '#141724');
  px(ctx,  p * 0.4 - stride * 0.55, -p * 9.5, p * 2.0, p * 8.4, '#1c2030');
  px(ctx, -p * 2.3 + stride * 0.55, -p * 1.5, p * 2.7, p * 1.1, '#12141c');
  px(ctx, -p * 2.3 + stride * 0.55, -p * 0.5, p * 2.7, p * 0.5, '#d7deed');
  px(ctx,  p * 0.3 - stride * 0.55, -p * 1.5, p * 2.7, p * 1.1, '#181b26');
  px(ctx,  p * 0.3 - stride * 0.55, -p * 0.5, p * 2.7, p * 0.5, '#d7deed');

  // Black hoodie
  px(ctx, -p * 3.5, -p * 20.0, p * 7.0, p * 11.0, '#12141c');
  px(ctx, -p * 3.0, -p * 19.6, p * 5.8, p * 10.2, '#1a1d28');
  px(ctx, -p * 1.6, -p * 20.2, p * 3.2, p * 1.0, '#2a2f42');
  px(ctx,  p * 2.4, -p * 19.4, p * 1.0, p * 9.0, '#242838');

  // Arms
  if (cursing) {
    // Both arms dramatically raised toward the stormy sky casting a beddua!
    const shakeA = Math.sin(t * 16) * p * 0.6;
    px(ctx, -p * 4.4, -p * 25.0 + shakeA, p * 1.8, p * 6.8, '#1a1d28');
    px(ctx,  p * 2.4, -p * 25.4 - shakeA, p * 1.8, p * 6.8, '#222636');
    px(ctx, -p * 4.4, -p * 26.4 + shakeA, p * 1.6, p * 1.5, '#f2cbb4');
    px(ctx,  p * 2.5, -p * 26.8 - shakeA, p * 1.6, p * 1.5, '#f2cbb4');
  } else if (holdingPhone) {
    px(ctx, p * 1.5, -p * 17.6, p * 4.4, p * 1.8, '#222636');
    px(ctx, p * 5.4, -p * 17.8, p * 1.4, p * 1.5, '#f2cbb4');
    // Glowing phone in hand
    px(ctx, p * 6.1, -p * 20.2, p * 1.8, p * 3.1, '#1c2338');
    px(ctx, p * 6.3, -p * 19.8, p * 1.4, p * 2.3, '#8ce8ff');
  } else if (reaching) {
    px(ctx, p * 1.8, -p * 18.2, p * 5.2, p * 1.8, '#222636');
    px(ctx, p * 6.8, -p * 18.3, p * 1.5, p * 1.5, '#f2cbb4');
  } else {
    px(ctx, -p * 1.4 - stride * 0.35, -p * 18.4, p * 1.9, p * 7.4, '#222636');
    px(ctx, -p * 1.3 - stride * 0.35, -p * 11.4, p * 1.5, p * 1.3, '#f2cbb4');
  }

  // Neck & Head
  px(ctx, -p * 1.0, -p * 21.5 + headDrop * 0.5, p * 2.1, p * 1.8, '#e6bda6');
  const headY = -p * 26.8 + headDrop;
  px(ctx, -p * 2.5, headY, p * 5.4, p * 5.6, '#f3ceb8');
  px(ctx, -p * 2.9, headY + p * 2.2, p * 0.9, p * 1.5, '#e8beaa');
  px(ctx, -p * 2.3, headY + p * 4.5, p * 4.8, p * 1.0, '#e3b8a2');

  // Curly black hair
  drawCurlyHair(ctx, p * 0.1, headY + p * 1.2, p);

  // Glasses
  const gx = p * 0.2;
  const gy = headY + p * 2.0;
  px(ctx, gx - p * 0.2, gy, p * 2.8, p * 1.7, '#12141c');
  if (angry || cursing) {
    px(ctx, gx + p * 0.15, gy + p * 0.3, p * 2.1, p * 1.1, '#ffffff');
    px(ctx, gx + p * 0.5, gy + p * 0.4, p * 0.7, p * 0.9, '#ffb3c2');
  } else {
    px(ctx, gx + p * 0.2, gy + p * 0.35, p * 2.0, p * 1.0, 'rgba(175, 215, 255, 0.38)');
    px(ctx, gx + p * 1.1, gy + p * 0.5, p * 0.75, p * 0.75, '#131520');
  }
  px(ctx, -p * 2.4, gy + p * 0.4, p * 2.5, p * 0.45, '#12141c');

  if (angry || cursing) {
    px(ctx, gx, gy - p * 0.5, p * 2.4, p * 0.55, '#0b0c12');
    px(ctx, p * 0.8, headY + p * 4.0, p * 1.5, p * 0.85, '#5a1622');
  } else if (hopeful) {
    px(ctx, p * 0.9, headY + p * 4.0, p * 1.4, p * 0.6, '#c97878');
  } else {
    px(ctx, p * 1.0, headY + p * 4.2, p * 1.1, p * 0.45, '#b88378');
  }

  ctx.restore();
  ctx.restore();
}

// ── CLARA (Photo-Accurate: Jet-Black Wolf-Cut + Wispy Bangs, Fair Porcelain Skin + Rosy Blush,
//            Large Hazel Eyes + Beauty Mark, Dusty-Rose Lips, Silver Necklace & Silver-Zipper Black Jacket) ──
function drawClara(ctx, x, y, scale, t, opts = {}) {
  const {
    facing = 1,
    walking = false,
    cold = false,
    smiling = false,
    holdingPhone = false,
    mirage = false,
    alpha = 1,
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha *= alpha;
  const p = 2.6 * scale;
  const dir = facing;

  const bob = walking
    ? Math.abs(Math.sin(t * 6.0)) * -p * 0.95
    : mirage
      ? Math.sin(t * 2.4) * -p * 1.1
      : Math.sin(t * 1.8 + 0.7) * p * 0.22;
  const stride = walking ? Math.sin(t * 6.0) * p * 2.4 : 0;
  const hairSway = Math.sin(t * 2.6) * p * 0.9;

  if (!mirage) {
    ctx.fillStyle = 'rgba(0,0,0,0.36)';
    ctx.beginPath();
    ctx.ellipse(0, 0, p * 5.4, p * 1.35, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  ctx.translate(0, bob);
  ctx.scale(dir, 1);

  // Back layer of jet-black layered wolf-cut hair!
  px(ctx, -p * 4.6 - hairSway * 0.45, -p * 24.8, p * 4.1, p * 14.0, '#090a0e');
  px(ctx, -p * 5.4 - hairSway * 0.75, -p * 19.6, p * 2.5, p * 10.6, '#11131a');
  px(ctx, -p * 3.8 - hairSway * 0.5, -p * 22.8, p * 0.9, p * 9.8, '#232736'); // glossy jet-black sheen

  // Legs & dark boots
  px(ctx, -p * 1.9 + stride * 0.5, -p * 8.4, p * 1.6, p * 7.6, '#f6e4de');
  px(ctx,  p * 0.5 - stride * 0.5, -p * 8.4, p * 1.6, p * 7.6, '#ead5ce');
  px(ctx, -p * 2.0 + stride * 0.5, -p * 1.5, p * 2.3, p * 1.5, '#111218');
  px(ctx,  p * 0.4 - stride * 0.5, -p * 1.5, p * 2.3, p * 1.5, '#171922');

  // Black spaghetti-strap top + unzipped black jacket with gleaming SILVER ZIPPER (exact photo detail!)
  px(ctx, -p * 3.1, -p * 19.2, p * 6.2, p * 7.2, '#0e1017');
  px(ctx, -p * 3.8, -p * 12.6, p * 7.6, p * 5.2, '#141620');
  // Exposed collarbone neckline + delicate SILVER PENDANT NECKLACE!
  px(ctx, -p * 1.4, -p * 19.6, p * 3.0, p * 2.3, '#fceee8');
  px(ctx, -p * 0.8, -p * 18.6, p * 1.8, p * 0.45, '#b8c4d9'); // silver chain
  px(ctx, -p * 0.1, -p * 18.1, p * 0.8, p * 1.0, '#eef4ff');  // silver pendant charm
  // Gleaming vertical SILVER ZIPPER line along the black jacket!
  for (let zy = -18.8; zy < -12.6; zy += 1.2) {
    px(ctx, -p * 2.2, p * zy, p * 0.55, p * 0.6, '#cfd9eb');
  }

  // Arms
  if (holdingPhone) {
    px(ctx, p * 1.4, -p * 17.6, p * 3.8, p * 1.6, '#171a24');
    px(ctx, p * 4.8, -p * 17.8, p * 1.3, p * 1.4, '#fceee8');
    px(ctx, p * 5.6, -p * 19.8, p * 1.6, p * 2.7, '#1e2538');
    px(ctx, p * 5.8, -p * 19.5, p * 1.2, p * 2.0, '#a8e2ff');
  } else if (cold) {
    // Arms crossed coldly!
    px(ctx, -p * 2.4, -p * 16.4, p * 5.4, p * 1.7, '#1a1d28');
    px(ctx,  p * 1.6, -p * 16.2, p * 1.3, p * 1.3, '#fceee8');
  } else {
    px(ctx, -p * 1.0 - stride * 0.3, -p * 17.8, p * 1.6, p * 6.5, '#191c26');
    px(ctx, -p * 0.9 - stride * 0.3, -p * 11.6, p * 1.3, p * 1.2, '#fceee8');
  }

  // Neck & Porcelain Ivory Head
  px(ctx, -p * 0.9, -p * 20.8, p * 1.8, p * 1.8, '#f0dcd5');
  const headY = -p * 26.0;
  px(ctx, -p * 2.4, headY, p * 5.1, p * 5.5, '#fceee8');
  px(ctx, -p * 2.2, headY + p * 4.5, p * 4.6, p * 0.95, '#ebd6ce');

  // Signature prominent soft rosy-peach cheek blush (from photo!)
  px(ctx, p * 0.1, headY + p * 3.0, p * 1.9, p * 0.95, 'rgba(244, 146, 168, 0.58)');

  // Jet-black wolf-cut crown + wispy feathered bangs + face-framing locks
  px(ctx, -p * 3.3, headY - p * 1.6, p * 6.5, p * 2.4, '#090a0e');
  px(ctx, -p * 1.8, headY - p * 1.3, p * 3.4, p * 0.85, '#252a3b'); // cool black shine
  // Wispy feathered bangs peeking across forehead
  px(ctx,  p * 0.2, headY + p * 0.4, p * 0.55, p * 1.2, '#11131a');
  px(ctx,  p * 1.3, headY + p * 0.5, p * 0.5,  p * 1.0, '#11131a');
  // Layered cheek-framing jet-black strand
  px(ctx, -p * 2.8, headY + p * 0.3, p * 1.6, p * 6.4, '#0c0e14');
  px(ctx, -p * 2.3, headY + p * 0.9, p * 0.65, p * 5.2, '#222636');

  // Expressive large hazel-brown eye + long wispy dark eyelashes + signature tiny beauty mark!
  px(ctx, p * 0.2, headY + p * 1.85, p * 1.95, p * 0.5, '#090a0e'); // wispy dark lash line
  px(ctx, p * 0.65, headY + p * 2.2, p * 1.15, p * 1.05, '#5e3f2e'); // hazel-brown iris
  px(ctx, p * 0.95, headY + p * 2.4, p * 0.5,  p * 0.55, '#1e1410'); // pupil
  px(ctx, p * 1.25, headY + p * 2.28, p * 0.35, p * 0.35, '#ffffff'); // bright eye catchlight
  // Signature tiny beauty mark dot right under outer corner of eye!
  px(ctx, p * 0.35, headY + p * 3.25, p * 0.35, p * 0.35, '#3b2824');

  // Soft muted dusty-rose plush lips
  if (smiling) {
    px(ctx, p * 0.75, headY + p * 3.9, p * 1.5, p * 0.75, '#d48284');
    px(ctx, p * 1.0, headY + p * 4.0, p * 0.9, p * 0.3, '#f0b2b4');
  } else {
    px(ctx, p * 0.8, headY + p * 4.0, p * 1.35, p * 0.7, '#c77a7b');
    px(ctx, p * 1.0, headY + p * 4.05, p * 0.75, p * 0.25, '#e3a2a3');
  }

  ctx.restore();
  ctx.restore();
}

// ── GUNSIO (Nako's Informant Friend — Slate-Teal Streetwear Hoodie + Short Messy Hair + Phone) ──
function drawGunsio(ctx, x, y, scale, t, opts = {}) {
  const { facing = 1, walking = false, running = false, holdingPhone = true, excited = false } = opts;

  ctx.save();
  ctx.translate(x, y);
  const p = 2.65 * scale;
  const dir = facing;

  const spd = running ? 11 : 6.4;
  const bob = (walking || running)
    ? Math.abs(Math.sin(t * spd)) * -p * 1.1
    : excited
      ? Math.abs(Math.sin(t * 7.5)) * -p * 0.8
      : Math.sin(t * 2.1 + 1.4) * p * 0.22;
  const stride = (walking || running) ? Math.sin(t * spd) * p * 2.8 : 0;

  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 0, p * 5.6, p * 1.35, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(0, bob);
  ctx.scale(dir, 1);

  // Dark cargo pants & grey sneakers
  px(ctx, -p * 2.2 + stride * 0.55, -p * 9.4, p * 2.0, p * 8.2, '#1d2229');
  px(ctx,  p * 0.4 - stride * 0.55, -p * 9.4, p * 2.0, p * 8.2, '#252b33');
  px(ctx, -p * 2.3 + stride * 0.55, -p * 1.5, p * 2.7, p * 1.4, '#c4cddb');
  px(ctx,  p * 0.3 - stride * 0.55, -p * 1.5, p * 2.7, p * 1.4, '#cfd8e6');

  // Slate-teal streetwear hoodie (visually super distinct from Nako's all-black!)
  px(ctx, -p * 3.5, -p * 19.8, p * 7.0, p * 10.8, '#233b42');
  px(ctx, -p * 3.0, -p * 19.4, p * 5.8, p * 10.0, '#2e4d57');
  // White hoodie drawstrings
  px(ctx, -p * 0.6, -p * 18.8, p * 0.55, p * 3.2, '#dce8ed');
  px(ctx,  p * 0.8, -p * 18.8, p * 0.55, p * 3.2, '#dce8ed');

  // Arm holding glowing phone
  if (holdingPhone) {
    px(ctx, p * 1.6, -p * 17.8, p * 4.6, p * 1.8, '#2e4d57');
    px(ctx, p * 5.8, -p * 18.0, p * 1.4, p * 1.5, '#ecc5ad');
    px(ctx, p * 6.5, -p * 20.6, p * 1.8, p * 3.2, '#161d2e');
    px(ctx, p * 6.7, -p * 20.2, p * 1.4, p * 2.4, '#7ef0c0');
  } else {
    px(ctx, -p * 1.2, -p * 18.2, p * 1.8, p * 7.0, '#29454e');
  }

  // Neck & Head
  px(ctx, -p * 1.0, -p * 21.3, p * 2.0, p * 1.8, '#dfb59d');
  const headY = -p * 26.5;
  px(ctx, -p * 2.4, headY, p * 5.2, p * 5.5, '#ecc5ad');
  px(ctx, -p * 2.2, headY + p * 4.5, p * 4.6, p * 0.9, '#dbaf96');

  // Short messy dark-brown hair
  px(ctx, -p * 3.0, headY - p * 1.8, p * 6.2, p * 2.5, '#2b1e19');
  px(ctx, -p * 2.4, headY - p * 2.6, p * 4.6, p * 1.4, '#3b2922');
  px(ctx, -p * 3.0, headY + p * 0.4, p * 1.2, p * 2.2, '#2b1e19');
  px(ctx,  p * 1.4, headY - p * 1.4, p * 1.8, p * 1.2, '#47322a');

  // Eye & mouth (no glasses)
  px(ctx, p * 1.1, headY + p * 2.2, p * 0.85, p * 0.85, '#191418');
  px(ctx, p * 0.9, headY + p * 4.0, p * 1.3, p * 0.55, '#a8695e');

  ctx.restore();
  ctx.restore();
}

// ── Shadowy Silhouette Character (Other guy / Toxic crowd) ─────────────────
function drawShadowPerson(ctx, x, y, scale, t, tint = '#161424', rim = '#ff4f8b') {
  ctx.save();
  ctx.translate(x, y);
  const p = 2.6 * scale;
  const sway = Math.sin(t * 2.2 + x * 0.05) * p * 0.35;
  ctx.translate(0, sway);
  px(ctx, -p * 2.2, -p * 9.5, p * 1.9, p * 9.2, tint);
  px(ctx,  p * 0.5, -p * 9.5, p * 1.9, p * 9.2, tint);
  px(ctx, -p * 3.5, -p * 20.0, p * 7.0, p * 11.0, tint);
  px(ctx, -p * 2.4, -p * 26.2, p * 4.8, p * 5.6, tint);
  // Subtle eerie neon rim outline
  px(ctx, -p * 3.5, -p * 20.0, p * 0.55, p * 10.6, rim);
  px(ctx, -p * 1.0, -p * 24.0, p * 0.7, p * 0.6, rim);
  px(ctx,  p * 0.7, -p * 24.0, p * 0.7, p * 0.6, rim);
  ctx.restore();
}

// ── Clamped Speech Bubble ──────────────────────────────────────────────────
function drawSpeechBubble(ctx, anchorX, anchorY, text, w, opts = {}) {
  const {
    bg = 'rgba(13, 15, 28, 0.92)',
    border = 'rgba(232, 141, 163, 0.68)',
    color = '#fffaf5',
    alpha = 1,
    fontSize = 12,
    tag = null,
  } = opts;
  if (alpha <= 0.02) return;

  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;

  const maxW = Math.min(w - 28, 255);
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const word of words) {
    const test = cur ? cur + ' ' + word : word;
    if (ctx.measureText(test).width > maxW - 24 && cur) {
      lines.push(cur);
      cur = word;
    } else {
      cur = test;
    }
  }
  if (cur) lines.push(cur);

  const lineH = fontSize + 6;
  const textW = Math.max(...lines.map((l) => ctx.measureText(l).width), 42);
  const bw = textW + 24;
  const bh = lines.length * lineH + 16 + (tag ? 14 : 0);

  const bx = clamp(anchorX - bw / 2, 12, w - bw - 12);
  const by = Math.max(138, anchorY - bh);

  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 12);
  ctx.fill();
  ctx.stroke();

  const tipX = clamp(anchorX, bx + 16, bx + bw - 16);
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(tipX - 6, by + bh - 1);
  ctx.lineTo(tipX + 6, by + bh - 1);
  ctx.lineTo(tipX, by + bh + 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.beginPath();
  ctx.moveTo(tipX - 6, by + bh);
  ctx.lineTo(tipX, by + bh + 8);
  ctx.lineTo(tipX + 6, by + bh);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let ty = by + 10 + lineH * 0.5;
  if (tag) {
    ctx.fillStyle = '#f7d586';
    ctx.font = `700 9.5px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText(tag, bx + bw / 2, by + 12);
    ty += 14;
    ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  }
  ctx.fillStyle = color;
  for (const line of lines) {
    ctx.fillText(line, bx + bw / 2, ty);
    ty += lineH;
  }
  ctx.restore();
}

function drawStars(ctx, stars, w, h, t, maxYFrac = 0.65, tint = '#ffffff') {
  for (const s of stars) {
    const sy = s.y * h * maxYFrac;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.0 + s.phase));
    ctx.fillStyle = tint;
    ctx.globalAlpha = tw * s.alpha;
    ctx.fillRect(Math.round(s.x * w), Math.round(sy), s.size, s.size);
  }
  ctx.globalAlpha = 1;
}

// ── Main Renderer ──────────────────────────────────────────────────────────
class StoryRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    this.stars = Array.from({ length: 70 }, (_, i) => ({
      x: hash(i * 19.1),
      y: hash(i * 37.7),
      size: i % 4 === 0 ? 3 : 2,
      alpha: 0.35 + hash(i * 53.3) * 0.65,
      phase: hash(i * 89.7) * 6.28,
    }));
    this.rain = Array.from({ length: 55 }, (_, i) => ({
      x: hash(i * 17.3),
      y: hash(i * 41.9),
      spd: 0.55 + hash(i * 67.1) * 0.55,
      len: 10 + hash(i * 83.7) * 12,
    }));
    this.smoke = Array.from({ length: 18 }, (_, i) => ({
      x: hash(i * 23.7),
      y: hash(i * 59.3),
      r: 18 + hash(i * 71.1) * 24,
      spd: 0.04 + hash(i * 97.3) * 0.05,
    }));
    this.lanterns = [];
    this.sparks = [];
    this.resize();
  }

  resize() {
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  launchWishLantern(x, y) {
    this.lanterns.push({
      x: x || this.w * (0.28 + Math.random() * 0.44),
      y: y || this.h * 0.72,
      vy: 36 + Math.random() * 26,
      phase: Math.random() * 6.28,
      scale: 0.85 + Math.random() * 0.45,
      life: 1.0,
    });
    // Plus a crisp golden/rose firework burst in the upper 2027 sky!
    const fx = x || this.w * (0.22 + Math.random() * 0.56);
    const fy = Math.min(y || this.h * 0.34, this.h * 0.45);
    const cols = ['#f7d586', '#ff9cb8', '#ffffff', '#8ce8ff', '#ffd166'];
    for (let i = 0; i < 24; i++) {
      const a = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.25;
      const spd = 55 + Math.random() * 140;
      this.sparks.push({
        x: fx,
        y: fy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        col: cols[i % cols.length],
        size: 2.5 + Math.random() * 2.5,
        life: 1.0,
        decay: 0.65 + Math.random() * 0.35,
      });
    }
  }

  updateFX(dt) {
    for (let i = this.lanterns.length - 1; i >= 0; i--) {
      const l = this.lanterns[i];
      l.y -= l.vy * dt;
      l.x += Math.sin(l.phase + l.y * 0.02) * 14 * dt;
      l.life -= 0.065 * dt;
      if (l.y < -40 || l.life <= 0) this.lanterns.splice(i, 1);
    }
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 85 * dt;
      s.vx *= 0.97;
      s.life -= s.decay * dt;
      if (s.life <= 0) this.sparks.splice(i, 1);
    }
  }

  drawFX() {
    const ctx = this.ctx;
    for (const l of this.lanterns) {
      ctx.save();
      ctx.globalAlpha = clamp(l.life, 0, 1);
      ctx.translate(l.x, l.y);
      ctx.scale(l.scale, l.scale);
      ctx.fillStyle = 'rgba(255, 212, 118, 0.25)';
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, -7, -10, 14, 18, '#f5b855');
      px(ctx, -5, -8, 10, 14, '#ffe699');
      px(ctx, -3, 6, 6, 4, '#fff8db');
      ctx.restore();
    }
    for (const s of this.sparks) {
      ctx.save();
      ctx.globalAlpha = clamp(s.life, 0, 1);
      ctx.fillStyle = s.col;
      ctx.fillRect(s.x, s.y, s.size, s.size);
      ctx.restore();
    }
  }

  render(state, dt) {
    this.updateFX(dt);
    const ctx = this.ctx;
    const w = this.w;
    const h = this.h;
    const t = state.sceneTime;
    const isMobile = w < 600;
    const s = isMobile ? clamp(w / 375, 0.92, 1.12) : clamp(Math.min(w, h) / 620, 1.08, 1.35);
    const groundY = isMobile ? h * 0.77 : h * 0.78;

    ctx.save();
    if (state.shake > 0.01) {
      ctx.translate((Math.random() - 0.5) * 14 * state.shake, (Math.random() - 0.5) * 12 * state.shake);
    }

    switch (state.sceneId) {
      case 'chase':
        this.drawChaseScene(ctx, w, h, groundY, s, t, isMobile);
        break;
      case 'silence':
        this.drawSilenceScene(ctx, w, h, groundY, s, t, isMobile);
        break;
      case 'betrayal_news':
        this.drawBetrayalNewsScene(ctx, w, h, groundY, s, t, isMobile);
        break;
      case 'breakup_news':
        this.drawBreakupNewsScene(ctx, w, h, groundY, s, t, isMobile);
        break;
      case 'bad_crowd':
        this.drawBadCrowdScene(ctx, w, h, groundY, s, t, isMobile);
        break;
      case 'wish2027':
        this.drawWish2027Scene(ctx, w, h, groundY, s, t, isMobile);
        break;
    }

    this.drawFX();
    ctx.restore();
  }

  // ── SCENE 1: Nako Peşinden Koşuyor, Clara Hiç Yüz Vermiyor ───────────────
  drawChaseScene(ctx, w, h, groundY, s, t, isMobile) {
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, '#0a0d1c');
    sky.addColorStop(0.6, '#171c36');
    sky.addColorStop(1, '#26284a');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    drawStars(ctx, this.stars, w, h, t, 0.48, '#d4e2ff');

    // Moody city streetlights
    for (let i = 0; i < 3; i++) {
      const lx = w * (0.18 + i * 0.32);
      px(ctx, lx - 2, groundY - 125, 4, 125, '#1d2238');
      px(ctx, lx - 10, groundY - 128, 20, 4, '#2d3554');
      ctx.fillStyle = 'rgba(132, 214, 255, 0.14)';
      ctx.beginPath();
      ctx.moveTo(lx - 8, groundY - 124);
      ctx.lineTo(lx + 8, groundY - 124);
      ctx.lineTo(lx + 42, groundY);
      ctx.lineTo(lx - 42, groundY);
      ctx.closePath();
      ctx.fill();
    }

    // Wet neon street
    ctx.fillStyle = '#121526';
    ctx.fillRect(0, groundY, w, h - groundY);
    px(ctx, 0, groundY, w, 3, 'rgba(132, 214, 255, 0.3)');

    // Light evening rain
    ctx.strokeStyle = 'rgba(165, 205, 255, 0.28)';
    ctx.lineWidth = 1.1;
    for (const r of this.rain) {
      const rx = ((r.x - t * 0.06) % 1 + 1) % 1 * w;
      const ry = ((r.y + t * r.spd) % 1) * groundY;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 3, ry + r.len);
      ctx.stroke();
    }

    // Nako chasing eagerly from the left; Clara walking coldly ahead on the right!
    const chaseP = smoothstep(0, 2.2, t);
    const gap = isMobile ? Math.min(w * 0.26, 94) : Math.min(w * 0.19, 155);
    const nakoX = lerp(w * 0.14, w * 0.5 - gap * 0.9, chaseP);
    const claraX = lerp(w * 0.58, w * 0.5 + gap * 0.95, chaseP);

    drawNako(ctx, nakoX, groundY, s, t, { facing: 1, running: chaseP < 0.95, reaching: chaseP >= 0.95 });
    drawClara(ctx, claraX, groundY, s, t, { facing: 1, walking: chaseP < 0.95, cold: chaseP >= 0.95, holdingPhone: t > 4.2 });

    const fSize = isMobile ? 11 : 12;
    const by = groundY - 96 * s;
    if (t >= 1.2 && t < 4.5) {
      drawSpeechBubble(ctx, nakoX, by, 'Clara bekle! Bir dakika konuşalım lütfen…', w, {
        alpha: smoothstep(1.2, 1.5, t),
        border: 'rgba(132, 214, 255, 0.78)',
        fontSize: fSize,
      });
    } else if (t >= 4.5 && t < 7.5) {
      drawSpeechBubble(ctx, claraX, by, '… Boşver Nako, işim var.', w, {
        alpha: smoothstep(4.5, 4.8, t),
        border: 'rgba(232, 141, 163, 0.72)',
        fontSize: fSize,
      });
    } else if (t >= 7.5) {
      drawSpeechBubble(ctx, nakoX, by, 'Hiç mi yüz vermeyeceksin ya…', w, {
        alpha: smoothstep(7.5, 7.9, t),
        border: 'rgba(132, 214, 255, 0.65)',
        fontSize: fSize,
      });
    }
  }

  // ── SCENE 2: Konuşma Kesiliyor & Clara Arada Aklına Geliyor ──────────────
  drawSilenceScene(ctx, w, h, groundY, s, t, isMobile) {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#070a17');
    sky.addColorStop(0.6, '#131933');
    sky.addColorStop(1, '#1d223e');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    drawStars(ctx, this.stars, w, h, t, 0.68, '#ffe9c4');

    // Crescent moon
    ctx.fillStyle = '#fff0c4';
    ctx.beginPath();
    ctx.arc(w * 0.18, h * 0.28, isMobile ? 20 : 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0c1124';
    ctx.beginPath();
    ctx.arc(w * 0.18 + 8, h * 0.28 - 4, isMobile ? 17 : 22, 0, Math.PI * 2);
    ctx.fill();

    // Balcony railing / quiet night terrace
    ctx.fillStyle = '#101324';
    ctx.fillRect(0, groundY, w, h - groundY);
    px(ctx, 0, groundY - 34, w, 3, '#2b3252');
    for (let rx = 20; rx < w; rx += 36) {
      px(ctx, rx, groundY - 34, 3, 34, '#202640');
    }

    // Nako standing quietly on the left looking toward the moonlit sky
    const nakoX = isMobile ? w * 0.28 : w * 0.34;
    drawNako(ctx, nakoX, groundY, s, t, { facing: 1, sad: true, holdingPhone: true });

    // Floating translucent memory thought-cloud on the right with Clara's glowing portrait!
    const memAlpha = smoothstep(1.2, 2.4, t) * (0.78 + 0.22 * Math.sin(t * 2.0));
    const memX = isMobile ? w * 0.7 : w * 0.66;
    const memY = groundY - (isMobile ? 96 : 112) + Math.sin(t * 1.8) * 6;
    if (memAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = memAlpha;
      // Thought trail dots
      ctx.fillStyle = 'rgba(232, 141, 163, 0.5)';
      ctx.beginPath();
      ctx.arc(lerp(nakoX + 32, memX - 50, 0.35), groundY - 68, 4, 0, Math.PI * 2);
      ctx.arc(lerp(nakoX + 32, memX - 50, 0.65), groundY - 82, 6, 0, Math.PI * 2);
      ctx.fill();

      // Soft dreamy memory orb
      const og = ctx.createRadialGradient(memX, memY - 26, 8, memX, memY - 26, 66);
      og.addColorStop(0, 'rgba(232, 141, 163, 0.28)');
      og.addColorStop(1, 'rgba(232, 141, 163, 0)');
      ctx.fillStyle = og;
      ctx.beginPath();
      ctx.arc(memX, memY - 26, 66, 0, Math.PI * 2);
      ctx.fill();

      drawClara(ctx, memX, memY + 14, s * 0.9, t, { facing: -1, mirage: true, alpha: 0.9 });
      ctx.restore();
    }

    // Quiet status badge
    ctx.save();
    ctx.fillStyle = 'rgba(13, 16, 30, 0.8)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.roundRect(w * 0.5 - 92, groundY - (isMobile ? 168 : 190), 184, 26, 13);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9da8c4';
    ctx.font = '600 10.5px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('konuşma kesildi · sessiz günler', w * 0.5, groundY - (isMobile ? 155 : 177));
    ctx.restore();

    const fSize = isMobile ? 11 : 12;
    if (t >= 2.0) {
      drawSpeechBubble(ctx, nakoX, groundY - 98 * s, 'Konuşmuyoruz ama… yine aklıma düştün Clara.', w, {
        alpha: smoothstep(2.0, 2.5, t),
        border: 'rgba(232, 141, 163, 0.72)',
        fontSize: fSize,
      });
    }
  }

  // ── SCENE 3: Gunsio Haberi Veriyor (Başka Sevgili) & Nako Beddua Ediyor ──
  drawBetrayalNewsScene(ctx, w, h, groundY, s, t, isMobile) {
    const rage = t >= 3.4;
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, rage ? '#1c0814' : '#0b0e1e');
    sky.addColorStop(0.55, rage ? '#3e1024' : '#1b1d38');
    sky.addColorStop(1, rage ? '#290c1a' : '#2a2240');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Dramatic purple-crimson lightning bolt when Nako casts his beddua!
    if (t >= 5.2 && Math.sin(t * 14) > 0.25) {
      ctx.save();
      ctx.strokeStyle = '#ff6384';
      ctx.lineWidth = 5;
      const lx = w * 0.34;
      ctx.beginPath();
      ctx.moveTo(lx + 24, 0);
      ctx.lineTo(lx - 12, groundY * 0.35);
      ctx.lineTo(lx + 14, groundY * 0.52);
      ctx.lineTo(lx - 8, groundY * 0.74);
      ctx.stroke();
      ctx.strokeStyle = '#fff5cc';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // Top-right translucent memory vignette: Clara with her new shadowed boyfriend!
    const vigX = isMobile ? w * 0.72 : w * 0.76;
    const vigY = groundY - (isMobile ? 128 : 146);
    ctx.save();
    ctx.fillStyle = 'rgba(20, 14, 28, 0.72)';
    ctx.strokeStyle = 'rgba(255, 71, 99, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(vigX - 66, vigY - 62, 132, 74, 14);
    ctx.fill();
    ctx.stroke();
    drawClara(ctx, vigX - 18, vigY + 6, s * 0.55, t, { facing: 1, mirage: true, alpha: 0.92 });
    drawShadowPerson(ctx, vigX + 20, vigY + 6, s * 0.55, t, '#181426', '#ff577f');
    ctx.fillStyle = '#ff6b8b';
    ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('yeni sevgili 💔', vigX, vigY - 48);
    ctx.restore();

    ctx.fillStyle = '#151020';
    ctx.fillRect(0, groundY, w, h - groundY);
    px(ctx, 0, groundY, w, 3, rage ? 'rgba(255, 71, 99, 0.45)' : 'rgba(126, 240, 192, 0.3)');

    const gap = isMobile ? Math.min(w * 0.22, 82) : Math.min(w * 0.16, 132);
    const nakoX = w * 0.5 - gap;
    const gunsioX = w * 0.5 + gap;

    drawNako(ctx, nakoX, groundY, s, t, {
      facing: 1,
      angry: t >= 3.4 && t < 5.2,
      cursing: t >= 5.2,
    });
    drawGunsio(ctx, gunsioX, groundY, s, t, { facing: -1, holdingPhone: true });

    const fSize = isMobile ? 11 : 12;
    const by = groundY - 98 * s;
    if (t < 3.4) {
      drawSpeechBubble(ctx, gunsioX, by, 'Nako haberin var mı? Clara başka sevgili yapmış…', w, {
        alpha: smoothstep(0.3, 0.6, t),
        border: 'rgba(126, 240, 192, 0.85)',
        tag: 'GUNSİO',
        fontSize: fSize,
      });
    } else if (t < 5.2) {
      drawSpeechBubble(ctx, nakoX, by, 'NE?! O kadar peşinden koştum, başkasına mı gitmiş?! 😤', w, {
        border: 'rgba(255, 71, 99, 0.92)',
        tag: 'NAKO',
        fontSize: fSize,
      });
    } else {
      drawSpeechBubble(ctx, nakoX, by - 14, 'İnşallah tez zamanda ayrılırsınız!! ⚡😤', w, {
        border: 'rgba(255, 71, 99, 0.98)',
        tag: 'BEDDUA MODU ⚡',
        fontSize: fSize,
      });
    }
  }

  // ── SCENE 4: Gunsio Koşarak Geliyor: "Clara Ayrıldı!" ────────────────────
  drawBreakupNewsScene(ctx, w, h, groundY, s, t, isMobile) {
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, '#0a1228');
    sky.addColorStop(0.55, '#192a4f');
    sky.addColorStop(1, '#2f4570');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    drawStars(ctx, this.stars, w, h, t, 0.62, '#fff5cc');

    // Fading broken-heart neon icon in the sky (beddua worked!)
    ctx.save();
    ctx.globalAlpha = 0.65 + 0.2 * Math.sin(t * 3.5);
    ctx.font = `${isMobile ? 28 : 34}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('💔', w * 0.5, groundY - (isMobile ? 142 : 168));
    ctx.restore();

    ctx.fillStyle = '#141b30';
    ctx.fillRect(0, groundY, w, h - groundY);
    px(ctx, 0, groundY, w, 3, 'rgba(247, 213, 134, 0.35)');

    const gap = isMobile ? Math.min(w * 0.22, 82) : Math.min(w * 0.16, 132);
    const runP = smoothstep(0, 1.3, t);
    const nakoX = w * 0.5 - gap;
    const gunsioX = lerp(w * 0.88, w * 0.5 + gap, runP);

    drawNako(ctx, nakoX, groundY, s, t, {
      facing: 1,
      hopeful: t >= 3.2,
      holdingPhone: t >= 3.4,
    });
    drawGunsio(ctx, gunsioX, groundY, s, t, {
      facing: -1,
      running: runP < 0.95,
      excited: runP >= 0.95 && t < 3.4,
      holdingPhone: true,
    });

    const fSize = isMobile ? 11 : 12;
    const by = groundY - 98 * s;
    if (t >= 1.1 && t < 4.0) {
      drawSpeechBubble(ctx, gunsioX, by, 'Nako!! Bedduan tuttu herhalde — Clara ayrılmış! 📱', w, {
        alpha: smoothstep(1.1, 1.4, t),
        border: 'rgba(126, 240, 192, 0.9)',
        tag: 'GUNSİO',
        fontSize: fSize,
      });
    } else if (t >= 4.0) {
      drawSpeechBubble(ctx, nakoX, by, 'Ciddi misin?! Tamam… şimdi bir yazayım ona ✨', w, {
        alpha: smoothstep(4.0, 4.4, t),
        border: 'rgba(247, 213, 134, 0.9)',
        tag: 'NAKO · MESAJ YAZIYOR',
        fontSize: fSize,
      });
    }
  }

  // ── SCENE 5: Kötü Ortamları Görüp Yazmaktan Vazgeçiyor ───────────────────
  drawBadCrowdScene(ctx, w, h, groundY, s, t, isMobile) {
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, '#0a0812');
    sky.addColorStop(0.55, '#1b1024');
    sky.addColorStop(1, '#29152a');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Toxic flickering neon haze on the right side (sketchy club/environment!)
    const rightX = isMobile ? w * 0.74 : w * 0.72;
    const flick = 0.65 + 0.35 * Math.sin(t * 11.0);
    const haz = ctx.createRadialGradient(rightX, groundY - 55, 10, rightX, groundY - 55, isMobile ? 110 : 155);
    haz.addColorStop(0, `rgba(210, 45, 120, ${0.28 * flick})`);
    haz.addColorStop(0.55, `rgba(80, 190, 95, ${0.14 * flick})`);
    haz.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = haz;
    ctx.fillRect(0, 0, w, groundY);

    // Drifting dark smoke puffs on the sketchy right side
    for (const sm of this.smoke) {
      const sx = rightX + (sm.x - 0.5) * (isMobile ? 140 : 210);
      const sy = groundY - 15 - ((sm.y + t * sm.spd) % 1) * 140;
      ctx.fillStyle = 'rgba(130, 105, 145, 0.14)';
      ctx.beginPath();
      ctx.arc(sx, sy, sm.r * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Flickering warning neon tag over the sketchy crowd
    ctx.save();
    ctx.globalAlpha = 0.55 + 0.45 * flick;
    ctx.fillStyle = '#ff4f79';
    ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚠ KÖTÜ ORTAMLAR', rightX, groundY - (isMobile ? 116 : 132));
    ctx.restore();

    ctx.fillStyle = '#140f1c';
    ctx.fillRect(0, groundY, w, h - groundY);
    px(ctx, 0, groundY, w, 3, 'rgba(255, 79, 121, 0.32)');

    // Sketchy shadowy crowd surrounding Clara on the right
    drawShadowPerson(ctx, rightX - 36 * s, groundY, s * 0.94, t, '#14101f', '#82e87a');
    drawShadowPerson(ctx, rightX + 34 * s, groundY, s * 0.96, t, '#120e1c', '#ff4f8b');
    drawClara(ctx, rightX, groundY, s * 0.95, t, { facing: -1, cold: true });

    // Nako on the left: sees the crowd -> deletes draft message -> turns & walks away!
    const walkAwayP = smoothstep(4.6, 8.2, t);
    const nakoStartX = isMobile ? w * 0.25 : w * 0.3;
    const nakoX = lerp(nakoStartX, w * 0.11, walkAwayP);
    const turningAway = t >= 4.6;

    drawNako(ctx, nakoX, groundY, s, t, {
      facing: turningAway ? -1 : 1,
      walking: turningAway && walkAwayP < 0.96,
      sad: true,
      holdingPhone: !turningAway,
    });

    // "Mesaj silindi ✕" toast right when he decides to walk away
    if (t >= 3.8 && t < 5.8) {
      const a = smoothstep(3.8, 4.1, t) * (1 - smoothstep(5.3, 5.8, t));
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = 'rgba(255, 71, 99, 0.9)';
      ctx.beginPath();
      ctx.roundRect(nakoX - 58, groundY - 118 * s, 116, 24, 12);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Mesaj silindi ✕', nakoX, groundY - 118 * s + 12);
      ctx.restore();
    }

    const fSize = isMobile ? 11 : 12;
    const by = groundY - 98 * s;
    if (t < 3.8) {
      drawSpeechBubble(ctx, nakoX, by, 'Bir saniye… bu takıldığı ortamlar ne böyle?', w, {
        alpha: smoothstep(0.4, 0.8, t),
        border: 'rgba(255, 90, 120, 0.8)',
        fontSize: fSize,
      });
    } else {
      drawSpeechBubble(ctx, nakoX, by, 'Boşver… yazmıyorum. Vazgeçtim.', w, {
        alpha: smoothstep(4.2, 4.6, t),
        border: 'rgba(157, 168, 196, 0.75)',
        fontSize: fSize,
      });
    }
  }

  // ── SCENE 6: 2027 Dileği — "Clara'yla Sadece Bir Kere Denemek" ───────────
  drawWish2027Scene(ctx, w, h, groundY, s, t, isMobile) {
    // Rich midnight-to-gold New Year's 2027 sky!
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#070b1e');
    sky.addColorStop(0.45, '#171f45');
    sky.addColorStop(0.78, '#382a54');
    sky.addColorStop(1, '#1a162b');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    drawStars(ctx, this.stars, w, h, t, 0.72, '#fff5d1');

    // Radiant giant "2 0 2 7" emblem shining in the New Year's night sky!
    const yearY = isMobile ? h * 0.34 : h * 0.35;
    const glowPulse = 0.82 + 0.18 * Math.sin(t * 2.4);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${isMobile ? 48 : 68}px "Cinzel", "Playfair Display", Georgia, serif`;
    ctx.fillStyle = `rgba(247, 213, 134, ${0.14 * glowPulse})`;
    ctx.fillText('2 0 2 7', w * 0.5, yearY + 2);
    ctx.fillStyle = '#fff3cc';
    ctx.fillText('2 0 2 7', w * 0.5, yearY);

    ctx.font = `italic 600 ${isMobile ? 14 : 18}px "Playfair Display", Georgia, serif`;
    ctx.fillStyle = '#f2b8c6';
    ctx.fillText('✦ Tek Bir Şans · Clara & Nako ✦', w * 0.5, yearY + (isMobile ? 34 : 44));
    ctx.restore();

    // Horizon city lights & shimmering water reflection
    ctx.fillStyle = '#0e1326';
    ctx.fillRect(0, groundY, w, h - groundY);
    px(ctx, 0, groundY, w, 3, 'rgba(247, 213, 134, 0.48)');

    // Gentle golden snow / stardust drifting down
    for (let i = 0; i < 24; i++) {
      const fx = ((hash(i * 19.3) + t * 0.015) % 1) * w;
      const fy = ((hash(i * 43.7) + t * (0.03 + hash(i * 11) * 0.03)) % 1) * groundY;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 232, 165, 0.65)' : 'rgba(242, 184, 198, 0.55)';
      ctx.fillRect(fx, fy, 3, 3);
    }

    // Nako on the left gazing warmly toward Clara's soft starry mirage on the right!
    const gap = isMobile ? Math.min(w * 0.23, 84) : Math.min(w * 0.16, 134);
    const nakoX = w * 0.5 - gap;
    const claraX = w * 0.5 + gap;

    drawNako(ctx, nakoX, groundY, s * 1.04, t, { facing: 1, hopeful: true });

    // Soft golden-rose starry halo around Clara's 2027 mirage
    const cg = ctx.createRadialGradient(claraX, groundY - 40 * s, 8, claraX, groundY - 40 * s, 72 * s);
    cg.addColorStop(0, 'rgba(247, 213, 134, 0.22)');
    cg.addColorStop(0.6, 'rgba(232, 141, 163, 0.12)');
    cg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(claraX, groundY - 40 * s, 72 * s, 0, Math.PI * 2);
    ctx.fill();

    drawClara(ctx, claraX, groundY, s * 1.04, t, {
      facing: -1,
      smiling: true,
      mirage: true,
      alpha: 0.85 + 0.12 * Math.sin(t * 2.0),
    });

    // Subtle glowing star bridge between Nako & Clara
    for (let i = 0; i < 5; i++) {
      const u = (i + 1) / 6;
      const bx = lerp(nakoX + 20, claraX - 20, u);
      const by = groundY - 46 * s - Math.sin(u * Math.PI) * 14 + Math.sin(t * 3 + i) * 3;
      ctx.fillStyle = i % 2 === 0 ? '#f7d586' : '#f2b8c6';
      ctx.globalAlpha = 0.55 + 0.35 * Math.sin(t * 3.5 + i);
      ctx.fillRect(bx, by, 3, 3);
    }
    ctx.globalAlpha = 1;

    const fSize = isMobile ? 11 : 12.2;
    const by = groundY - 98 * s;
    const beat = Math.floor(t / 4.2) % 2;
    if (beat === 0) {
      drawSpeechBubble(ctx, nakoX, by, '2027\'de tek istediğim şey… Clara\'yla bir kere denemek.', w, {
        border: 'rgba(247, 213, 134, 0.9)',
        tag: '2027 DİLEĞİ ✦',
        fontSize: fSize,
      });
    } else {
      drawSpeechBubble(ctx, w * 0.5, by - 4, 'Belki 2027 her şeyi değiştirir… sadece bir şans ✦', w, {
        border: 'rgba(232, 141, 163, 0.9)',
        fontSize: fSize,
      });
    }
  }
}
