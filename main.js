// Main Story State Machine, 3D WebGL Rose, Wax-Sealed 2027 Envelope & Gunsio 10-Try Ending

const CHAPTERS = [
  {
    id: 'chase',
    num: 'BÖLÜM I',
    phase: 'I. Peşinden Koşarken',
    title: 'Peşinden Koşarken',
    caption: 'Nako, Clara\'nın peşinden çok koştu… ama Clara ona hiç yüz vermedi.',
    sub: 'Devam etmek için aşağıdaki butona bas ya da otomatik modu aç',
    duration: 9.8,
  },
  {
    id: 'silence',
    num: 'BÖLÜM II',
    phase: 'II. Sessizlik',
    title: 'Konuşma Kesildi, Aklında Kaldı',
    caption: 'Sonunda ikisi de konuşmayı kesti. Zaman geçti ama Clara arada sırada hep Nako\'nun aklına geldi.',
    sub: 'Sessizlik sürerken uzaklarda başka şeyler oluyordu…',
    duration: 8.5,
  },
  {
    id: 'betrayal_news',
    num: 'BÖLÜM III',
    phase: 'III. Gunsio & Beddua',
    title: 'Başka Bir Sevgili… ve Beddua',
    caption: 'Clara başka bir sevgili yaptı. Nako bunu Gunsio\'dan öğrenince sinirlendi ve sağlam bir beddua etti…',
    sub: 'Gökyüzünde şimşekler çaktı ⚡',
    duration: 8.8,
  },
  {
    id: 'breakup_news',
    num: 'BÖLÜM IV',
    phase: 'IV. Clara Ayrıldı',
    title: 'Gunsio\'nun Yeni Haberi',
    caption: 'Gunsio koşarak geldi: "Clara ayrıldı!" Nako tam telefonunu eline alıp yazacaktı ki…',
    sub: 'Bir şans daha mı doğmuştu?',
    duration: 8.2,
  },
  {
    id: 'bad_crowd',
    num: 'BÖLÜM V',
    phase: 'V. Vazgeçiş',
    title: 'Kötü Ortamlar & Silinen Mesaj',
    caption: 'Tam yazacakken Clara\'nın takıldığı ortamların çok kötü olduğunu gördü… ve yazmaktan vazgeçti.',
    sub: 'Mesaj silindi, geceye karıştı.',
    duration: 8.8,
  },
  {
    id: 'wish2027',
    num: 'BÖLÜM VI',
    phase: 'VI. 2027 Dileği ✦',
    title: '2027\'de Sadece Bir Kere Denemek',
    caption: 'Her şeye rağmen 2027\'de istediği tek şey: Clara\'yla sadece bir kere denemek ✦',
    sub: 'Gökyüzüne dokunup fener bırakabilir ya da final çiçeğine geçebilirsin',
    duration: 9.2,
  },
  {
    id: 'flower',
    num: 'FİNAL · BÖLÜM VII',
    phase: 'VII. Clara İçin 🌹',
    title: 'Just To Tell You ♥',
    caption: '',
    sub: '',
    duration: 999,
  },
];

const NO_DODGE_LINES = [
  'Hopp kaçtı… bir kere düşün Clara 🥺 (1/10)',
  'Emin misin? 2027 çok güzel geçebilir… (2/10)',
  'Nako sağda üzülmeye başladı bak 😢 (3/10)',
  'Gunsio şu an sana dik dik bakıyor ha… (4/10)',
  'Cidden Hayır mı diyorsun Clara? (5/10)',
  'Gunsio geliyor bak, benden söylemesi! 😤 (6/10)',
  'Nako\'yu ağlatacaksın şimdi… (7/10)',
  'Gunsio sinirlendi koşuyor!! (8/10)',
  'Son 1 hak! Gunsio kapıda!! (9/10)',
];

