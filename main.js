// Main Story State Machine, 2027 Lanterns & Wireframe Rose Finale for "CLARA · 2027"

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

  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnWish = document.getElementById('btnWish');
  const btnReplayFlower = document.getElementById('btnReplayFlower');
  const btnReplay = document.getElementById('btnReplay');
  const btnAuto = document.getElementById('btnAuto');
  const btnAudio = document.getElementById('btnAudio');
  const btnRestart = document.getElementById('btnRestart');
  const elWishCounter = document.getElementById('wishCounter');
  const elWishCounterText = document.getElementById('wishCounterText');
  const progDots = Array.from(document.querySelectorAll('.prog-dot'));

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
  };

  function updateUI() {
    const ch = CHAPTERS[state.index];
    elPhase.textContent = ch.phase;
    elCount.textContent = `${state.index + 1} / ${CHAPTERS.length}`;
    elCaptionText.textContent = ch.caption;
    elCaptionSub.textContent = ch.sub;

    const isFlower = ch.id === 'flower';
    const isWish = ch.id === 'wish2027';
    const isFirst = state.index === 0;
    const isLast = state.index === CHAPTERS.length - 1;

    // Toggle pure WebGL 3D canvas in Chapter 7 + hide caption card for fullscreen Reel look!
    glCanvas.classList.toggle('hidden', !isFlower);
    elCaptionBox.classList.toggle('hidden', isFlower);

    progDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === state.index);
      dot.classList.toggle('done', idx < state.index);
    });

    btnPrev.classList.toggle('hidden', isFirst || isFlower);
    btnNext.classList.toggle('hidden', isLast);
    btnWish.classList.toggle('hidden', !isWish);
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
  }

  function goToChapter(targetIdx, withCurtain = true) {
    if (state.transitioning) return;
    const idx = clamp(targetIdx, 0, CHAPTERS.length - 1);
    const ch = CHAPTERS[idx];

    const apply = () => {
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

  function sendWish(x, y) {
    state.wishCount += 1;
    elWishCounterText.textContent = `✦ 2027'ye bırakılan dilek: ${state.wishCount}`;
    elWishCounter.classList.remove('hidden');
    renderer.launchWishLantern(x, y);
    audio.playSfx('wish');
  }

  function checkSceneEvents() {
    const t = state.sceneTime;
    const f = state.sfxFlags;

    if (state.sceneId === 'betrayal_news') {
      if (t >= 3.4 && !f.rage) {
        f.rage = true;
        state.shake = 0.7;
        audio.playSfx('thunder');
      }
      if (t >= 5.2 && !f.curse) {
        f.curse = true;
        state.shake = 0.9;
        audio.playSfx('thunder');
      }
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

    if (state.sceneId === 'flower' && t >= 7.0 && !f.bloomChime) {
      f.bloomChime = true;
      audio.playSfx('wish');
    }

    if (state.autoPlay && !state.transitioning && state.index < CHAPTERS.length - 1) {
      if (t >= CHAPTERS[state.index].duration) {
        goToChapter(state.index + 1, true);
      }
    }
  }

  btnNext.addEventListener('click', () => goToChapter(state.index + 1, true));
  btnPrev.addEventListener('click', () => goToChapter(state.index - 1, true));
  btnReplay.addEventListener('click', () => goToChapter(0, true));
  btnRestart.addEventListener('click', () => goToChapter(0, true));
  btnWish.addEventListener('click', () => sendWish());
  btnReplayFlower.addEventListener('click', () => {
    state.sceneTime = 0;
    state.sfxFlags = {};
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
    if (on) audio.setMood(state.sceneId);
  });

  progDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      if (idx !== state.index) goToChapter(idx, true);
    });
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (state.sceneId === 'wish2027') {
      sendWish(e.clientX, e.clientY);
    }
  });

  window.addEventListener('keydown', (e) => {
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
