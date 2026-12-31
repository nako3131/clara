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

// ── GUNSIO (Red-Haired Girl Informant — Vibrant Crimson-Ginger Long Hair + Chic Dark Jacket + Phone) ──
function drawGunsio(ctx, x, y, scale, t, opts = {}) {
  const { facing = 1, walking = false, running = false, holdingPhone = true, excited = false } = opts;

  ctx.save();
  ctx.translate(x, y);
  const p = 2.6 * scale;
  const dir = facing;

  const spd = running ? 11 : 6.4;
  const bob = (walking || running)
    ? Math.abs(Math.sin(t * spd)) * -p * 1.05
    : excited
      ? Math.abs(Math.sin(t * 7.5)) * -p * 0.8
      : Math.sin(t * 2.1 + 1.4) * p * 0.22;
  const stride = (walking || running) ? Math.sin(t * spd) * p * 2.6 : 0;
  const hairSway = Math.sin(t * 3.1 + 0.5) * p * 1.05;

  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 0, p * 5.4, p * 1.35, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(0, bob);
  ctx.scale(dir, 1);

  // Flowing long vibrant RED / CRIMSON-GINGER hair back layer!
  px(ctx, -p * 4.8 - hairSway * 0.5, -p * 24.8, p * 4.2, p * 14.8, '#8f171b');
  px(ctx, -p * 5.6 - hairSway * 0.8, -p * 19.6, p * 2.6, p * 11.2, '#b82524');
  // Bright copper-crimson highlights in her red hair
  px(ctx, -p * 4.0 - hairSway * 0.55, -p * 23.0, p * 1.1, p * 11.0, '#de4633');
  px(ctx, -p * 4.9 - hairSway * 0.75, -p * 17.8, p * 0.85, p * 7.4, '#f06746');

  // Legs & dark boots
  px(ctx, -p * 1.9 + stride * 0.5, -p * 8.4, p * 1.6, p * 7.6, '#f6d5c4');
  px(ctx,  p * 0.5 - stride * 0.5, -p * 8.4, p * 1.6, p * 7.6, '#e8c4b0');
  px(ctx, -p * 2.0 + stride * 0.5, -p * 1.5, p * 2.3, p * 1.5, '#19141d');
  px(ctx,  p * 0.4 - stride * 0.5, -p * 1.5, p * 2.3, p * 1.5, '#221a26');

  // Stylish dark-emerald cropped jacket + black skirt (complements her red hair beautifully!)
  px(ctx, -p * 3.0, -p * 19.0, p * 6.0, p * 6.8, '#1a3836');
  px(ctx, -p * 3.9, -p * 12.6, p * 7.8, p * 5.2, '#171721');
  px(ctx, -p * 3.0, -p * 13.0, p * 6.0, p * 0.85, '#c9382e'); // matching crimson belt accent
  px(ctx, -p * 1.2, -p * 18.4, p * 2.6, p * 5.4, '#244d49');

  // Arm holding glowing phone
  if (holdingPhone) {
    px(ctx, p * 1.5, -p * 17.6, p * 4.4, p * 1.6, '#244d49');
    px(ctx, p * 5.5, -p * 17.8, p * 1.3, p * 1.4, '#f8d9c8');
    px(ctx, p * 6.2, -p * 20.4, p * 1.7, p * 3.0, '#161d2e');
    px(ctx, p * 6.4, -p * 20.0, p * 1.3, p * 2.2, '#7ef0c0');
  } else {
    px(ctx, -p * 1.0, -p * 17.8, p * 1.6, p * 6.4, '#244d49');
  }

  // Neck & Head
  px(ctx, -p * 0.9, -p * 20.6, p * 1.8, p * 1.8, '#ecc4b0');
  const headY = -p * 25.8;
  px(ctx, -p * 2.4, headY, p * 5.0, p * 5.4, '#fae0d0');
  px(ctx, -p * 2.2, headY + p * 4.4, p * 4.6, p * 0.95, '#ecc4b0');
  // Soft rosy blush
  px(ctx, p * 0.3, headY + p * 3.1, p * 1.4, p * 0.8, 'rgba(255, 128, 148, 0.45)');

  // Vibrant RED hair crown, side-swept bangs & face-framing lock
  px(ctx, -p * 3.3, headY - p * 1.6, p * 6.5, p * 2.4, '#a61c20');
  px(ctx, -p * 2.0, headY - p * 1.4, p * 4.0, p * 1.2, '#d93829');
  px(ctx,  p * 0.4, headY - p * 0.8, p * 1.9, p * 1.1, '#ef6042');
  px(ctx, -p * 2.7, headY + p * 0.4, p * 1.6, p * 6.2, '#b82524');
  px(ctx, -p * 2.2, headY + p * 0.9, p * 0.75, p * 5.0, '#e35136');

  // Expressive eye with dark lashes & bright sparkle
  px(ctx, p * 0.35, headY + p * 1.95, p * 1.6, p * 0.45, '#191016');
  px(ctx, p * 0.75, headY + p * 2.25, p * 0.95, p * 0.9, '#2b4f3a'); // green-hazel eyes!
  px(ctx, p * 1.1,  headY + p * 2.35, p * 0.35, p * 0.35, '#ffffff');

  // Soft coral-rose lips
  px(ctx, p * 0.8, headY + p * 4.0, p * 1.35, p * 0.65, '#d65a6e');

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
    this.flowerData = this.createFlowerSceneData();
    this.resize();
  }

  createFlowerSceneData() {
    // 90+ languages "i love you" phrases for the 3D Heart Cloud (exact slovami.uz Reel!)
    const phrases = [
      'i love you', 'seni seviyorum', 'seni sevaman', 'te quiero', 'je t\'aime', 'ich liebe dich',
      '愛してる', '사랑해', 'я люблю тебя', 'ti amo', 'eu te amo', 'nakupenda', 'szeretlek',
      'miluji tě', 'jag älskar dig', 'ik hou van jou', 'mahal kita', 'أحبك', 'σ\' αγαπώ',
      'te iubesc', 'kocham cię', 'rakastan sinua', 'anh yêu em', 'ฉันรักคุณ', 'wo ai ni',
      't\'estimo', 'volim te', 'te sakam', 'ma armastan sind', 'es tevi mīlu', 'aš tave myliu',
      'ég elska þig', 'tá grá agam duit', 'aloha wau iā ʻoe', 'jeg elsker deg', 'jeg elsker dig',
      'lubię cię', 'obicham te', 'я тебе кохаю', 'მიყვარხარ', 'սիրում եմ քեզ', 'mən səni sevirəm',
      'мен сені жақсы көремін', 'men seni süyöm', 'دوستت دارم', 'אני אוהב אותך', 'मैं तुमसे प्यार करता हूँ',
      'আমি তোমায় ভালোবাসি', 'நான் உன்னை காதலிக்கிறேன்', 'aku cinta kamu', 'saya sayang awak',
      'te dua', 'ljubim te', 'ľúbim ťa', 'te amo', 'mi amas vin', 'ti voglio bene',
      'maite zaitut', 'quérote', 't\'aim', 'ngiyakuthanda', 'ke a go rata', 'ina son ki',
      'mo nifẹ rẹ', 'ahuru m gi n\'anya', 'ek is lief vir jou', 'rwy\'n dy garu di', 'tha gaol agam ort',
      'ech hunn dech gär', 'ik hâld fan dy', 'i luv u', 'ti amo tanto', 'je t\'adore',
      'seni çok seviyorum', 'te quiero mucho', 'я люблю', '사랑해요', '大好き', '我爱你',
    ];

    // Volumetric 3D heart point cloud for the phrases
    const heartWords = [];
    for (let i = 0; i < 82; i++) {
      const u = (i / 82) * Math.PI * 2 + (hash(i * 17.3) - 0.5) * 0.25;
      const shell = 0.26 + Math.pow(hash(i * 41.7), 0.65) * 0.78;
      const hx = 16 * Math.pow(Math.sin(u), 3) * shell;
      const hy = -(13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) * shell;
      // Volumetric thickness greatest near center, tapering to 0 at edges
      const maxZ = (1 - shell * 0.62) * 8.5;
      const hz = (hash(i * 73.1) - 0.5) * 2 * maxZ;
      heartWords.push({
        text: phrases[i % phrases.length],
        x: hx * 7.8,
        y: hy * 7.8,
        z: hz * 7.8,
        shell,
        size: 8.5 + (1 - shell) * 4.5 + hash(i * 29.9) * 2.5,
        phase: hash(i * 97.1) * 6.28,
      });
    }

    // 6 concentric tiers of overlapping faceted wireframe rose petals (matches final_step_103.png!)
    const tiers = [
      { count: 5,  openMax: 0.22, len: 34,  wid: 24,  delay: 0.00, yOff: -12, pink: '#ff42a8', rim: '#ffe3f3' },
      { count: 6,  openMax: 0.42, len: 52,  wid: 36,  delay: 0.14, yOff: -8,  pink: '#ff2b95', rim: '#ffd9ef' },
      { count: 7,  openMax: 0.64, len: 74,  wid: 50,  delay: 0.28, yOff: -2,  pink: '#f5218a', rim: '#ffd6ee' },
      { count: 8,  openMax: 0.85, len: 98,  wid: 62,  delay: 0.44, yOff:  4,  pink: '#e81b80', rim: '#ffcee8' },
      { count: 9,  openMax: 1.05, len: 120, wid: 74,  delay: 0.60, yOff: 10,  pink: '#d41774', rim: '#ffc4e4' },
      { count: 10, openMax: 1.24, len: 140, wid: 82,  delay: 0.76, yOff: 16,  pink: '#b81265', rim: '#ffb8de' },
    ];
    const petals = [];
    tiers.forEach((tier, ti) => {
      for (let i = 0; i < tier.count; i++) {
        const angle = (i / tier.count) * Math.PI * 2 + ti * 0.52 + (hash(ti * 31 + i * 7) - 0.5) * 0.16;
        // Polygonal scalloped rim offsets so every petal has crisp faceted notches like the Reel!
        const notches = [];
        for (let k = 0; k <= 7; k++) {
          const edge = Math.abs(k / 7 - 0.5) * 2; // 0 at center, 1 at sides
          const cup = 1 - edge * edge * 0.22;
          const jag = (hash(ti * 101 + i * 19 + k * 13) - 0.5) * 0.14;
          notches.push(cup + jag);
        }
        petals.push({
          ti,
          angle,
          openMax: tier.openMax,
          len: tier.len * (0.94 + hash(ti * 43 + i * 11) * 0.12),
          wid: tier.wid * (0.92 + hash(ti * 61 + i * 17) * 0.16),
          delay: tier.delay + (i / tier.count) * 0.14,
          yOff: tier.yOff,
          pink: tier.pink,
          rim: tier.rim,
          notches,
          twist: (hash(ti * 71 + i * 23) - 0.5) * 0.18,
        });
      }
    });

    // Sparse 4-point cross stars & dust specks for pure-black space canvas
    const crossStars = Array.from({ length: 46 }, (_, i) => ({
      x: hash(i * 23.9),
      y: hash(i * 59.1),
      isCross: i % 3 === 0,
      size: i % 3 === 0 ? 4 + hash(i * 83.7) * 5.5 : 1.2 + hash(i * 41.3) * 1.4,
      phase: hash(i * 97.3) * 6.28,
    }));

    // Exact 24-line bottom-left typing code from the slovami.uz Reel!
    const codeLines = [
      { n: 1,  t: 0.2,  tokens: [['// i love you, in every language', '#7a7e8f']] },
      { n: 2,  t: 0.55, tokens: [['const ', '#f47296'], ['words = {', '#e2e6f0']] },
      { n: 3,  t: 0.85, tokens: [['  en', '#82c4d6'], [': ', '#c2c8d6'], ['"i love you"', '#f5c28b'], [',', '#c2c8d6']] },
      { n: 4,  t: 1.15, tokens: [['  tr', '#82c4d6'], [': ', '#c2c8d6'], ['"seni seviyorum"', '#f5c28b'], [',', '#c2c8d6']] },
      { n: 5,  t: 1.45, tokens: [['  fr', '#82c4d6'], [': ', '#c2c8d6'], ['"je t\'aime"', '#f5c28b'], [',', '#c2c8d6']] },
      { n: 6,  t: 1.75, tokens: [['  ja', '#82c4d6'], [': ', '#c2c8d6'], ['"愛してる"', '#f5c28b'], [',', '#c2c8d6']] },
      { n: 7,  t: 2.05, tokens: [['  ar', '#82c4d6'], [': ', '#c2c8d6'], ['"أحبك"', '#f5c28b'], [',', '#c2c8d6']] },
      { n: 8,  t: 2.35, tokens: [['  // and 90 more', '#7a7e8f']] },
      { n: 9,  t: 2.6,  tokens: [['}', '#e2e6f0']] },
      { n: 10, t: 2.75, tokens: [['', '#e2e6f0']] },
      { n: 11, t: 2.85, tokens: [['const ', '#f47296'], ['heart = ', '#e2e6f0'], ['new ', '#f47296'], ['Heart(words)', '#e2e6f0']] },
      { n: 12, t: 3.15, tokens: [['heart.turn(', '#e2e6f0'], ['360', '#f5c28b'], [')', '#e2e6f0']] },
      { n: 13, t: 4.3,  tokens: [['heart.beat()', '#e2e6f0']] },
      { n: 14, t: 4.8,  tokens: [['', '#e2e6f0']] },
      { n: 15, t: 4.95, tokens: [['// she likes flowers', '#7a7e8f']] },
      { n: 16, t: 5.2,  tokens: [['const ', '#f47296'], ['flower = heart.fold()', '#e2e6f0']] },
      { n: 17, t: 5.8,  tokens: [['flower.stem.grow()', '#e2e6f0']] },
      { n: 18, t: 6.9,  tokens: [['flower.bloom()', '#e2e6f0']] },
      { n: 19, t: 7.3,  tokens: [['', '#e2e6f0']] },
      { n: 20, t: 7.45, tokens: [['for ', '#f47296'], ['(', '#e2e6f0'], ['const ', '#f47296'], ['petal ', '#e2e6f0'], ['of ', '#f47296'], ['flower) {', '#e2e6f0']] },
      { n: 21, t: 7.9,  tokens: [['  petal.open(', '#e2e6f0'], ['"slowly"', '#f5c28b'], [')', '#e2e6f0']] },
      { n: 22, t: 8.45, tokens: [['}', '#e2e6f0']] },
      { n: 23, t: 9.4,  tokens: [['', '#e2e6f0']] },
      { n: 24, t: 9.7,  tokens: [['send(flower, clara)', '#e2e6f0']] },
    ];

    return { heartWords, petals, crossStars, codeLines };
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
      case 'flower':
        this.drawFlowerScene(ctx, w, h, t, isMobile);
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

  // ── SCENE 7: EXACT slovami.uz (DhiIZJ1Tbmg) Wireframe Heart -> Hatched Neon-Pink Rose Finale ──
  drawFlowerScene(ctx, w, h, t, isMobile) {
    const fd = this.flowerData;

    // 1) Pure black #000000 canvas + subtle radial crimson/magenta ambient aura
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const roseY = isMobile ? h * 0.37 : h * 0.39;
    const unit = isMobile ? Math.min(w / 370, h / 720) : Math.min(w / 620, h / 740);

    // Subtle soft radial magenta glow behind the heart / rose core
    const glowCenterY = t < 5.0 ? h * 0.44 : roseY;
    const aura = ctx.createRadialGradient(cx, glowCenterY, 8, cx, glowCenterY, 210 * unit);
    aura.addColorStop(0, 'rgba(255, 36, 138, 0.24)');
    aura.addColorStop(0.5, 'rgba(165, 16, 86, 0.08)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    // 2) Sparse twinkling 4-point white cross stars (+) & pinpoint dust specks
    for (const st of fd.crossStars) {
      const sx = st.x * w;
      const sy = st.y * h;
      const tw = 0.28 + 0.72 * Math.abs(Math.sin(t * 1.6 + st.phase));
      ctx.globalAlpha = tw;
      if (st.isCross) {
        const r = st.size * (0.75 + 0.25 * tw);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(sx - r, sy);
        ctx.lineTo(sx + r, sy);
        ctx.moveTo(sx, sy - r);
        ctx.lineTo(sx, sy + r);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx - 1, sy - 1, 2, 2);
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx, sy, st.size, st.size);
      }
    }
    ctx.globalAlpha = 1;

    // 3) Phase 1–2: Top monospace intro caption ("i learned to say it / in 90+ languages")
    if (t < 5.3) {
      const capA = smoothstep(0.15, 0.7, t) * (1 - smoothstep(4.5, 5.2, t));
      ctx.save();
      ctx.globalAlpha = capA;
      ctx.fillStyle = '#f2f3f7';
      ctx.font = `400 ${isMobile ? 14 : 17}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('i learned to say it', cx, isMobile ? h * 0.14 : h * 0.13);
      ctx.fillText('in 90+ languages', cx, isMobile ? h * 0.14 + 22 : h * 0.13 + 25);
      ctx.restore();
    }

    // 4) Phase 1–3a (0s -> 6.1s): 3D Typography Particle Heart -> turn(360) -> beat() -> fold()!
    if (t < 6.2) {
      const heartAppear = smoothstep(0.1, 1.0, t);
      const turnP = smoothstep(3.15, 4.35, t);
      const rotY = turnP * Math.PI * 2 + Math.sin(t * 0.8) * 0.08;

      // Double lub-dub heartbeat between 4.3s and 5.05s
      let beatScale = 1.0;
      if (t >= 4.3 && t < 5.1) {
        const bt = (t - 4.3) / 0.8;
        beatScale = 1 + Math.sin(bt * Math.PI * 2) * Math.exp(-bt * 1.4) * 0.16;
      }

      // Folding inward into the rose bud cone (5.05s -> 6.15s)
      const foldP = smoothstep(5.05, 6.1, t);
      const heartAlpha = heartAppear * (1 - smoothstep(5.75, 6.15, t));

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const heartCenterY = lerp(h * 0.44, roseY, foldP);

      // Project & depth-sort phrases for true 3D turn(360) volume!
      const projected = [];
      for (const hw of fd.heartWords) {
        // Compress toward tight rose-bud cone as foldP -> 1
        const fx = hw.x * (1 - foldP * 0.84) * beatScale * unit;
        const fy = hw.y * (1 - foldP * 0.62) * beatScale * unit;
        const fz = hw.z * (1 - foldP * 0.82) * beatScale * unit;

        const rx = fx * cosY - fz * sinY;
        const rz = fx * sinY + fz * cosY;
        const persp = 460 / (460 - rz);
        projected.push({
          text: hw.text,
          px: cx + rx * persp,
          py: heartCenterY + fy * persp,
          z: rz,
          scale: persp,
          shell: hw.shell,
          size: hw.size * unit * persp * (1 - foldP * 0.3),
          phase: hw.phase,
        });
      }
      projected.sort((a, b) => a.z - b.z);

      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const item of projected) {
        const depthA = clamp(0.32 + (item.z + 90) / 180, 0.25, 1);
        const tw = 0.82 + 0.18 * Math.sin(t * 3.0 + item.phase);
        ctx.globalAlpha = heartAlpha * depthA * tw;
        // Brightest pale rose-white at inner core, hot pink mid, deep plum at outer edge
        if (item.shell < 0.46) ctx.fillStyle = '#ffe0f2';
        else if (item.shell < 0.72) ctx.fillStyle = '#ff54ac';
        else ctx.fillStyle = '#b8256e';

        ctx.font = `400 ${Math.max(6.5, item.size).toFixed(1)}px "JetBrains Mono", monospace`;
        ctx.fillText(item.text, item.px, item.py);
      }
      ctx.restore();
      ctx.globalAlpha = 1;
    }

    // 5) Phase 3b–5 (5.75s+): flower.stem.grow() — Sketchy Sage-Mint Wireframe Stem & 2 Herringbone Leaves!
    if (t >= 5.7) {
      const stemP = smoothstep(5.75, 7.05, t);
      const leafLP = smoothstep(6.2, 7.15, t);
      const leafRP = smoothstep(6.45, 7.35, t);
      const stemTopY = roseY + 48 * unit;
      const stemLen = (isMobile ? 250 : 275) * unit * stemP;
      const stemSw = Math.sin(t * 0.9) * 3.5 * unit;

      // Vertical organic sketchy stem bundle (dark green + sage-mint highlights, fading softly at bottom!)
      ctx.save();
      for (let i = 0; i < 8; i++) {
        const ox = (i - 3.5) * 1.45 * unit;
        const grad = ctx.createLinearGradient(cx, stemTopY, cx, stemTopY + Math.max(10, stemLen));
        const baseCol = i % 3 === 0 ? 'rgba(162, 212, 196, 0.72)' : i % 2 === 0 ? 'rgba(116, 174, 154, 0.62)' : 'rgba(54, 96, 80, 0.75)';
        grad.addColorStop(0, baseCol);
        grad.addColorStop(0.72, baseCol);
        grad.addColorStop(1, 'rgba(40, 75, 62, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = i % 3 === 0 ? 0.95 : 1.15;
        ctx.beginPath();
        ctx.moveTo(cx + ox, stemTopY);
        ctx.quadraticCurveTo(
          cx + ox + stemSw * 0.6 + (hash(i * 19) - 0.5) * 4 * unit,
          stemTopY + stemLen * 0.5,
          cx + ox * 0.7 + stemSw,
          stemTopY + stemLen
        );
        ctx.stroke();
      }

      // Helper to draw a pointed wireframe herringbone rose leaf (matching final_step_103.png!)
      const drawWireLeaf = (anchorX, anchorY, dirX, dirY, length, growP) => {
        if (growP <= 0.02) return;
        const L = length * growP;
        const ang = Math.atan2(dirY, dirX);
        ctx.save();
        ctx.translate(anchorX, anchorY);
        ctx.rotate(ang);

        // Central midrib
        ctx.strokeStyle = 'rgba(176, 224, 206, 0.85)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(L * 0.5, -L * 0.08, L, 0);
        ctx.stroke();

        // Pointed upper & lower leaf outline edges
        ctx.strokeStyle = 'rgba(155, 208, 190, 0.78)';
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(L * 0.45, -L * 0.34, L, 0);
        ctx.quadraticCurveTo(L * 0.45,  L * 0.30, 0, 0);
        ctx.stroke();

        // Dense diagonal herringbone hatching strokes + glowing edge vertices!
        const ribs = 11;
        for (let k = 1; k < ribs; k++) {
          const u = k / ribs;
          const x0 = u * L * 0.92;
          const yMid = -Math.sin(u * Math.PI) * L * 0.04;
          const halfW = Math.sin(u * Math.PI) * L * 0.21;
          const xTip = clamp(x0 + L * 0.14, 0, L);

          ctx.strokeStyle = k % 2 === 0 ? 'rgba(162, 214, 196, 0.58)' : 'rgba(92, 148, 128, 0.65)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(x0, yMid);
          ctx.lineTo(xTip, yMid - halfW);
          ctx.moveTo(x0, yMid);
          ctx.lineTo(xTip, yMid + halfW * 0.88);
          ctx.stroke();

          // Tiny glowing vertex dots on leaf rim
          ctx.fillStyle = 'rgba(225, 250, 240, 0.85)';
          ctx.fillRect(xTip - 0.8, yMid - halfW - 0.8, 1.6, 1.6);
          ctx.fillRect(xTip - 0.8, yMid + halfW * 0.88 - 0.8, 1.6, 1.6);
        }
        ctx.restore();
      };

      // Left leaf angling up-left (exact placement from final_step_103.png!)
      drawWireLeaf(cx - 4 * unit, stemTopY + 34 * unit, -0.82, 0.58, 78 * unit, leafLP);
      // Right leaf slightly lower angling down-right
      drawWireLeaf(cx + 4 * unit, stemTopY + 74 * unit, 0.84, 0.55, 76 * unit, leafRP);
      ctx.restore();
    }

    // 6) Phase 3c–5 (5.4s+): Wireframe Hatched Neon-Pink Rose Bud -> Slow Petal-by-Petal Bloom!
    if (t >= 5.35) {
      const budIn = smoothstep(5.35, 6.1, t);
      const bloomGlobal = smoothstep(6.95, 10.6, t);
      const gentleSpin = Math.sin(t * 0.45) * 0.14;

      ctx.save();
      ctx.translate(cx, roseY);

      // Radiant hot-pink core glow inside the rose center
      const coreGlowR = lerp(42, 92, bloomGlobal) * unit;
      const cg = ctx.createRadialGradient(0, -14 * unit, 4, 0, -14 * unit, coreGlowR);
      cg.addColorStop(0, `rgba(255, 58, 165, ${0.58 * budIn})`);
      cg.addColorStop(0.55, `rgba(225, 20, 120, ${0.24 * budIn})`);
      cg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, -14 * unit, coreGlowR, 0, Math.PI * 2);
      ctx.fill();

      // Draw petals from outermost back-facing to innermost glowing core for luminous depth!
      // Sort petals so outer/back petals draw first and tight hot-pink center stays radiant
      for (let pi = fd.petals.length - 1; pi >= 0; pi--) {
        const pt = fd.petals[pi];
        const localOpen = smoothstep(pt.delay * 0.85, pt.delay * 0.85 + 0.48, bloomGlobal);
        // Starts tightly folded upright as a glowing inverted cone, then opens slowly outward!
        const spread = lerp(0.14, pt.openMax, localOpen);
        const az = pt.angle + gentleSpin;

        // 3D foreshortening of each petal projected into 2D rose head (wider horizontally, cupped upward!)
        const dirX = Math.cos(az);
        const dirY = Math.sin(az) * 0.68; // elliptical top-down 3/4 view just like the Reel!
        const baseX = dirX * (6 + pt.ti * 4.2) * unit;
        const baseY = (pt.yOff * (0.4 + 0.6 * localOpen) + dirY * (4 + pt.ti * 3.0)) * unit;

        const reach = pt.len * lerp(0.46, 1.0, localOpen) * unit;
        const halfSpan = pt.wid * lerp(0.32, 0.56, localOpen) * unit;

        // Petal outward vector & perpendicular tangent vector
        const tipX = baseX + dirX * reach * spread;
        const tipY = baseY + (dirY * spread - (1 - spread * 0.58) * 0.85) * reach;
        const perpX = -Math.sin(az);
        const perpY = Math.cos(az) * 0.62;

        // Compute the 8 faceted outer rim vertices of this petal
        const rimPts = [];
        const basePts = [];
        const ribCount = 7;
        for (let k = 0; k <= ribCount; k++) {
          const sFrac = (k / ribCount - 0.5) * 2; // -1 .. +1
          const notch = pt.notches[k];
          const bX = baseX + perpX * sFrac * halfSpan * 0.28;
          const bY = baseY + perpY * sFrac * halfSpan * 0.28;
          const rX = lerp(baseX, tipX, notch) + perpX * sFrac * halfSpan * notch;
          const rY = lerp(baseY, tipY, notch) + perpY * sFrac * halfSpan * notch;
          basePts.push([bX, bY]);
          rimPts.push([rX, rY]);
        }

        // 1) Parallel longitudinal hatching strokes radiating from base to rim (signature Reel look!)
        ctx.globalAlpha = budIn * (pt.ti <= 1 ? 0.88 : 0.66);
        ctx.strokeStyle = pt.pink;
        ctx.lineWidth = pt.ti <= 1 ? 1.05 : 0.9;
        ctx.beginPath();
        for (let k = 0; k <= ribCount; k++) {
          ctx.moveTo(basePts[k][0], basePts[k][1]);
          ctx.lineTo(rimPts[k][0], rimPts[k][1]);
        }
        // Subtle mid-petal cross-facet chord for wireframe mesh depth
        for (let k = 0; k < ribCount; k++) {
          const m1x = lerp(basePts[k][0], rimPts[k][0], 0.62);
          const m1y = lerp(basePts[k][1], rimPts[k][1], 0.62);
          const m2x = lerp(basePts[k + 1][0], rimPts[k + 1][0], 0.62);
          const m2y = lerp(basePts[k + 1][1], rimPts[k + 1][1], 0.62);
          ctx.moveTo(m1x, m1y);
          ctx.lineTo(m2x, m2y);
        }
        ctx.stroke();

        // 2) Crisp white-pink segmented outer rim polyline + glowing dot vertices!
        ctx.globalAlpha = budIn * (pt.ti <= 1 ? 0.92 : 0.78);
        ctx.strokeStyle = pt.rim;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        for (let k = 0; k <= ribCount; k++) {
          if (k === 0) ctx.moveTo(rimPts[k][0], rimPts[k][1]);
          else ctx.lineTo(rimPts[k][0], rimPts[k][1]);
        }
        ctx.stroke();

        // Bright pinpoint white-pink vertices along rim corners
        ctx.fillStyle = '#ffffff';
        for (let k = 0; k <= ribCount; k += 2) {
          ctx.fillRect(rimPts[k][0] - 0.85, rimPts[k][1] - 0.85, 1.7, 1.7);
        }
      }

      // Luminous tightly-wound hot-pink inner spiral bud heart
      ctx.globalAlpha = budIn * 0.95;
      ctx.strokeStyle = '#ff8fd2';
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      for (let i = 0; i < 38; i++) {
        const ang = i * 0.42 + gentleSpin * 2;
        const r = i * 0.78 * unit;
        const sx = Math.cos(ang) * r;
        const sy = -18 * unit + Math.sin(ang) * r * 0.72;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      ctx.restore();
      ctx.globalAlpha = 1;
    }

    // 7) Bottom-left live typing JS code block (Lines 1–24 with scrolling fade + hot-pink block cursor █!)
    if (t < 11.4) {
      const codeBlockAlpha = 1 - smoothstep(10.35, 11.3, t);
      const visibleLines = fd.codeLines.filter((ln) => t >= ln.t);
      const maxShown = isMobile ? 8 : 10;
      const sliceStart = Math.max(0, visibleLines.length - maxShown);
      const shown = visibleLines.slice(sliceStart);

      const codeX = isMobile ? 16 : Math.max(24, w * 0.5 - 240);
      const lineH = isMobile ? 15.5 : 17.5;
      const baseBottomY = h - (isMobile ? 86 : 92);
      const fontSize = isMobile ? 10.5 : 12;

      ctx.save();
      ctx.font = `400 ${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'middle';

      shown.forEach((ln, idx) => {
        const y = baseBottomY - (shown.length - 1 - idx) * lineH;
        // Older lines near the top fade out smoothly just like the Reel!
        const ageFade = idx === 0 && shown.length >= maxShown ? 0.28 : idx === 1 && shown.length >= maxShown ? 0.55 : 1;
        ctx.globalAlpha = codeBlockAlpha * ageFade;

        // Dimmed line number
        ctx.fillStyle = '#4e5466';
        ctx.textAlign = 'right';
        ctx.fillText(String(ln.n), codeX + 18, y);

        // Typing reveal on the active newest line!
        const isLast = idx === shown.length - 1;
        const fullText = ln.tokens.map((tk) => tk[0]).join('');
        const charsAllowed = isLast ? Math.floor((t - ln.t) * 42) : fullText.length;

        ctx.textAlign = 'left';
        let curX = codeX + 28;
        let consumed = 0;
        for (const [txt, col] of ln.tokens) {
          if (consumed >= charsAllowed) break;
          const part = txt.slice(0, Math.max(0, charsAllowed - consumed));
          ctx.fillStyle = col;
          ctx.fillText(part, curX, y);
          curX += ctx.measureText(part).width;
          consumed += txt.length;
        }

        // Solid hot-pink block cursor █ on the currently typing line!
        if (isLast && Math.floor(t * 3.5) % 2 === 0) {
          ctx.fillStyle = '#ff2e93';
          ctx.fillRect(curX + 2, y - fontSize * 0.48, fontSize * 0.56, fontSize * 0.96);
        }
      });
      ctx.restore();
      ctx.globalAlpha = 1;
    }

    // 8) Ending centered monospace typewriter caption right below the rose: "just to tell you ♥"
    if (t >= 11.15) {
      const phrase = 'just to tell you ';
      const typedCount = Math.min(phrase.length, Math.floor((t - 11.15) * 14));
      const typed = phrase.slice(0, typedCount);
      const heartA = smoothstep(12.65, 13.3, t);
      const captionY = roseY + (isMobile ? 196 : 215) * unit;

      ctx.save();
      ctx.font = `400 ${isMobile ? 15 : 18}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const tw = ctx.measureText(typed).width;
      ctx.fillStyle = '#eef0f6';
      ctx.fillText(typed, cx - (heartA > 0 ? 8 : 0), captionY);

      // Thin vertical bar cursor while typing
      if (typedCount < phrase.length || t < 12.65) {
        if (Math.floor(t * 3.2) % 2 === 0) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(cx + tw * 0.5 + 2, captionY - 9, 1.5, 18);
        }
      }

      // Soft glowing dark-pink / crimson heart ♥ fading in right after "just to tell you"
      if (heartA > 0.01) {
        const hx = cx + tw * 0.5 + 4;
        ctx.globalAlpha = heartA;
        const hg = ctx.createRadialGradient(hx, captionY, 1, hx, captionY, 14);
        hg.addColorStop(0, 'rgba(220, 42, 95, 0.55)');
        hg.addColorStop(1, 'rgba(220, 42, 95, 0)');
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(hx, captionY, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#b5284c';
        ctx.font = `600 ${isMobile ? 16 : 19}px sans-serif`;
        ctx.fillText('♥', hx, captionY + 1);
      }
      ctx.restore();
      ctx.globalAlpha = 1;
    }
  }
}