(function initApp() {
  const glCanvas = document.getElementById('glStage');
  const canvas = document.getElementById('stage');
  const flower3d = new Flower3DWebGL(glCanvas);
  const renderer = new StoryRenderer(canvas);
  const audio = new StoryAudio();

  const elPhase = document.getElementById('phaseLabel');
  const elCount = document.getElementById('chapterCount');
  const elCaptionBox = document.getElementById('storyCaption');
  const elCaptionText = document.getElementById('captionText');
  const elCaptionSub = document.getElementById('captionSub');
  const elCurtain = document.getElementById('chapterCurtain');
  const elCurtainNum = document.getElementById('curtainNum');
  const elCurtainTitle = document.getElementById('curtainTitle');

  const elBottomControls = document.getElementById('bottomControls');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnWish = document.getElementById('btnWish');
  const btnOpenEnvFromFlower = document.getElementById('btnOpenEnvFromFlower');
  const btnReplayFlower = document.getElementById('btnReplayFlower');
  const btnReplay = document.getElementById('btnReplay');
  const btnAuto = document.getElementById('btnAuto');
  const btnAudio = document.getElementById('btnAudio');
  const btnRestart = document.getElementById('btnRestart');
  const elWishCounter = document.getElementById('wishCounter');
  const elWishCounterText = document.getElementById('wishCounterText');
  const progDots = Array.from(document.querySelectorAll('.prog-dot'));

  // Envelope & Ending Modal elements
  const elEnvOverlay = document.getElementById('envelopeOverlay');
  const elEnvClosed = document.getElementById('envelopeClosed');
  const elLetterCard = document.getElementById('letterCard');
  const elDodgeMsg = document.getElementById('dodgeMsg');
  const btnYes = document.getElementById('yesBtn');
  const btnNo = document.getElementById('noBtn');

  const elEndingBanner = document.getElementById('endingBanner');
  const elEndingTitle = document.getElementById('endingTitle');
  const elEndingSub = document.getElementById('endingSub');
  const btnEndingFirework = document.getElementById('btnEndingFirework');
  const btnEndingReplay = document.getElementById('btnEndingReplay');

  const state = {
    index: 0,
    sceneId: CHAPTERS[0].id,
    sceneTime: 0,
    autoPlay: false,
    transitioning: false,
    shake: 0,
    sfxFlags: {},
    wishCount: 0,
    nextAutoFirework: 0.8,
    envelopeShown: false,
    noAttempts: 0,
    lastNoAt: 0,
  };

  function resetEnvelopeUI() {
    state.envelopeShown = false;
    state.noAttempts = 0;
    state.lastNoAt = 0;
    elEnvOverlay.classList.add('hidden');
    elEnvClosed.classList.remove('hidden');
    elLetterCard.classList.add('hidden');
    elDodgeMsg.classList.add('hidden');
    elDodgeMsg.textContent = '';
    btnNo.classList.remove('dodging');
    btnNo.style.left = '';
    btnNo.style.top = '';
    elEndingBanner.classList.add('hidden');
  }

  function updateUI() {
    const isEnding = state.sceneId === 'clara_yes' || state.sceneId === 'clara_gunsio';
    const isFlower = state.sceneId === 'flower';
    const isWish = state.sceneId === 'wish2027';
    const isFirst = state.index === 0;
    const isLast = state.index === CHAPTERS.length - 1;

    glCanvas.classList.toggle('hidden', !isFlower);
    elCaptionBox.classList.toggle('hidden', isFlower);
    elBottomControls.classList.toggle('hidden', isEnding || state.envelopeShown);

    if (!isEnding) {
      const ch = CHAPTERS[state.index];
      elPhase.textContent = ch.phase;
      elCount.textContent = `${state.index + 1} / ${CHAPTERS.length}`;
      elCaptionText.textContent = ch.caption;
      elCaptionSub.textContent = ch.sub;

      progDots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === state.index);
        dot.classList.toggle('done', idx < state.index);
      });

      btnPrev.classList.toggle('hidden', isFirst || isFlower);
      btnNext.classList.toggle('hidden', isLast);
      btnWish.classList.toggle('hidden', !isWish);
      btnOpenEnvFromFlower.classList.toggle('hidden', !isFlower);
      btnReplayFlower.classList.toggle('hidden', !isFlower);
      btnReplay.classList.toggle('hidden', !isFlower);
      elWishCounter.classList.toggle('hidden', !isWish || state.wishCount === 0);

      if (!isLast) {
        const nextLabels = [
          'Sessizliğe Geç →',
          'Gunsio\'nun Haberi →',
          'Sonra Ne Oldu? →',
          'Tam Yazacakken… →',
          '2027 Dileği ✦ →',
          'Final Çiçeği 🌹 →',
        ];
        btnNext.textContent = nextLabels[state.index] || 'Devam Et →';
      }
    } else {
      elWishCounter.classList.add('hidden');
    }
  }

  function goToChapter(targetIdx, withCurtain = true) {
    if (state.transitioning) return;
    const idx = clamp(targetIdx, 0, CHAPTERS.length - 1);
    const ch = CHAPTERS[idx];

    const apply = () => {
      resetEnvelopeUI();
      state.index = idx;
      state.sceneId = ch.id;
      state.sceneTime = 0;
      state.shake = 0;
      state.sfxFlags = {};
      state.nextAutoFirework = 0.7;
      audio.setMood(ch.id);
      updateUI();
      if (ch.id === 'wish2027') {
        audio.playSfx('wish');
        renderer.launchWishLantern(renderer.w * 0.36, renderer.h * 0.56);
        renderer.launchWishLantern(renderer.w * 0.64, renderer.h * 0.52);
      } else if (ch.id === 'flower') {
        audio.playSfx('wish');
      }
    };

    if (!withCurtain) {
      apply();
      return;
    }

    state.transitioning = true;
    elCurtainNum.textContent = ch.num;
    elCurtainTitle.textContent = ch.title;
    elCaptionBox.classList.add('fading');
    elCurtain.classList.add('show');

    setTimeout(() => {
      apply();
      audio.playSfx('pop');
    }, 380);

    setTimeout(() => {
      elCurtain.classList.remove('show');
      elCaptionBox.classList.remove('fading');
      state.transitioning = false;
    }, 920);
  }

  function showEnvelope() {
    if (state.envelopeShown) return;
    state.envelopeShown = true;
    elEnvOverlay.classList.remove('hidden');
    elEnvClosed.classList.remove('hidden');
    elLetterCard.classList.add('hidden');
    updateUI();
    audio.playSfx('wish');
  }

  function triggerYesEnding() {
    elEnvOverlay.classList.add('hidden');
    btnNo.classList.remove('dodging');
    state.envelopeShown = false;
    state.sceneId = 'clara_yes';
    state.sceneTime = 0;
    state.sfxFlags = {};
    state.nextAutoFirework = 0.6;
    audio.setMood('wish2027');
    elPhase.textContent = '2027 Beraber ♥';
    elCaptionText.textContent = 'Clara "Evet" dedi! 2027\'yi beraber geçirmek için birbirlerine sarıldılar ♥';
    elCaptionSub.textContent = 'Ekrana dokunarak 2027 havai fişekleri ve dilek fenerleri uçurabilirsin ✦';
    elEndingTitle.textContent = '♥ 2027 BERABER · CLARA & NAKO';
    elEndingSub.textContent = 'Yeni yılın en güzel dileği gerçek oldu ✦';
    elEndingBanner.classList.remove('hidden');
    updateUI();
    audio.playSfx('wish');
    renderer.launchWishLantern(renderer.w * 0.35, renderer.h * 0.45);
    renderer.launchWishLantern(renderer.w * 0.65, renderer.h * 0.42);
  }

  function triggerGunsioEnding() {
    elEnvOverlay.classList.add('hidden');
    btnNo.classList.remove('dodging');
    state.envelopeShown = false;
    state.sceneId = 'clara_gunsio';
    state.sceneTime = 0;
    state.sfxFlags = {};
    state.nextAutoFirework = 5.8;
    audio.setMood('wish2027');
    elPhase.textContent = 'Gunsio Devrede 😂♥';
    elCaptionText.textContent = 'Clara 10 kere Hayır deyince kızıl saçlı Gunsio devreye girdi… sonra Clara koşup ağlayan Nako\'ya sarıldı ♥';
    elCaptionSub.textContent = 'Sonunda 2027\'yi beraber geçiriyorlar ✦';
    elEndingTitle.textContent = '♥ CLARA KABUL ETTİ · 2027 BERABER!';
    elEndingSub.textContent = 'Gunsio işini yaptı, Clara Nako\'yu teselli edip sarıldı 😂♥';
    elEndingBanner.classList.add('hidden');
    updateUI();
    audio.playSfx('bonk');
  }

  function dodgeNoButton() {
    const now = performance.now();
    if (now - state.lastNoAt < 320) return;
    state.lastNoAt = now;
    state.noAttempts += 1;

    if (state.noAttempts >= 10) {
      triggerGunsioEnding();
      return;
    }

    audio.playSfx('pop');
    elDodgeMsg.textContent = NO_DODGE_LINES[state.noAttempts - 1] || `Kabul et artık Clara! (${state.noAttempts}/10)`;
    elDodgeMsg.classList.remove('hidden');

    btnNo.classList.add('dodging');
    const yesRect = btnYes.getBoundingClientRect();
    const bw = 110;
    const bh = btnNo.offsetHeight || 42;
    const pad = 16;

    let rx = pad;
    let ry = pad;
    for (let tries = 0; tries < 25; tries++) {
      rx = pad + Math.random() * Math.max(10, window.innerWidth - bw - pad * 2);
      ry = 86 + Math.random() * Math.max(10, window.innerHeight - bh - 110);
      const overlapsYes = !(
        rx + bw < yesRect.left - 16 ||
        rx > yesRect.right + 16 ||
        ry + bh < yesRect.top - 16 ||
        ry > yesRect.bottom + 16
      );
      if (!overlapsYes) break;
    }
    btnNo.style.left = `${Math.round(rx)}px`;
    btnNo.style.top = `${Math.round(ry)}px`;
  }

  function sendWish(x, y) {
    state.wishCount += 1;
    elWishCounterText.textContent = `✦ 2027'ye bırakılan dilek: ${state.wishCount}`;
    if (state.sceneId === 'wish2027') elWishCounter.classList.remove('hidden');
    renderer.launchWishLantern(x, y);
    audio.playSfx('wish');
  }

  function checkSceneEvents() {
    const t = state.sceneTime;
    const f = state.sfxFlags;

    if (state.sceneId === 'betrayal_news') {
      if (t >= 3.4 && !f.rage) { f.rage = true; state.shake = 0.7; audio.playSfx('thunder'); }
      if (t >= 5.2 && !f.curse) { f.curse = true; state.shake = 0.9; audio.playSfx('thunder'); }
    }

    if (state.sceneId === 'breakup_news' && t >= 1.2 && !f.ping) {
      f.ping = true;
      audio.playSfx('ping');
    }

    if (state.sceneId === 'bad_crowd' && t >= 3.8 && !f.del) {
      f.del = true;
      audio.playSfx('delete');
    }

    if (state.sceneId === 'wish2027' && t >= state.nextAutoFirework) {
      state.nextAutoFirework = t + 2.4 + Math.random() * 1.6;
      renderer.launchWishLantern(
        renderer.w * (0.2 + Math.random() * 0.6),
        renderer.h * (0.28 + Math.random() * 0.25)
      );
    }

    if (state.sceneId === 'flower') {
      if (t >= 7.0 && !f.bloomChime) {
        f.bloomChime = true;
        audio.playSfx('wish');
      }
      // Automatically open the wax-sealed 2027 Clara envelope right after "just to tell you ♥" finishes!
      if (t >= 14.8 && !f.autoEnv) {
        f.autoEnv = true;
        showEnvelope();
      }
    }

    if (state.sceneId === 'clara_yes' && t >= state.nextAutoFirework) {
      state.nextAutoFirework = t + 2.0 + Math.random() * 1.4;
      renderer.launchWishLantern(
        renderer.w * (0.2 + Math.random() * 0.6),
        renderer.h * (0.26 + Math.random() * 0.24)
      );
    }

    if (state.sceneId === 'clara_gunsio') {
      if (t >= 1.4 && !f.b1) { f.b1 = true; state.shake = 0.9; audio.playSfx('bonk'); }
      if (t >= 2.1 && !f.b2) { f.b2 = true; state.shake = 0.85; audio.playSfx('bonk'); }
      if (t >= 2.8 && !f.b3) { f.b3 = true; state.shake = 0.8; audio.playSfx('bonk'); }
      if (t >= 5.5 && !f.hugChime) {
        f.hugChime = true;
        elEndingBanner.classList.remove('hidden');
        audio.playSfx('wish');
        renderer.launchWishLantern(renderer.w * 0.35, renderer.h * 0.42);
        renderer.launchWishLantern(renderer.w * 0.68, renderer.h * 0.42);
      }
      if (t >= 5.8 && t >= state.nextAutoFirework) {
        state.nextAutoFirework = t + 2.2 + Math.random() * 1.5;
        renderer.launchWishLantern(
          renderer.w * (0.2 + Math.random() * 0.6),
          renderer.h * (0.26 + Math.random() * 0.24)
        );
      }
    }

    if (state.autoPlay && !state.transitioning && state.index < CHAPTERS.length - 1) {
      if (t >= CHAPTERS[state.index].duration) {
        goToChapter(state.index + 1, true);
      }
    }
  }

  // Envelope & Ending listeners
  elEnvClosed.addEventListener('click', () => {
    elEnvClosed.classList.add('hidden');
    elLetterCard.classList.remove('hidden');
    audio.playSfx('pop');
  });

  btnYes.addEventListener('click', () => triggerYesEnding());
  btnNo.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') dodgeNoButton();
  });
  btnNo.addEventListener('click', (e) => {
    e.preventDefault();
    dodgeNoButton();
  });

  btnOpenEnvFromFlower.addEventListener('click', () => showEnvelope());
  btnEndingFirework.addEventListener('click', () => sendWish());
  btnEndingReplay.addEventListener('click', () => goToChapter(0, true));

  btnNext.addEventListener('click', () => goToChapter(state.index + 1, true));
  btnPrev.addEventListener('click', () => goToChapter(state.index - 1, true));
  btnReplay.addEventListener('click', () => goToChapter(0, true));
  btnRestart.addEventListener('click', () => goToChapter(0, true));
  btnWish.addEventListener('click', () => sendWish());
  btnReplayFlower.addEventListener('click', () => {
    resetEnvelopeUI();
    state.sceneTime = 0;
    state.sfxFlags = {};
    updateUI();
    audio.playSfx('pop');
  });

  btnAuto.addEventListener('click', () => {
    state.autoPlay = !state.autoPlay;
    btnAuto.classList.toggle('active', state.autoPlay);
    btnAuto.textContent = state.autoPlay ? 'oto ✓' : 'oto';
  });

  btnAudio.addEventListener('click', () => {
    const on = audio.toggle();
    btnAudio.classList.toggle('active', on);
    btnAudio.textContent = on ? '♪ açık' : '♪';
    if (on) audio.setMood(state.sceneId === 'clara_yes' || state.sceneId === 'clara_gunsio' ? 'wish2027' : state.sceneId);
  });

  progDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      if (idx !== state.index || state.sceneId === 'clara_yes' || state.sceneId === 'clara_gunsio') {
        goToChapter(idx, true);
      }
    });
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (state.sceneId === 'wish2027' || state.sceneId === 'clara_yes' || state.sceneId === 'clara_gunsio') {
      sendWish(e.clientX, e.clientY);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (state.envelopeShown || state.sceneId === 'clara_yes' || state.sceneId === 'clara_gunsio') return;
    if (e.key === 'ArrowRight' || e.key === ' ') {
      if (state.index < CHAPTERS.length - 1) goToChapter(state.index + 1, true);
    } else if (e.key === 'ArrowLeft') {
      if (state.index > 0) goToChapter(state.index - 1, true);
    }
  });

  window.addEventListener('resize', () => {
    renderer.resize();
    flower3d.resize();
  });

  goToChapter(0, false);

  let lastTs = performance.now();
  function frame(now) {
    const dt = Math.min((now - lastTs) / 1000, 0.05);
    lastTs = now;

    if (!state.transitioning) {
      state.sceneTime += dt;
      checkSceneEvents();
    }
    if (state.shake > 0) {
      state.shake = Math.max(0, state.shake - dt * 2.4);
    }

    if (state.sceneId === 'flower' && flower3d.ready) {
      flower3d.render(state.sceneTime);
    }
    renderer.render(state, dt);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
