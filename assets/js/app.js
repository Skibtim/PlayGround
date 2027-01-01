/* ═══════════════════════════════════════════════════════════
   HOSHI DREAM — clicker idol game
   ═══════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const SAVE_KEY = 'hoshi-dream-save-v2';
  const MAX_LEVEL = 100;
  const TOTAL_LOOKS = 11;
  const ALL_STARS = 'Хоси, Мидзуки, Кагуя, Хината и Асука';
  const FEVER_MS = 8000;
  const FEVER_MULT = 3;
  const FEVER_NEED = 100;
  const FEVER_PER_CLICK = 0.8;
  const FEVER_PER_SEC = 0.35;
  const CRIT_CHANCE = 0.07;
  const CRIT_MULT = 5;

  /* ───────────── Looks ───────────── */
  const LOOKS = [
    {
      name: 'Первый луч', kicker: 'Дебют', level: 1, char: 'Хоси', charRole: 'Главная звезда',
      desc: 'Белоснежный корсет, воздушная мини-юбка и сакура — первый выход на сцену, с которого всё началось.',
      img: 'assets/looks/look-1.webp',
      alt: 'Хоси в бело-розовом дебютном корсете с мини-юбкой и чулками на фоне цветущей сакуры, в полный рост',
      particle: 'sakura', sparks: ['#ffd0e6', '#ffb3d4', '#fff1f8', '#ffd37e', '#f7a8ff'],
    },
    {
      name: 'Мятный бриз', kicker: 'Летний образ', level: 10, char: 'Хоси', charRole: 'Главная звезда',
      desc: 'Мятный топ, воздушная юбка и гибискус — морской бриз, солнце и пузырьки на сцене.',
      img: 'assets/looks/look-2.webp',
      alt: 'Хоси в мятно-бирюзовом летнем топе и короткой юбке на фоне моря и неба, в полный рост',
      particle: 'bubbles', sparks: ['#9af4ea', '#e0fdff', '#62d9ee', '#fff2b8', '#ffffff'],
    },
    {
      name: 'Алый закат', kicker: 'Осенний образ', level: 20, char: 'Хоси', charRole: 'Главная звезда',
      desc: 'Алый корсет, золотая вышивка и высокий разрез — закат, клёны и огни бумажных фонариков.',
      img: 'assets/looks/look-3.webp',
      alt: 'Хоси в алом корсете с золотой вышивкой и юбке с высоким разрезом на фоне клёнов и фонариков, в полный рост',
      particle: 'leaves', sparks: ['#ff8a5c', '#ffc857', '#ff5c5c', '#ffe0a3', '#ff9f43'],
    },
    {
      name: 'Лунная жрица', kicker: 'Ночной образ', level: 30, char: 'Хоси', charRole: 'Главная звезда',
      desc: 'Тёмно-синий наряд жрицы луны с открытой спиной и шлейфом звёзд — тихая магия полуночи.',
      img: 'assets/looks/look-4.webp',
      alt: 'Хоси в тёмно-синем звёздном наряде жрицы луны с разрезом и шлейфом под огромной луной, в полный рост',
      particle: 'stars', sparks: ['#b7c4ff', '#e7ecff', '#879bff', '#fff3c4', '#ffffff'],
    },
    {
      name: 'Сладкая мечта', kicker: 'Сахарный образ', level: 40, char: 'Хоси', charRole: 'Главная звезда',
      desc: 'Лавандовый корсет, пачка из тюля и сладости — сон, в котором хочется остаться.',
      img: 'assets/looks/look-5.webp',
      alt: 'Хоси в лавандово-розовом корсете и пачке среди облаков, ягод и сладостей, в полный рост',
      particle: 'dream', sparks: ['#e2b8ff', '#ffb8dc', '#fff0c9', '#c6b0ff', '#ffffff'],
    },
    {
      name: 'Неоновая дива', kicker: 'Кибер-образ', level: 50, char: 'Хоси', charRole: 'Главная звезда',
      desc: 'Голограммы, лазеры и дерзкий техно-костюм из будущего, где сцена — целая вселенная.',
      img: 'assets/looks/look-6.webp',
      alt: 'Хоси в футуристичном неоновом костюме с голографическими вставками на киберпанк-сцене, в полный рост',
      particle: 'neon', sparks: ['#ff7cf0', '#5af0ff', '#a58bff', '#ffffff', '#ffb0f7'],
    },
    {
      name: 'Золотая легенда', kicker: 'Золотой образ', level: 60, char: 'Хоси', charRole: 'Главная звезда',
      desc: 'Корона, крылья из света и золотое сияние — Хоси становится настоящей звездой сцены.',
      img: 'assets/looks/look-7.webp',
      alt: 'Хоси в белом с золотом платье богини с высоким разрезом, короной и крыльями из света, в полный рост',
      particle: 'gold', sparks: ['#ffe39a', '#fff6d8', '#ffc75a', '#fff0b8', '#ffb45c'],
    },
    {
      name: 'Хрустальная сирена', kicker: 'Ледяной образ', level: 70, char: 'Мидзуки', charRole: 'Ледяная сирена',
      desc: 'Серебряный хвост, кристальный корсет и полярное сияние — Мидзуки замораживает сцену.',
      img: 'assets/looks/look-8.webp',
      alt: 'Мидзуки с серебристо-голубым хвостом в белом кристальном костюме на ледяной сцене, в полный рост',
      particle: 'snow', sparks: ['#bff4ff', '#ffffff', '#76c9ff', '#b8a6ff', '#e8fbff'],
    },
    {
      name: 'Багровая королева', kicker: 'Готический образ', level: 80, char: 'Кагуя', charRole: 'Полуночная королева',
      desc: 'Чёрный корсет, алое кружево и полумесяц — Кагуя правит балом теней и багровых лилий.',
      img: 'assets/looks/look-9.webp',
      alt: 'Кагуя с длинными чёрными волосами в чёрно-красном готическом корсете и юбке с разрезом, в полный рост',
      particle: 'ember', sparks: ['#ff4d75', '#c89bff', '#ff9ab5', '#ffe0a3', '#7d3cff'],
    },
    {
      name: 'Солнечный разряд', kicker: 'Спортивный образ', level: 90, char: 'Хината', charRole: 'Солнечная комета',
      desc: 'Бирюзовый топ, оранжевые шорты и куртка с плеча — Хината зажигает летние улицы.',
      img: 'assets/looks/look-10.webp',
      alt: 'Хината с короткими мятными волосами в бирюзовом топе, оранжевых шортах и куртке на городской сцене, в полный рост',
      particle: 'solar', sparks: ['#3ce8c8', '#ffb347', '#ff7a3d', '#fff3a8', '#ffffff'],
    },
    {
      name: 'Империя феникса', kicker: 'Гранд-финал', level: 100, char: 'Асука', charRole: 'Королева сцены',
      desc: 'Золото, алый шёлк и крылья феникса — Асука зажигает главный финал звёздной сцены.',
      img: 'assets/looks/look-11.webp',
      alt: 'Асука с огненно-рыжими волосами в красно-золотом костюме с крыльями феникса на финальной сцене, в полный рост',
      particle: 'fire', sparks: ['#ffb347', '#ff5a36', '#ffe08a', '#ff8a3d', '#fff3c4'],
    },
  ];

  /* ───────────── Upgrades ───────────── */
  const UPGRADES = [
    {
      id: 'spot', name: 'Софиты', icon: 'i-spot', desc: 'Ярче свет — сильнее клик',
      baseCost: 25, growth: 1.8, max: 60,
      effect: (lvl) => lvl ? `+${lvl} к силе клика` : '+1 к силе клика',
    },
    {
      id: 'auto', name: 'Авто-хлопки', icon: 'i-auto', desc: 'Фанаты хлопают сами',
      baseCost: 40, growth: 1.75, max: 60,
      effect: (lvl) => lvl ? `+${fmtRate(lvl * 0.6)} / сек` : '+0,6 сияния / сек',
    },
    {
      id: 'club', name: 'Фан-клуб', icon: 'i-club', desc: 'Больше фанатов — больше дохода',
      baseCost: 120, growth: 2.3, max: 25,
      effect: (lvl) => lvl ? `+${lvl * 10}% к доходу` : '+10% ко всему доходу',
    },
  ];

  /* ───────────── Small helpers ───────────── */
  const $ = (id) => document.getElementById(id);
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const rand = (min, max) => min + Math.random() * (max - min);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pad2 = (n) => String(n).padStart(2, '0');
  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;

  function stripZeros(str) {
    return str.includes(',') ? str.replace(/0+$/, '').replace(/,$/, '') : str;
  }
  function fmtShort(v) {
    if (v >= 100) return String(Math.floor(v));
    return stripZeros(v.toFixed(v < 10 ? 2 : 1).replace('.', ','));
  }
  function fmtInt(n) {
    n = Math.floor(Math.max(0, Number.isFinite(n) ? n : 0));
    if (n < 100000) return n.toLocaleString('ru-RU');
    if (n < 1e6) return fmtShort(n / 1e3) + ' тыс.';
    if (n < 1e9) return fmtShort(n / 1e6) + ' млн';
    if (n < 1e12) return fmtShort(n / 1e9) + ' млрд';
    if (n < 1e15) return fmtShort(n / 1e12) + ' трлн';
    return fmtShort(n / 1e15) + ' квдрлн';
  }
  function fmtRate(n) {
    if (!Number.isFinite(n)) return '0';
    if (n > 0 && n < 1000) {
      const rounded = Math.round(n * 10) / 10;
      return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace('.', ',');
    }
    return fmtInt(n);
  }
  function fmtMult(n) {
    return n.toFixed(2).replace('.', ',');
  }
  function plural(n, forms) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return forms[0];
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return forms[1];
    return forms[2];
  }
  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }

  /* ───────────── Sound (WebAudio synth) ───────────── */
  const Sound = {
    ctx: null, master: null, enabled: true,
    ensure() {
      if (!this.enabled) return null;
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          this.ctx = new AC();
          this.master = this.ctx.createGain();
          this.master.gain.value = 0.62;
          this.master.connect(this.ctx.destination);
        }
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      } catch (e) { return null; }
      return this.ctx;
    },
    tone(freq, dur, type = 'sine', vol = 0.06, delay = 0, slideTo = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      try {
        const t = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(30, freq), t);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(g);
        g.connect(this.master);
        osc.start(t);
        osc.stop(t + dur + 0.04);
      } catch (e) { /* audio is optional */ }
    },
    click(combo, crit) {
      if (!this.enabled) return;
      const base = 430 + Math.min(30, combo) * 13 + rand(-12, 18);
      if (crit) {
        this.tone(base * 1.2, 0.07, 'triangle', 0.07, 0, base * 1.9);
        this.tone(base * 2.4, 0.12, 'sine', 0.045, 0.045);
        this.tone(base * 3.2, 0.16, 'sine', 0.035, 0.09);
      } else {
        this.tone(base, 0.055, 'triangle', 0.06, 0, base * 1.55);
        this.tone(base * 2, 0.035, 'sine', 0.02, 0.005);
      }
    },
    levelUp() {
      if (!this.enabled) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.16, 'triangle', 0.055, i * 0.065));
    },
    milestone() {
      if (!this.enabled) return;
      [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.06, i * 0.085));
      this.tone(261.63, 0.6, 'sine', 0.035, 0.1);
    },
    ready() {
      if (!this.enabled) return;
      this.tone(987.77, 0.18, 'sine', 0.04, 0);
      this.tone(1318.5, 0.28, 'sine', 0.045, 0.09);
    },
    buy() {
      if (!this.enabled) return;
      this.tone(660, 0.07, 'triangle', 0.055, 0, 880);
      this.tone(1174.7, 0.11, 'sine', 0.035, 0.05);
    },
    select() { if (this.enabled) this.tone(600, 0.05, 'sine', 0.04, 0, 760); },
    unselect() { if (this.enabled) this.tone(520, 0.05, 'sine', 0.03, 0, 430); },
    swap() {
      if (!this.enabled) return;
      this.tone(360, 0.11, 'triangle', 0.06, 0, 560);
      this.tone(720, 0.06, 'sine', 0.025, 0.05);
    },
    hint() {
      if (!this.enabled) return;
      this.tone(880, 0.09, 'sine', 0.04, 0);
      this.tone(1108.7, 0.13, 'sine', 0.04, 0.09);
    },
    solve() {
      if (!this.enabled) return;
      [659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => this.tone(f, 0.25, 'triangle', 0.065, i * 0.085));
      this.tone(523.25, 0.9, 'sine', 0.04, 0.15);
      this.tone(783.99, 0.9, 'sine', 0.035, 0.15);
    },
    fanfare(final) {
      if (!this.enabled) return;
      const notes = final
        ? [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568, 2093]
        : [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568];
      notes.forEach((f, i) => this.tone(f, 0.32, 'triangle', 0.06, i * 0.1));
      [261.63, 329.63, 392, 523.25].forEach((f) => this.tone(f, 1.1, 'sine', 0.028, 0.42 + (final ? 0.12 : 0)));
    },
    fever() {
      if (!this.enabled) return;
      this.tone(180, 0.34, 'sawtooth', 0.035, 0, 900);
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.06, 0.16 + i * 0.06));
    },
    switchLook() {
      if (!this.enabled) return;
      [659.25, 880, 1108.7].forEach((f, i) => this.tone(f, 0.14, 'sine', 0.04, i * 0.06));
    },
    deny() { if (this.enabled) this.tone(190, 0.12, 'triangle', 0.045, 0, 130); },
    reset() {
      if (!this.enabled) return;
      [660, 550, 440, 330].forEach((f, i) => this.tone(f, 0.16, 'sine', 0.045, i * 0.07));
    },
  };


  /* ───────────── Game state ───────────── */
  function defaultState() {
    return {
      v: 2,
      level: 1, progress: 0,
      wallet: 0, totalEarned: 0,
      unlocked: 1, activeLook: 0,
      pendingPuzzle: false, completed: false,
      upgrades: { spot: 0, auto: 0, club: 0 },
      charge: 0, sound: true, clicks: 0, comboBest: 0, combo: 0,
    };
  }
  function intOr(value, fallback) {
    const n = Math.floor(Number(value));
    return Number.isFinite(n) ? n : fallback;
  }
  function sanitizeState(raw) {
    const s = defaultState();
    if (!raw || typeof raw !== 'object') return s;
    s.level = clamp(intOr(raw.level, 1), 1, MAX_LEVEL);
    s.unlocked = clamp(intOr(raw.unlocked, 1), 1, TOTAL_LOOKS);
    s.activeLook = clamp(intOr(raw.activeLook, 0), 0, s.unlocked - 1);
    s.wallet = Math.max(0, Number.isFinite(+raw.wallet) ? +raw.wallet : 0);
    s.totalEarned = Math.max(0, Number.isFinite(+raw.totalEarned) ? +raw.totalEarned : s.wallet);
    s.progress = Math.max(0, Number.isFinite(+raw.progress) ? +raw.progress : 0);
    s.clicks = Math.max(0, intOr(raw.clicks, 0));
    s.comboBest = clamp(intOr(raw.comboBest, 0), 0, 30);
    s.charge = clamp(Number.isFinite(+raw.charge) ? +raw.charge : 0, 0, FEVER_NEED);
    s.sound = raw.sound !== false;

    let ups = raw.upgrades && typeof raw.upgrades === 'object' ? raw.upgrades : {};
    UPGRADES.forEach((u) => {
      s.upgrades[u.id] = clamp(intOr(ups[u.id], 0), 0, u.max);
    });

    // A look unlocks on every 10th level. If the look for this level is still locked,
    // the game waits for the player to solve the puzzle.
    const pendingIndex = s.level / 10;
    if (s.level >= 10 && s.level % 10 === 0 && s.unlocked <= pendingIndex) {
      s.pendingPuzzle = true;
      s.progress = 0;
    }
    s.completed = s.level >= MAX_LEVEL && s.unlocked >= TOTAL_LOOKS;
    if (s.completed) { s.progress = 0; s.pendingPuzzle = false; }
    if (s.level >= MAX_LEVEL && !s.pendingPuzzle && !s.completed) {
      // A finished run from a saved game should never be stuck.
      s.unlocked = TOTAL_LOOKS;
      s.completed = true;
      s.progress = 0;
    }
    return s;
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaultState();
      return sanitizeState(JSON.parse(raw));
    } catch (e) { return defaultState(); }
  }
  let state = loadState();

  const ui = {
    front: null, back: null, lookToken: 0,
    lastClickAt: -99999,
    feverRemaining: 0, feverNotified: false,
    puzzle: null, puzzleTimer: null, pendingAutoOpen: false,
    lastLevelToast: 0, lastSaved: 0,
    resetArmed: false, resetTimer: null,
    modalStack: [],
    viewerIndex: 0,
  };
  const els = {};
  const C_FEVER = 2 * Math.PI * 31;

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      ui.lastSaved = performance.now();
    } catch (e) { /* storage can be unavailable in private mode */ }
  }
  function saveSoon(delay = 500) {
    if (performance.now() - ui.lastSaved > delay) saveState();
  }

  /* ───────────── Economy formulas ───────────── */
  function goalFor(level) { return Math.ceil(9 * Math.pow(level, 1.58)); }
  function lookMultiplier() { return Math.pow(1.25, state.unlocked - 1); }
  function clubMultiplier() { return Math.pow(1.1, state.upgrades.club); }
  function comboMultiplier() { return 1 + 0.035 * Math.min(30, state.combo); }
  function feverActive() { return ui.feverRemaining > 0; }
  function feverMultiplier() { return feverActive() ? FEVER_MULT : 1; }
  function clickBaseValue() {
    return (1 + state.upgrades.spot) * clubMultiplier() * lookMultiplier() * feverMultiplier();
  }
  function clickValueNow(crit = false) {
    return clickBaseValue() * comboMultiplier() * (crit ? CRIT_MULT : 1);
  }
  function autoRateNow() {
    return 0.6 * state.upgrades.auto * clubMultiplier() * lookMultiplier() * feverMultiplier();
  }
  function upgradeCost(u) { return u.baseCost * Math.pow(u.growth, state.upgrades[u.id]); }
  function upgradeMaxed(u) { return state.upgrades[u.id] >= u.max; }
  function activeLook() { return LOOKS[state.activeLook]; }
  function pendingLookIndex() { return clamp(state.level / 10, 1, TOTAL_LOOKS - 1); }
  function nextMilestoneLevel() { return Math.min(MAX_LEVEL, (Math.floor(state.level / 10) + 1) * 10); }

  /* ───────────── Toasts & floating effects ───────────── */
  function showToast(text, iconName = '', cls = '', duration = 2600) {
    if (!els.toasts) return;
    // avoid stacking identical spammy toasts
    const last = els.toasts.lastElementChild;
    if (last && last.dataset.text === text && !last.classList.contains('out')) return;
    const toast = document.createElement('div');
    toast.className = 'toast ' + cls;
    toast.dataset.text = text;
    toast.innerHTML = (iconName ? icon(iconName) : '') + `<span>${text}</span>`;
    els.toasts.appendChild(toast);
    while (els.toasts.children.length > 3) els.toasts.removeChild(els.toasts.firstElementChild);
    setTimeout(() => {
      toast.classList.add('out');
      setTimeout(() => toast.remove(), 320);
    }, duration);
  }

  function floatGain(x, y, amount, crit) {
    const el = document.createElement('span');
    el.className = 'float-gain' + (crit ? ' crit' : '');
    el.textContent = (crit ? 'КРИТ ×5 · +' : '+') + fmtInt(amount) + (crit ? '!' : '');
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.setProperty('--dx', rand(-14, 14) + 'px');
    els.fxLayer.appendChild(el);
    setTimeout(() => el.remove(), crit ? 1250 : 1050);
  }

  function clickBurst(x, y, crit) {
    const ring = document.createElement('span');
    ring.className = 'click-ring' + (crit ? ' crit' : '');
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    els.fxLayer.appendChild(ring);
    setTimeout(() => ring.remove(), 560);
    const glyphs = crit ? ['✦', '★', '✦'] : ['✦', '♥', '♪', '✧'];
    const count = crit ? 4 : 2;
    for (let i = 0; i < count; i++) {
      const g = document.createElement('span');
      g.className = 'click-icon';
      g.textContent = pick(glyphs);
      g.style.left = x + rand(-8, 8) + 'px';
      g.style.top = y + rand(-8, 8) + 'px';
      g.style.fontSize = (crit ? 26 : 18) + rand(-3, 5) + 'px';
      g.style.setProperty('--dx', rand(-42, 42) + 'px');
      g.style.setProperty('--rot', rand(-70, 70) + 'deg');
      g.style.animationDelay = i * 0.04 + 's';
      els.fxLayer.appendChild(g);
      setTimeout(() => g.remove(), 1200);
    }
    if (ambient) ambient.burst(x, y, { count: crit ? 20 : 8, power: crit ? 1.45 : 1, colors: activeLook().sparks });
  }

  /* ───────────── UI: upgrades ───────────── */
  function buildUpgrades() {
    els.upgradeGrid.innerHTML = UPGRADES.map((u) => `
      <button class="upgrade-card" type="button" data-upgrade="${u.id}" title="${u.desc}">
        <span class="upg-top">
          <span class="upg-icon">${icon(u.icon)}</span>
          <span class="upg-lvl">ур. 0</span>
        </span>
        <span class="upg-copy">
          <strong class="upg-name">${u.name}</strong>
          <small class="upg-effect"></small>
        </span>
        <span class="upg-cost">${icon('i-spark')}<span class="upg-cost-value">0</span></span>
      </button>`).join('');
  }
  function updateUpgradeCards() {
    UPGRADES.forEach((u) => {
      const card = els.upgradeGrid.querySelector(`[data-upgrade="${u.id}"]`);
      if (!card) return;
      const lvl = state.upgrades[u.id];
      const maxed = lvl >= u.max;
      const cost = upgradeCost(u);
      const can = !maxed && state.wallet + 1e-9 >= cost;
      card.classList.toggle('can-buy', can);
      card.classList.toggle('is-max', maxed);
      card.disabled = !can;
      card.setAttribute('aria-label', `${u.name}: ${u.desc}. Уровень ${lvl}. ${maxed ? 'Максимум' : 'Цена ' + fmtInt(Math.ceil(cost)) + ' сияния'}`);
      setText(card.querySelector('.upg-lvl'), maxed ? 'МАКС' : `ур. ${lvl}`);
      setText(card.querySelector('.upg-effect'), u.effect(lvl));
      const costBox = card.querySelector('.upg-cost');
      if (maxed) {
        costBox.innerHTML = '<span class="upg-cost-value">МАКС</span>';
      } else {
        costBox.innerHTML = `${icon('i-spark')}<span class="upg-cost-value">${fmtInt(Math.ceil(cost))}</span>`;
      }
    });
  }
  function buyUpgrade(id) {
    const u = UPGRADES.find((x) => x.id === id);
    if (!u) return;
    const lvl = state.upgrades[id];
    if (lvl >= u.max) return;
    const cost = upgradeCost(u);
    if (state.wallet + 1e-9 < cost) { Sound.deny(); return; }
    state.wallet -= cost;
    state.upgrades[id] = lvl + 1;
    Sound.buy();
    if (ambient) {
      const card = els.upgradeGrid.querySelector(`[data-upgrade="${id}"]`);
      if (card) {
        const r = card.getBoundingClientRect();
        ambient.burst(r.left + r.width / 2, r.top + r.height / 2, { count: 9, power: 0.8, colors: activeLook().sparks });
      }
    }
    updateUpgradeCards();
    refreshUI();
    saveSoon(100);
  }

  /* ───────────── UI: timeline ───────────── */
  function renderTimeline() {
    if (!els.timeline) return;
    const pendingIndex = state.pendingPuzzle ? pendingLookIndex() : -1;
    els.timeline.innerHTML = LOOKS.map((look, i) => {
      const unlocked = i < state.unlocked;
      const active = i === state.activeLook;
      const isNext = !unlocked && i === state.unlocked;
      const pending = pendingIndex === i;
      const cls = ['journey-node'];
      if (unlocked) cls.push('unlocked');
      if (active) cls.push('active');
      if (isNext && !pending) cls.push('next');
      if (pending) cls.push('pending');
      const levelText = i === 0 ? '1' : String(i * 10);
      let dot;
      if (unlocked) dot = `<img src="${look.img}" alt="" draggable="false">`;
      else if (pending) dot = icon('i-puzzle');
      else if (isNext) dot = icon('i-spark');
      else dot = icon('i-lock');
      const check = unlocked && !active ? `<span class="node-check">${icon('i-check')}</span>` : '';
      const label = pending ? 'Пазл!' : (isNext ? 'образ' : levelText);
      const aria = unlocked
        ? `Образ ${pad2(i + 1)}: ${look.name}, ${look.char}${active ? ' — сейчас на сцене' : ''}`
        : pending
          ? `Собери пазл и получи образ ${pad2(i + 1)}`
          : `Образ ${pad2(i + 1)} откроется на ${i === 1 ? '10' : i * 10} уровне`;
      return `<button class="${cls.join(' ')}" type="button" data-look="${i}" aria-label="${aria}" title="${unlocked ? look.name : pending ? 'Нажми, чтобы собрать пазл' : 'Уровень ' + (i * 10)}">
        <span class="node-dot">${dot}${check}</span>
        <span class="node-level">${label}</span>
      </button>`;
    }).join('');
  }

  /* ───────────── UI: full refresh ───────────── */
  function refreshUI() {
    if (!els.levelNum) return;
    const pending = state.pendingPuzzle;
    const completed = state.completed;
    const goal = goalFor(state.level);
    const charge = clamp(state.charge, 0, FEVER_NEED);
    const fever = feverActive();

    setText(els.levelNum, String(state.level));
    if (els.levelMax) setText(els.levelMax, `/ ${MAX_LEVEL}`);
    if (els.lookTotal) setText(els.lookTotal, `/ ${pad2(TOTAL_LOOKS)}`);
    setText(els.walletValue, fmtInt(state.wallet));
    setText(els.incomeRate, fmtRate(autoRateNow()));
    setText(els.galleryCount, `${state.unlocked}/${TOTAL_LOOKS}`);

    // progress
    let pct, pLabel, pText;
    if (pending) {
      pct = 1; pLabel = 'Пазл ждёт решения'; pText = 'Пора открыть образ!';
    } else if (completed || state.level >= MAX_LEVEL) {
      pct = 1; pLabel = 'Гранд-финал'; pText = `${MAX_LEVEL} / ${MAX_LEVEL}`;
    } else {
      pct = clamp(state.progress / goal, 0, 1);
      pLabel = `До ${state.level + 1} уровня`;
      pText = `${fmtInt(state.progress)} / ${fmtInt(goal)}`;
    }
    if (els.progressBlock) els.progressBlock.classList.toggle('is-pending', pending);
    els.progressFill.style.width = (pct * 100).toFixed(2) + '%';
    els.progressTrack.classList.toggle('is-full', pct >= 0.999);
    els.progressTrack.setAttribute('aria-valuenow', String(Math.round(pct * 100)));
    setText(els.progressLabel, pLabel);
    setText(els.progressText, pText);

    let note;
    if (pending) {
      note = `<b>Пазл ждёт решения!</b> Собери образ «${LOOKS[pendingLookIndex()].name}» — и он твой.`;
    } else if (completed || state.level >= MAX_LEVEL) {
      note = `<b>Все ${TOTAL_LOOKS} образов открыты!</b> ${ALL_STARS} — легенды сцены. Бис на бис!`;
    } else {
      const nextL = nextMilestoneLevel();
      const away = Math.max(1, nextL - state.level);
      const target = LOOKS[nextL / 10];
      note = `До нового образа «${target.name}» — ${away} ${plural(away, ['уровень', 'уровня', 'уровней'])}`;
    }
    if (els.milestoneNote.dataset.html !== note) {
      els.milestoneNote.dataset.html = note;
      els.milestoneNote.innerHTML = note;
    }

    // multiplier chips
    setText(els.lookMultChip, `образ ×${fmtMult(lookMultiplier())}`);
    els.feverChip.hidden = !fever;

    // main action
    els.clickBtn.classList.toggle('is-pending', pending);
    if (pending) {
      setText(els.clickTitle, 'Собрать образ');
      setText(els.clickSub, 'Лёгкий пазл 2×2 · награда внутри');
    } else {
      setText(els.clickTitle, completed ? 'Бис на бис!' : 'Выступить!');
      setText(els.clickSub, `+${fmtRate(clickValueNow(false))} сияния за клик${fever ? ' · овация ×3' : ''}`);
    }
    setText(els.clickPowerStat, fmtRate(clickBaseValue()));

    // upgrades
    updateUpgradeCards();

    // combo
    const combo = state.combo;
    const cm = comboMultiplier();
    els.comboFill.style.width = clamp(combo / 30, 0, 1) * 100 + '%';
    setText(els.comboText, '×' + fmtMult(cm));
    if (els.comboRow) els.comboRow.classList.toggle('is-hot', combo >= 10);
    setText(els.comboChipVal, '×' + fmtMult(cm));
    els.comboChip.hidden = combo < 2 || pending;
    els.tapHint.hidden = state.clicks > 0 || pending || combo >= 2;

    // fever button
    let feverPctText, feverLabelText;
    if (fever) {
      const ratio = clamp(ui.feverRemaining / FEVER_MS, 0, 1);
      els.feverArc.style.strokeDashoffset = String(C_FEVER * (1 - ratio));
      feverPctText = Math.ceil(ui.feverRemaining / 1000) + 'с';
      feverLabelText = '×3';
      els.feverBtn.classList.add('is-active');
      els.feverBtn.classList.remove('is-ready');
    } else {
      els.feverArc.style.strokeDashoffset = String(C_FEVER * (1 - charge / FEVER_NEED));
      feverPctText = Math.floor(charge) + '%';
      feverLabelText = 'Овация';
      els.feverBtn.classList.toggle('is-ready', charge >= FEVER_NEED);
      els.feverBtn.classList.remove('is-active');
    }
    setText(els.feverPct, feverPctText);
    setText(els.feverLabel, feverLabelText);
    els.feverBtn.setAttribute('aria-label', fever
      ? `Овация активна: тройной доход, осталось ${Math.ceil(ui.feverRemaining / 1000)} секунд`
      : charge >= FEVER_NEED
        ? 'Овация готова! Нажми, чтобы включить тройной доход на 8 секунд'
        : `Овация заряжена на ${Math.floor(charge)} процентов. Заряжается кликами.`);
    document.body.classList.toggle('fever', fever);
  }

  /* ───────────── Look switching ───────────── */
  function preloadNextLook() {
    const next = LOOKS[Math.min(TOTAL_LOOKS - 1, state.unlocked)];
    if (next && next.img !== activeLook().img) {
      const im = new Image();
      im.src = next.img;
    }
  }
  function applyLook(index, opts = {}) {
    const look = LOOKS[index];
    if (!look) return;
    const instant = !!opts.instant;
    document.body.dataset.look = String(index);
    setText(els.lookNumber, pad2(index + 1));
    setText(els.lookKicker, `${look.char} · ${look.kicker}`);
    setText(els.lookName, look.name);
    if (els.cardStamp) setText(els.cardStamp, look.char.toUpperCase());
    if (els.tapHintText) setText(els.tapHintText, `Нажми на ${look.char}`);
    setText(els.lookDesc, look.desc);

    const token = ++ui.lookToken;
    const front = ui.front, back = ui.back;
    if (front && back) {
      if (instant) {
        front.src = look.img;
        front.alt = look.alt;
        back.classList.remove('is-active');
        back.removeAttribute('src');
      } else if (front.getAttribute('src') !== look.img) {
        back.src = look.img;
        back.alt = look.alt;
        back.classList.remove('is-active');
        back.removeAttribute('aria-hidden');
        const swapPortrait = () => {
          if (token !== ui.lookToken) return;
          back.classList.add('is-active');
          front.classList.remove('is-active');
          front.setAttribute('aria-hidden', 'true');
          ui.front = back;
          ui.back = front;
        };
        if (back.decode) back.decode().then(() => requestAnimationFrame(swapPortrait)).catch(() => requestAnimationFrame(swapPortrait));
        else requestAnimationFrame(swapPortrait);
        if (typeof els.lookName.animate === 'function') {
          els.lookName.animate(
            [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 520, easing: 'cubic-bezier(.2,.85,.3,1)' }
          );
        }
      }
    }
    els.portraitCard.setAttribute('aria-label', `${look.char} — ${look.name}. Нажми, чтобы выступить и получить сияние`);
    if (ambient) {
      ambient.setTheme(look);
      if (!instant) ambient.burst(window.innerWidth * 0.42, window.innerHeight * 0.42, { count: 24, power: 1.1, colors: look.sparks });
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', '#100724');
    preloadNextLook();
  }
  function setActiveLook(index) {
    if (index < 0 || index >= state.unlocked) return false;
    if (index === state.activeLook) { showToast('Этот образ уже на сцене', 'i-spark'); return false; }
    state.activeLook = index;
    applyLook(index);
    renderTimeline();
    renderGallery();
    refreshUI();
    saveState();
    Sound.switchLook();
    showToast(`Образ «${LOOKS[index].name}» на сцене!`, 'i-spark');
    return true;
  }

  /* ───────────── Full-body look viewer ───────────── */
  function renderViewer(index) {
    const look = LOOKS[index];
    if (!look) return;
    ui.viewerIndex = index;
    els.lookViewerImg.src = look.img;
    els.lookViewerImg.alt = look.alt;
    setText(els.viewerEyebrow, `ОБРАЗ ${pad2(index + 1)} / ${pad2(TOTAL_LOOKS)} · ${look.char.toUpperCase()}`);
    setText(els.viewerKicker, look.kicker);
    setText(els.viewerName, look.name);
    setText(els.viewerDesc, look.desc);
    setText(els.viewerCharPill, look.char);
    setText(els.viewerRoleChip, look.charRole);
    setText(els.viewerLevelChip, index === 0 ? 'Уровень 1' : `Уровень ${index * 10}`);
    const isActive = index === state.activeLook;
    els.viewerApplyBtn.disabled = isActive;
    els.viewerApplyBtn.innerHTML = isActive
      ? `${icon('i-check')} Уже на сцене`
      : `Надеть на сцену ${icon('i-arrow')}`;
    const many = state.unlocked > 1;
    els.lookPrevBtn.hidden = !many;
    els.lookNextBtn.hidden = !many;
    els.viewerHint.textContent = many
      ? 'Листай стрелками или клавишами ← →, чтобы рассмотреть другие открытые образы.'
      : 'Новые образы и звёзды откроются на следующих рубежах — продолжай выступать!';
  }
  function openLookViewer(index) {
    if (!els.lookModal) return;
    const idx = clamp(Math.round(Number(index) || 0), 0, state.unlocked - 1);
    renderViewer(idx);
    openModal('lookModal', '#lookCloseBtn');
    Sound.select();
  }
  function stepViewer(dir) {
    if (state.unlocked <= 1) return;
    const cur = clamp(Number.isInteger(ui.viewerIndex) ? ui.viewerIndex : state.activeLook, 0, state.unlocked - 1);
    const next = (cur + dir + state.unlocked) % state.unlocked;
    renderViewer(next);
    Sound.switchLook();
  }

  /* ───────────── Modals ───────────── */
  function anyModalOpen() { return ui.modalStack.length > 0; }
  function openModal(id, focusSelector) {
    const el = $(id);
    if (!el || !el.hidden) return;
    el.hidden = false;
    if (!ui.modalStack.includes(id)) ui.modalStack.push(id);
    document.body.classList.add('modal-open');
    const target = (focusSelector && el.querySelector(focusSelector)) ||
      el.querySelector('.btn.primary:not([disabled])') ||
      el.querySelector('button:not([disabled])');
    setTimeout(() => { if (!el.hidden && target) { try { target.focus({ preventScroll: true }); } catch (e) {} } }, 70);
  }
  function closeModal(id) {
    const el = $(id);
    if (!el || el.hidden) return;
    el.hidden = true;
    ui.modalStack = ui.modalStack.filter((x) => x !== id);
    if (!ui.modalStack.length) {
      document.body.classList.remove('modal-open');
      if (ui.pendingAutoOpen && state.pendingPuzzle && !ui.puzzle) {
        ui.pendingAutoOpen = false;
        clearTimeout(ui.puzzleTimer);
        ui.puzzleTimer = setTimeout(() => { if (state.pendingPuzzle && !anyModalOpen()) openPuzzle(); }, 420);
      }
    }
  }
  function closeTopModal() {
    const top = ui.modalStack[ui.modalStack.length - 1];
    if (!top) return;
    if (top === 'puzzleModal') {
      if (ui.puzzle && ui.puzzle.solved) {
        if (ui.puzzle.revealShown) closeReveal();
      } else {
        closePuzzle();
      }
    } else if (top === 'galleryModal') closeModal('galleryModal');
    else if (top === 'howModal') closeModal('howModal');
    else if (top === 'lookModal') closeModal('lookModal');
  }

  /* ───────────── Gallery ───────────── */
  function renderGallery() {
    if (!els.galleryGrid) return;
    const pendingIndex = state.pendingPuzzle ? pendingLookIndex() : -1;
    els.gallerySub.textContent = state.pendingPuzzle
      ? `Пазл ждёт решения! Собери образ «${LOOKS[pendingIndex].name}», чтобы продолжить путь.`
      : state.completed
        ? `Все ${TOTAL_LOOKS} образов открыты! ${ALL_STARS} — легенды сцены.`
        : `Открыто ${state.unlocked} из ${TOTAL_LOOKS} образов. Новый образ — на каждом десятом уровне!`;

    els.galleryGrid.innerHTML = LOOKS.map((look, i) => {
      const unlocked = i < state.unlocked;
      const active = i === state.activeLook;
      const pending = pendingIndex === i;
      const num = `Образ ${pad2(i + 1)}`;
      if (unlocked) {
        return `<button class="gallery-item unlocked${active ? ' active' : ''}" type="button" data-gallery="${i}" aria-label="${num}: ${look.name}, ${look.char}${active ? ' — сейчас на сцене' : '. Рассмотреть в полный рост'}">
          <img src="${look.img}" alt="" loading="lazy" draggable="false">
          <span class="gallery-shade"></span>
          <span class="gallery-num">${num}</span>
          ${active ? `<span class="gallery-state">${icon('i-check')}</span>` : ''}
          <span class="gallery-body">
            <span class="gallery-kicker">${look.char} · ${look.kicker}</span>
            <strong class="gallery-name">${look.name}</strong>
            <span class="gallery-desc">${look.desc}</span>
            <span class="gallery-action">${active ? 'На сцене · смотреть' : 'Весь рост'}</span>
          </span>
        </button>`;
      }
      return `<button class="gallery-item locked${pending ? ' is-next' : ''}" type="button" data-gallery="${i}" aria-label="${pending ? 'Собрать пазл и открыть новый образ' : `Секретный образ. Откроется на ${i * 10} уровне`}">
        <img src="${look.img}" alt="" loading="lazy" aria-hidden="true" draggable="false">
        <span class="gallery-shade"></span>
        <span class="gallery-num">${num}</span>
        <span class="gallery-lock-cover">
          <span class="lock-orb">${icon(pending ? 'i-puzzle' : 'i-lock')}</span>
          <b>${pending ? 'Пазл ждёт!' : 'Секретный образ'}</b>
          <span>${pending ? 'Нажми, чтобы собрать' : `Откроется на ${i * 10} уровне`}</span>
        </span>
        <span class="gallery-body">
          <span class="gallery-kicker">${pending ? 'Награда за пазл' : 'Скоро на сцене'}</span>
          <strong class="gallery-name">${pending ? 'Новый образ' : '???'}</strong>
        </span>
      </button>`;
    }).join('');
  }
  function openGallery() {
    renderGallery();
    openModal('galleryModal', '.gallery-item.active, .gallery-item.unlocked, .gallery-item.is-next');
  }

  function armReset() {
    if (!ui.resetArmed) {
      ui.resetArmed = true;
      els.resetBtn.classList.add('is-armed');
      els.resetLabel.textContent = 'Точно сбросить? Нажми ещё раз';
      clearTimeout(ui.resetTimer);
      ui.resetTimer = setTimeout(disarmReset, 3200);
      return;
    }
    clearTimeout(ui.resetTimer);
    disarmReset();
    resetGame();
  }
  function disarmReset() {
    ui.resetArmed = false;
    els.resetBtn.classList.remove('is-armed');
    els.resetLabel.textContent = 'Сбросить прогресс';
  }
  function resetGame() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
    state = defaultState();
    ui.feverRemaining = 0;
    ui.feverNotified = false;
    ui.puzzle = null;
    ui.pendingAutoOpen = false;
    ui.lastClickAt = -99999;
    clearTimeout(ui.puzzleTimer);
    closeModal('puzzleModal');
    closeModal('galleryModal');
    closeModal('howModal');
    closeModal('lookModal');
    ui.viewerIndex = 0;
    document.body.classList.remove('fever', 'modal-open');
    if (els.revealView) els.revealView.hidden = true;
    if (els.puzzlePlayView) els.puzzlePlayView.hidden = false;
    applyLook(0, { instant: true });
    renderTimeline();
    renderGallery();
    refreshUI();
    saveState();
    Sound.reset();
    showToast('Прогресс сброшен — новая история начинается!', 'i-spark', 'gold', 3000);
  }

  /* ───────────── Puzzle: very easy 2×2 swap ───────────── */
  const TILE_NAMES = ['верхняя левая', 'верхняя правая', 'нижняя левая', 'нижняя правая'];
  function tileBgPosition(value) {
    return `${(value % 2) * 100}% ${value < 2 ? 0 : 100}%`;
  }
  function minPuzzleSwaps(tiles) {
    const seen = [false, false, false, false];
    let cycles = 0;
    for (let i = 0; i < 4; i++) {
      if (seen[i]) continue;
      cycles++;
      let j = i;
      while (!seen[j]) { seen[j] = true; j = tiles[j]; }
    }
    return 4 - cycles;
  }
  function updatePuzzleCounter() {
    const p = ui.puzzle;
    if (!p) return;
    const left = minPuzzleSwaps(p.tiles);
    setText(els.puzzleCounter, left === 0
      ? 'Готово! ✦'
      : left === 1
        ? 'Остался 1 обмен'
        : `Осталось ${left} ${plural(left, ['обмен', 'обмена', 'обменов'])}`);
  }
  function updateTileEls(animatePositions = []) {
    const p = ui.puzzle;
    if (!p) return;
    const tiles = els.puzzleGrid.querySelectorAll('.puzzle-tile');
    tiles.forEach((tile, pos) => {
      tile.style.backgroundPosition = tileBgPosition(p.tiles[pos]);
      tile.classList.toggle('is-selected', p.selected === pos);
      tile.setAttribute('aria-pressed', p.selected === pos ? 'true' : 'false');
      tile.classList.remove('is-hint');
      if (animatePositions.includes(pos) && tile.animate) {
        tile.animate(
          [{ transform: 'scale(.92)', filter: 'brightness(1.25)' }, { transform: 'scale(1)', filter: 'brightness(1)' }],
          { duration: 320, easing: 'cubic-bezier(.2,1.1,.3,1)' }
        );
      }
    });
    els.puzzleGrid.classList.toggle('is-solved', p.solved);
  }
  function openPuzzle() {
    if (!state.pendingPuzzle || ui.puzzle) return;
    if (anyModalOpen()) {
      if (!ui.modalStack.includes('puzzleModal')) ui.pendingAutoOpen = true;
      return;
    }
    clearTimeout(ui.puzzleTimer);
    ui.pendingAutoOpen = false;
    const lookIndex = pendingLookIndex();
    const look = LOOKS[lookIndex];
    const isFinal = lookIndex === TOTAL_LOOKS - 1;
    const p = {
      lookIndex, tiles: [0, 1, 2, 3], selected: null, swaps: 0,
      locked: false, solved: false, revealShown: false,
      hintTimer: null, revealTimer: null,
    };
    // Swap exactly two adjacent tiles. One swap is always enough to solve it.
    const pair = pick([[0, 1], [2, 3], [0, 2], [1, 3]]);
    [p.tiles[pair[0]], p.tiles[pair[1]]] = [p.tiles[pair[1]], p.tiles[pair[0]]];
    ui.puzzle = p;

    setText(els.puzzleEyebrow, isFinal ? 'ЛЁГКИЙ ПАЗЛ · 2 × 2 · ГРАНД-ФИНАЛ' : `ЛЁГКИЙ ПАЗЛ · 2 × 2 · УРОВЕНЬ ${state.level}`);
    setText(els.puzzleTitle, isFinal ? 'Собери гранд-финал' : 'Собери новый образ');
    els.puzzleLead.innerHTML = `${look.char} примеряет новый образ <b>«${look.name}»</b>. Две детали картинки перепутаны местами — поменяй их, и награда твоя!`;
    setText(els.puzzleReward, `Образ «${look.name}»`);
    els.puzzlePlayView.hidden = false;
    els.revealView.hidden = true;
    els.revealView.classList.remove('is-final');
    els.puzzleFlash.classList.remove('go');
    els.puzzleGrid.classList.remove('is-solved');
    els.puzzleGrid.style.setProperty('--tile-img', `url("${look.img}")`);
    els.puzzleGrid.innerHTML = p.tiles.map((value, pos) => `
      <button class="puzzle-tile" type="button" data-pos="${pos}" aria-pressed="false"
        aria-label="Деталь пазла: ${TILE_NAMES[pos]}"
        style="background-image:url('${look.img}');background-position:${tileBgPosition(value)}"></button>`).join('');
    updatePuzzleCounter();
    showModalPuzzle();
  }
  function showModalPuzzle() {
    openModal('puzzleModal', '#puzzleGrid .puzzle-tile');
  }
  function onTileClick(pos) {
    const p = ui.puzzle;
    if (!p || p.locked || p.solved) return;
    if (p.selected === null) {
      p.selected = pos;
      updateTileEls();
      Sound.select();
      return;
    }
    if (p.selected === pos) {
      p.selected = null;
      updateTileEls();
      Sound.unselect();
      return;
    }
    const a = p.selected, b = pos;
    p.selected = null;
    [p.tiles[a], p.tiles[b]] = [p.tiles[b], p.tiles[a]];
    p.swaps++;
    updateTileEls([a, b]);
    Sound.swap();
    updatePuzzleCounter();
    if (p.tiles.every((v, i) => v === i)) solveCurrentPuzzle();
  }
  function showPuzzleHint() {
    const p = ui.puzzle;
    if (!p || p.locked || p.solved) return;
    let i = -1;
    for (let k = 0; k < 4; k++) { if (p.tiles[k] !== k) { i = k; break; } }
    if (i < 0) return;
    const j = p.tiles.indexOf(i);
    const tiles = els.puzzleGrid.querySelectorAll('.puzzle-tile');
    [i, j].forEach((idx) => {
      const tile = tiles[idx];
      if (!tile) return;
      tile.classList.remove('is-hint');
      void tile.offsetWidth;
      tile.classList.add('is-hint');
    });
    Sound.hint();
    clearTimeout(p.hintTimer);
    p.hintTimer = setTimeout(() => {
      els.puzzleGrid.querySelectorAll('.is-hint').forEach((t) => t.classList.remove('is-hint'));
    }, 1320);
  }
  function solveCurrentPuzzle() {
    const p = ui.puzzle;
    if (!p || p.solved) return;
    p.solved = true;
    p.locked = true;
    p.selected = null;
    clearTimeout(p.hintTimer);
    updateTileEls();
    updatePuzzleCounter();
    els.puzzleFlash.classList.remove('go');
    void els.puzzleFlash.offsetWidth;
    els.puzzleFlash.classList.add('go');
    Sound.solve();
    completePuzzle(p.lookIndex);
    p.revealTimer = setTimeout(() => {
      if (ui.puzzle === p && ui.modalStack.includes('puzzleModal')) showReveal();
    }, 720);
  }
  function showReveal() {
    const p = ui.puzzle;
    if (!p) return;
    const look = LOOKS[p.lookIndex];
    const isFinal = p.lookIndex === TOTAL_LOOKS - 1;
    els.puzzlePlayView.hidden = true;
    els.revealView.hidden = false;
    els.revealView.classList.toggle('is-final', isFinal);
    els.revealImg.src = look.img;
    els.revealImg.alt = look.alt;
    setText(els.revealEyebrow, isFinal ? 'ПАЗЛ СОБРАН · ГРАНД-ФИНАЛ' : `ПАЗЛ СОБРАН · УРОВЕНЬ ${state.level}`);
    setText(els.revealKicker, `${look.char} · ${look.kicker}`);
    setText(els.revealName, look.name);
    setText(els.revealDesc, look.desc);
    setText(els.revealStamp, `Образ ${pad2(p.lookIndex + 1)} / ${pad2(TOTAL_LOOKS)}`);
    setText(els.revealLevelChip, isFinal ? `${MAX_LEVEL} уровень · все образы открыты` : `${state.level} уровень достигнут`);
    setText(els.revealNote, isFinal
      ? `Все ${TOTAL_LOOKS} образов открыты! ${ALL_STARS} — настоящие легенды сцены.`
      : `Образ ${pad2(p.lookIndex + 1)} из ${pad2(TOTAL_LOOKS)} · бонус +25% к сиянию уже действует!`);
    els.revealBtn.innerHTML = (isFinal ? 'Зажечь гранд-финал ' : 'На сцену ') + icon('i-arrow');
    p.revealShown = true;
    const card = els.puzzleModal.querySelector('.puzzle-card');
    if (card) card.scrollTop = 0;
    Sound.fanfare(isFinal);
    if (confetti) confetti.celebrate(isFinal ? 1.6 : 1.0);
    setTimeout(() => { try { els.revealBtn.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }
  function closeReveal() {
    const p = ui.puzzle;
    const isFinal = !!(p && p.lookIndex === TOTAL_LOOKS - 1);
    const name = activeLook().name;
    if (p) clearTimeout(p.revealTimer);
    closeModal('puzzleModal');
    ui.puzzle = null;
    els.revealView.hidden = true;
    els.puzzlePlayView.hidden = false;
    els.revealView.classList.remove('is-final');
    showToast(
      isFinal ? `Гранд-финал! Все ${TOTAL_LOOKS} образов открыты. ${ALL_STARS} — легенды сцены!` : `Новый образ «${name}» уже на сцене! +25% к сиянию.`,
      isFinal ? 'i-star' : 'i-spark', 'gold', isFinal ? 4200 : 3200
    );
    if (window.innerWidth <= 900) window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshUI();
    saveState();
    if (isFinal && ambient) ambient.burst(window.innerWidth * 0.42, window.innerHeight * 0.42, { count: 38, power: 1.35, colors: LOOKS[TOTAL_LOOKS - 1].sparks });
  }
  function closePuzzle() {
    const p = ui.puzzle;
    if (p && p.solved) return;
    if (p) { clearTimeout(p.hintTimer); clearTimeout(p.revealTimer); }
    closeModal('puzzleModal');
    ui.puzzle = null;
    els.revealView.hidden = true;
    els.puzzlePlayView.hidden = false;
    refreshUI();
    showToast('Пазл ждёт тебя! Нажми «Собрать образ», когда будешь готова.', 'i-puzzle', '', 3200);
  }

  /* ───────────── Levels, milestone & wallet ───────────── */
  function processLevelUps() {
    let gained = 0, pendingNow = false;
    while (state.level < MAX_LEVEL && state.progress >= goalFor(state.level)) {
      state.progress -= goalFor(state.level);
      state.level++;
      gained++;
      if (state.level % 10 === 0) {
        const lookIndex = state.level / 10;
        if (state.unlocked <= lookIndex) {
          state.pendingPuzzle = true;
          state.progress = 0;
          pendingNow = true;
          break;
        }
      }
    }
    if (state.level >= MAX_LEVEL) {
      state.level = MAX_LEVEL;
      if (state.pendingPuzzle || state.completed) state.progress = 0;
    }
    if (pendingNow) onMilestoneReached(gained);
    else if (gained > 0) onLevelUp(gained);
  }
  function applyGain(amount) {
    if (!(amount > 0) || state.pendingPuzzle) return;
    state.wallet += amount;
    state.totalEarned += amount;
    if (state.level < MAX_LEVEL) {
      state.progress += amount;
      processLevelUps();
    }
  }
  function bumpLevelNumber() {
    els.levelNum.classList.remove('bump');
    void els.levelNum.offsetWidth;
    els.levelNum.classList.add('bump');
  }
  function onLevelUp(gained) {
    bumpLevelNumber();
    Sound.levelUp();
    const now = performance.now();
    if (now - ui.lastLevelToast > 620) {
      ui.lastLevelToast = now;
      const text = gained > 1
        ? `Уровень ${state.level}! · +${gained} ${plural(gained, ['уровень', 'уровня', 'уровней'])}`
        : `Уровень ${state.level}!`;
      showToast(text, 'i-spark');
    }
    if (ambient && gained > 0) {
      const r = els.levelNum.getBoundingClientRect();
      ambient.burst(r.left + r.width / 2, r.top + r.height / 2, { count: 8 + Math.min(8, gained * 3), power: 0.9, colors: activeLook().sparks });
    }
    refreshUI();
    saveSoon(250);
  }
  function onMilestoneReached(gained) {
    bumpLevelNumber();
    ui.lastLevelToast = performance.now();
    Sound.milestone();
    const lookIndex = pendingLookIndex();
    const look = LOOKS[lookIndex];
    renderTimeline();
    refreshUI();
    saveState();
    const isFinal = lookIndex === TOTAL_LOOKS - 1;
    const text = isFinal
      ? `Уровень ${MAX_LEVEL}! Гранд-финал совсем рядом — собери образ «${look.name}»!`
      : `Уровень ${state.level}! ${look.char} готовит образ «${look.name}» — реши лёгкий пазл 2×2.`;
    showToast(text, 'i-puzzle', 'gold', 4400);
    clearTimeout(ui.puzzleTimer);
    ui.puzzleTimer = setTimeout(() => {
      if (!state.pendingPuzzle || ui.puzzle) return;
      if (anyModalOpen()) ui.pendingAutoOpen = true;
      else openPuzzle();
    }, 1000);
  }
  function completePuzzle(lookIndex) {
    if (!state.pendingPuzzle) return;
    state.pendingPuzzle = false;
    state.unlocked = Math.max(state.unlocked, lookIndex + 1);
    state.activeLook = lookIndex;
    state.progress = 0;
    state.combo = 0;
    if (state.level >= MAX_LEVEL) {
      state.level = MAX_LEVEL;
      if (state.unlocked >= TOTAL_LOOKS) state.completed = true;
    }
    applyLook(lookIndex);
    renderTimeline();
    renderGallery();
    refreshUI();
    saveState();
  }

  /* ───────────── Fever (Овация) ───────────── */
  function spawnStageFlash() {
    const el = document.createElement('div');
    el.className = 'stage-flash';
    els.fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 980);
  }
  function spawnFeverBanner(text) {
    const el = document.createElement('div');
    el.className = 'fever-banner';
    el.textContent = text;
    els.fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 1800);
  }
  function onFeverReady() {
    if (ui.feverNotified) return;
    ui.feverNotified = true;
    Sound.ready();
    showToast('Овация готова! Нажми на молнию — ×3 к доходу на 8 секунд.', 'i-bolt', 'gold', 3600);
  }
  function activateFever() {
    if (anyModalOpen() || state.pendingPuzzle) return;
    if (feverActive()) return;
    if (state.charge < FEVER_NEED - 0.001) {
      Sound.deny();
      els.feverBtn.classList.remove('shake');
      void els.feverBtn.offsetWidth;
      els.feverBtn.classList.add('shake');
      showToast(`Овация заряжена на ${Math.floor(state.charge)}%. Кликай по Хоси, чтобы ускорить!`, 'i-bolt');
      return;
    }
    state.charge = 0;
    ui.feverRemaining = FEVER_MS;
    ui.feverNotified = false;
    document.body.classList.add('fever');
    Sound.fever();
    spawnStageFlash();
    spawnFeverBanner('ОВАЦИЯ ×3!');
    if (ambient) ambient.burst(window.innerWidth / 2, window.innerHeight * 0.44, { count: 42, power: 1.45, colors: activeLook().sparks });
    refreshUI();
    saveSoon(120);
  }
  function endFever() {
    ui.feverRemaining = 0;
    document.body.classList.remove('fever');
    refreshUI();
  }

  /* ───────────── Main click ───────────── */
  function handleStageClick(ev, fromArt) {
    if (anyModalOpen()) return;
    if (state.pendingPuzzle) {
      openPuzzle();
      return;
    }
    const now = performance.now();
    const chain = state.combo > 0 && (now - ui.lastClickAt) < 2000;
    state.combo = chain ? Math.min(30, state.combo + 1) : 1;
    ui.lastClickAt = now;
    state.clicks++;
    if (state.combo > state.comboBest) state.comboBest = state.combo;

    const crit = Math.random() < CRIT_CHANCE;
    const value = clickValueNow(crit);
    let x, y;
    if (ev && Number.isFinite(ev.clientX) && (ev.clientX > 0 || ev.clientY > 0)) {
      x = ev.clientX; y = ev.clientY;
    } else {
      const r = (fromArt ? els.portraitCard : els.clickBtn).getBoundingClientRect();
      x = r.left + r.width * (fromArt ? 0.5 : 0.7);
      y = r.top + r.height * (fromArt ? 0.38 : 0.5);
    }

    applyGain(value);
    if (!feverActive() && !state.pendingPuzzle) {
      const prev = state.charge;
      state.charge = Math.min(FEVER_NEED, state.charge + FEVER_PER_CLICK);
      if (prev < FEVER_NEED && state.charge >= FEVER_NEED) onFeverReady();
    }
    floatGain(x, y, value, crit);
    clickBurst(x, y, crit);
    Sound.click(state.combo, crit);
    if (fromArt && els.portraitImgs.animate) {
      els.portraitImgs.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.018)' }, { transform: 'scale(1)' }],
        { duration: 190, easing: 'ease-out' }
      );
    }
    els.tapHint.hidden = true;
    refreshUI();
    saveSoon(700);
  }

  /* ───────────── Ambient particles (canvas) ───────────── */
  const TAU = Math.PI * 2;
  const PARTICLE_MODES = {
    sakura:  { shapes: ['petal', 'petal', 'petal', 'star'], dir: 'fall', minSize: 6, maxSize: 13, vmin: 24, vmax: 56, driftMin: -26, driftMax: -2, rot: 0.9, count: 28, minAlpha: 0.4, maxAlpha: 0.82, swayMin: 8, swayMax: 24 },
    bubbles: { shapes: ['bubble', 'bubble', 'bubble', 'star'], dir: 'rise', minSize: 4, maxSize: 15, vmin: 18, vmax: 44, driftMin: -6, driftMax: 6, rot: 0.2, count: 24, minAlpha: 0.24, maxAlpha: 0.6, swayMin: 4, swayMax: 12 },
    leaves:  { shapes: ['leaf', 'leaf', 'leaf', 'star'], dir: 'fall', minSize: 7, maxSize: 15, vmin: 30, vmax: 68, driftMin: -32, driftMax: -4, rot: 1.1, count: 22, minAlpha: 0.5, maxAlpha: 0.9, swayMin: 10, swayMax: 28 },
    stars:   { shapes: ['star', 'star', 'dust', 'star'], dir: 'drift', minSize: 2, maxSize: 7, vmin: 3, vmax: 11, rot: 0.1, count: 54, minAlpha: 0.32, maxAlpha: 0.92, swayMin: 1, swayMax: 5 },
    dream:   { shapes: ['heart', 'bubble', 'heart', 'star'], dir: 'rise', minSize: 5, maxSize: 12, vmin: 14, vmax: 34, driftMin: -5, driftMax: 5, rot: 0.35, count: 24, minAlpha: 0.3, maxAlpha: 0.72, swayMin: 4, swayMax: 12 },
    neon:    { shapes: ['shard', 'star', 'shard', 'shard'], dir: 'fall', minSize: 4, maxSize: 9, vmin: 70, vmax: 150, driftMin: -12, driftMax: 2, rot: 0.25, count: 24, minAlpha: 0.42, maxAlpha: 0.86, swayMin: 0, swayMax: 4 },
    gold:    { shapes: ['star', 'diamond', 'dust', 'star'], dir: 'rise', minSize: 2.5, maxSize: 8, vmin: 10, vmax: 36, driftMin: -4, driftMax: 4, rot: 0.3, count: 36, minAlpha: 0.32, maxAlpha: 0.95, swayMin: 4, swayMax: 12 },
    snow:    { shapes: ['star', 'dust', 'diamond', 'star'], dir: 'fall', minSize: 3, maxSize: 9, vmin: 20, vmax: 48, driftMin: -10, driftMax: 10, rot: 0.7, count: 34, minAlpha: 0.34, maxAlpha: 0.9, swayMin: 8, swayMax: 22 },
    ember:   { shapes: ['dust', 'diamond', 'star'], dir: 'rise', minSize: 2.5, maxSize: 7, vmin: 12, vmax: 38, driftMin: -8, driftMax: 8, rot: 0.5, count: 34, minAlpha: 0.3, maxAlpha: 0.92, swayMin: 6, swayMax: 18 },
    solar:   { shapes: ['star', 'dust', 'diamond', 'star'], dir: 'rise', minSize: 2.5, maxSize: 8, vmin: 16, vmax: 44, driftMin: -9, driftMax: 9, rot: 0.4, count: 32, minAlpha: 0.32, maxAlpha: 0.94, swayMin: 6, swayMax: 18 },
    fire:    { shapes: ['diamond', 'dust', 'star', 'dust'], dir: 'rise', minSize: 2.5, maxSize: 8, vmin: 16, vmax: 46, driftMin: -10, driftMax: 10, rot: 0.45, count: 38, minAlpha: 0.32, maxAlpha: 0.95, swayMin: 6, swayMax: 20 },
  };
  class AmbientField {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.parts = [];
      this.modeName = 'sakura';
      this.mode = PARTICLE_MODES.sakura;
      this.colors = LOOKS[0].sparks.slice();
      this.w = 0; this.h = 0; this.dpr = 1; this.time = 0;
      this.resize();
    }
    resize() {
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
      this.fillAmbient(true);
    }
    targetCount() {
      const scale = this.w < 700 ? 0.52 : this.w < 1100 ? 0.8 : 1;
      return Math.round(this.mode.count * scale);
    }
    setTheme(look) {
      this.modeName = PARTICLE_MODES[look.particle] ? look.particle : 'sakura';
      this.mode = PARTICLE_MODES[this.modeName];
      this.colors = look.sparks.slice();
      this.fillAmbient(true);
    }
    fillAmbient(initial) {
      this.parts = this.parts.filter((p) => p.kind === 'burst');
      const target = this.targetCount();
      for (let i = 0; i < target; i++) this.parts.push(this.makeAmbient(initial));
    }
    makeAmbient(initial = true) {
      const m = this.mode;
      const p = {
        kind: 'ambient', shape: pick(m.shapes), color: pick(this.colors),
        size: rand(m.minSize, m.maxSize), alpha: rand(m.minAlpha, m.maxAlpha),
        rot: rand(0, TAU), vr: rand(-m.rot, m.rot), age: rand(0, 12), phase: rand(0, TAU),
        sway: rand(m.swayMin, m.swayMax), freq: rand(0.45, 1.25),
        x: 0, y: 0, vx: 0, vy: 0, life: 1, maxLife: 1, gravity: 0, drag: 0.99,
      };
      if (m.dir === 'fall') {
        p.x = rand(-10, this.w + 10);
        p.y = initial ? rand(-30, this.h) : rand(-80, -15);
        p.vy = rand(m.vmin, m.vmax);
        p.vx = rand(m.driftMin, m.driftMax);
      } else if (m.dir === 'rise') {
        p.x = rand(0, this.w);
        p.y = initial ? rand(0, this.h) : rand(this.h + 15, this.h + 85);
        p.vy = -rand(m.vmin, m.vmax);
        p.vx = rand(m.driftMin, m.driftMax);
      } else {
        p.x = rand(0, this.w);
        p.y = rand(0, this.h);
        const a = rand(0, TAU), sp = rand(m.vmin, m.vmax);
        p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp;
        p.rot = rand(-0.3, 0.3);
      }
      return p;
    }
    burst(x, y, opts = {}) {
      if (!this.ctx) return;
      const colors = opts.colors || this.colors;
      const n = opts.count || 8;
      const power = opts.power || 1;
      for (let i = 0; i < n; i++) {
        const a = rand(-Math.PI * 0.96, -Math.PI * 0.04);
        const sp = rand(75, 250) * power;
        const life = rand(0.55, 1.05);
        this.parts.push({
          kind: 'burst', shape: pick(['star', 'star', 'dust', 'star', i % 5 === 0 ? 'heart' : 'star']),
          color: pick(colors), size: rand(3.5, 8.5) * (power > 1.2 ? 1.12 : 1),
          x: x + rand(-6, 6), y: y + rand(-6, 6),
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          rot: rand(0, TAU), vr: rand(-6, 6), age: 0, life, maxLife: life,
          gravity: 185, drag: 0.975, alpha: 1, phase: 0, sway: 0, freq: 0,
        });
      }
    }
    update(dt) {
      if (!this.ctx || this.w === 0) return;
      this.time += dt;
      for (let i = this.parts.length - 1; i >= 0; i--) {
        const p = this.parts[i];
        p.age += dt;
        if (p.kind === 'ambient') {
          p.x += (p.vx + Math.sin(p.age * p.freq * 1.6 + p.phase) * p.sway) * dt;
          p.y += p.vy * dt;
          p.rot += p.vr * dt;
          if (p.y > this.h + 70 || p.y < -95 || p.x < -95 || p.x > this.w + 95) this.parts[i] = this.makeAmbient(false);
        } else {
          p.vy += p.gravity * dt;
          p.vx *= 1 - 1.1 * dt;
          p.vy *= 1 - 0.45 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rot += p.vr * dt;
          p.life -= dt;
          if (p.life <= 0 || p.y > this.h + 70) this.parts.splice(i, 1);
        }
      }
      this.draw();
    }
    draw() {
      const ctx = this.ctx;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      const lightMode = ['stars', 'neon', 'gold', 'snow', 'ember', 'solar', 'fire'].includes(this.modeName);
      for (const p of this.parts) {
        const s = p.size;
        let alpha = p.alpha;
        if (p.kind === 'burst') alpha = clamp(p.life / p.maxLife, 0, 1) * 1.15;
        else if (lightMode) alpha *= 0.68 + 0.32 * Math.sin(this.time * 1.8 + p.phase);
        if (alpha <= 0.01) continue;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;
        const glow = p.kind === 'burst' || lightMode;
        if (glow) { ctx.shadowColor = p.color; ctx.shadowBlur = p.kind === 'burst' ? 12 : 7; }
        switch (p.shape) {
          case 'petal': {
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.85, s * 0.55, 0, s);
            ctx.bezierCurveTo(-s * 0.85, s * 0.55, -s * 0.95, -s * 0.55, 0, -s);
            ctx.closePath();
            ctx.fill();
            ctx.globalAlpha = alpha * 0.55;
            ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.moveTo(0, -s * 0.6); ctx.lineTo(0, s * 0.55); ctx.stroke();
            break;
          }
          case 'bubble': {
            ctx.globalAlpha = alpha * 0.28;
            ctx.beginPath(); ctx.arc(0, 0, s, 0, TAU); ctx.fill();
            ctx.globalAlpha = alpha * 0.95;
            ctx.lineWidth = Math.max(0.9, s * 0.12);
            ctx.beginPath(); ctx.arc(0, 0, s, 0, TAU); ctx.stroke();
            ctx.globalAlpha = alpha;
            ctx.beginPath(); ctx.arc(-s * 0.34, -s * 0.34, Math.max(0.8, s * 0.18), 0, TAU); ctx.fill();
            break;
          }
          case 'leaf': {
            ctx.globalAlpha = alpha;
            const pts = [[0, -s * 1.15], [0.32, -s * 0.3], [s, -s * 0.12], [0.42, s * 0.22], [0.62, s * 0.85], [0, s * 0.52], [-0.62, s * 0.85], [-0.42, s * 0.22], [-s, -s * 0.12], [-0.32, -s * 0.3]];
            ctx.beginPath();
            pts.forEach(([px, py], idx) => idx ? ctx.lineTo(px, py) : ctx.moveTo(px, py));
            ctx.closePath(); ctx.fill();
            ctx.lineWidth = 0.9; ctx.globalAlpha = alpha * 0.6;
            ctx.beginPath(); ctx.moveTo(0, -s * 0.9); ctx.lineTo(0, s * 0.62); ctx.stroke();
            break;
          }
          case 'star': {
            ctx.globalAlpha = alpha;
            const r = s;
            ctx.beginPath();
            ctx.moveTo(0, -r);
            ctx.quadraticCurveTo(r * 0.16, -r * 0.16, r, 0);
            ctx.quadraticCurveTo(r * 0.16, r * 0.16, 0, r);
            ctx.quadraticCurveTo(-r * 0.16, r * 0.16, -r, 0);
            ctx.quadraticCurveTo(-r * 0.16, -r * 0.16, 0, -r);
            ctx.closePath(); ctx.fill();
            break;
          }
          case 'dust': {
            ctx.globalAlpha = alpha;
            ctx.beginPath(); ctx.arc(0, 0, Math.max(1, s * 0.52), 0, TAU); ctx.fill();
            break;
          }
          case 'diamond': {
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(0, -s * 1.35); ctx.lineTo(s * 0.72, 0); ctx.lineTo(0, s * 1.35); ctx.lineTo(-s * 0.72, 0); ctx.closePath(); ctx.fill();
            break;
          }
          case 'heart': {
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(0, s * 0.86);
            ctx.bezierCurveTo(-s * 1.4, s * 0.05, -s * 0.9, -s * 1.02, 0, -s * 0.34);
            ctx.bezierCurveTo(s * 0.9, -s * 1.02, s * 1.4, s * 0.05, 0, s * 0.86);
            ctx.closePath(); ctx.fill();
            break;
          }
          case 'shard': {
            ctx.globalAlpha = alpha;
            ctx.fillRect(-s * 0.32, -s * 2.1, s * 0.64, s * 4.2);
            break;
          }
        }
        ctx.restore();
      }
    }
  }

  /* ───────────── Confetti for unlocks ───────────── */
  class ConfettiField {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.parts = [];
      this.celebration = 0;
      this.emitTimer = 0;
      this.w = 0; this.h = 0; this.dpr = 1;
      this.wasActive = false;
      this.resize();
    }
    resize() {
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      this.w = window.innerWidth; this.h = window.innerHeight;
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
    }
    palette() {
      return [...new Set([...activeLook().sparks, '#ffffff', '#ffd37e', '#ff8fc6', '#8fe9ff'])];
    }
    add(x, y, vx, vy, palette, topDrop = false) {
      const shape = pick(['rect', 'rect', 'ribbon', 'circle', 'star']);
      this.parts.push({
        x, y, vx, vy, shape, color: pick(palette),
        w: rand(5, 9), h: rand(8, 16), rot: rand(0, TAU), vr: rand(-9, 9),
        life: rand(2.0, 3.4), age: 0, gravity: 560, drag: 1.15, phase: rand(0, TAU), wobble: rand(5, 16),
        topDrop,
      });
    }
    celebrate(power = 1) {
      this.celebration = Math.max(this.celebration, 1.45 * power);
      this.emitTimer = 0.2;
      const P = this.palette();
      for (let i = 0; i < 74; i++) {
        const a = rand(-Math.PI * 0.9, -Math.PI * 0.1), sp = rand(230, 640) * power;
        this.add(this.w * 0.5 + rand(-34, 34), this.h * 0.3 + rand(-20, 20), Math.cos(a) * sp, Math.sin(a) * sp, P);
      }
      for (let i = 0; i < 42; i++) {
        const a = rand(-Math.PI * 0.55, -Math.PI * 0.3), sp = rand(520, 900) * power;
        this.add(-12, this.h * 0.72, Math.cos(a) * sp, Math.sin(a) * sp, P);
      }
      for (let i = 0; i < 42; i++) {
        const a = rand(-Math.PI * 0.7, -Math.PI * 0.45), sp = rand(520, 900) * power;
        this.add(this.w + 12, this.h * 0.72, Math.cos(a) * sp, Math.sin(a) * sp, P);
      }
    }
    update(dt) {
      if (this.celebration > 0) {
        this.celebration -= dt;
        this.emitTimer += dt;
        if (this.emitTimer > 0.055) {
          this.emitTimer = 0;
          const P = this.palette();
          for (let i = 0; i < 6; i++) this.add(rand(0, this.w), -14 - rand(0, 30), rand(-80, 80), rand(90, 220), P, true);
        }
      }
      if (!this.parts.length) {
        if (this.wasActive) {
          const ctx = this.ctx;
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
          this.wasActive = false;
        }
        return;
      }
      this.wasActive = true;
      for (let i = this.parts.length - 1; i >= 0; i--) {
        const p = this.parts[i];
        p.age += dt;
        p.life -= dt;
        p.vy += p.gravity * dt;
        p.vx *= 1 - p.drag * dt;
        p.vy *= 1 - 0.28 * dt;
        p.x += (p.vx + Math.sin(p.age * 3.2 + p.phase) * p.wobble) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.life <= 0 || p.y > this.h + 50) this.parts.splice(i, 1);
      }
      const ctx = this.ctx;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      for (const p of this.parts) {
        ctx.save();
        ctx.globalAlpha = clamp(p.life / 0.6, 0, 1);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
          ctx.beginPath(); ctx.arc(0, 0, p.w * 0.55, 0, TAU); ctx.fill();
        } else if (p.shape === 'star') {
          const r = p.w * 0.95;
          ctx.beginPath();
          ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * 0.18, -r * 0.18, r, 0);
          ctx.quadraticCurveTo(r * 0.18, r * 0.18, 0, r); ctx.quadraticCurveTo(-r * 0.18, r * 0.18, -r, 0);
          ctx.quadraticCurveTo(-r * 0.18, -r * 0.18, 0, -r); ctx.closePath(); ctx.fill();
        } else {
          const squash = p.shape === 'ribbon' ? 0.45 + 0.55 * Math.abs(Math.sin(p.age * 5 + p.phase)) : 0.35 + 0.65 * Math.abs(Math.cos(p.age * 4 + p.phase));
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w * (p.shape === 'ribbon' ? 0.62 : 1), p.h * squash);
        }
        ctx.restore();
      }
    }
  }

  let ambient = null, confetti = null;

  /* ───────────── DOM cache & events ───────────── */
  const ELEMENT_IDS = [
    'ambientCanvas', 'confettiCanvas', 'portraitCard', 'portraitImgs', 'portraitA', 'portraitB',
    'lookNumber', 'lookKicker', 'lookName', 'lookDesc', 'comboChip', 'comboChipVal', 'tapHint',
    'levelNum', 'incomeRate', 'progressLabel', 'progressText', 'progressTrack', 'progressFill',
    'progressStar', 'milestoneNote', 'walletValue', 'lookMultChip', 'feverChip',
    'clickBtn', 'clickTitle', 'clickSub', 'clickPowerStat', 'feverBtn', 'feverArc', 'feverLabel', 'feverPct',
    'comboFill', 'comboText', 'upgradeGrid', 'timeline', 'fxLayer', 'toasts',
    'howBtn', 'soundBtn', 'soundIconUse', 'galleryBtn', 'galleryCount',
    'puzzleModal', 'puzzlePlayView', 'revealView', 'puzzleCloseBtn', 'puzzleGrid', 'puzzleFlash',
    'puzzleCounter', 'puzzleEyebrow', 'puzzleTitle', 'puzzleLead', 'puzzleReward', 'hintBtn', 'puzzleLaterBtn',
    'revealImg', 'revealStamp', 'revealEyebrow', 'revealKicker', 'revealName', 'revealDesc', 'revealLevelChip', 'revealBtn', 'revealNote',
    'galleryModal', 'galleryCloseBtn', 'galleryGrid', 'gallerySub', 'resetBtn', 'resetLabel',
    'howModal', 'howCloseBtn', 'howOkBtn',
    'levelMax', 'lookTotal', 'cardStamp', 'tapHintText', 'inspectBtn',
    'lookModal', 'lookCloseBtn', 'lookViewerImg', 'lookPrevBtn', 'lookNextBtn',
    'viewerEyebrow', 'viewerKicker', 'viewerName', 'viewerDesc', 'viewerCharPill',
    'viewerRoleChip', 'viewerLevelChip', 'viewerApplyBtn', 'viewerHint',
  ];
  function cacheEls() {
    ELEMENT_IDS.forEach((id) => { els[id] = $(id); });
    els.progressBlock = document.querySelector('.progress-block');
    els.comboRow = document.querySelector('.combo-row');
    els.puzzleCard = els.puzzleModal ? els.puzzleModal.querySelector('.puzzle-card') : null;
  }

  function updateSoundButton() {
    els.soundIconUse.setAttribute('href', state.sound ? '#i-sound' : '#i-muted');
    els.soundBtn.setAttribute('aria-pressed', String(state.sound));
    els.soundBtn.setAttribute('aria-label', state.sound ? 'Выключить звук' : 'Включить звук');
    els.soundBtn.title = state.sound ? 'Звук включён' : 'Звук выключен';
  }

  function bindEvents() {
    // Stage & main button
    els.portraitCard.addEventListener('click', (e) => handleStageClick(e, true));
    els.portraitCard.addEventListener('keydown', (e) => {
      if (e.target !== els.portraitCard) return;
      if ((e.code === 'Space' || e.key === 'Enter') && !e.repeat) {
        e.preventDefault();
        handleStageClick({ clientX: 0, clientY: 0 }, true);
      }
    });
    els.inspectBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openLookViewer(state.activeLook);
    });
    els.inspectBtn.addEventListener('keydown', (e) => e.stopPropagation());
    els.clickBtn.addEventListener('click', (e) => handleStageClick(e, false));
    els.feverBtn.addEventListener('click', activateFever);

    // Upgrades
    els.upgradeGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.upgrade-card');
      if (!card || card.disabled) return;
      const id = card.dataset.upgrade;
      buyUpgrade(id);
      card.classList.remove('just-bought');
      void card.offsetWidth;
      card.classList.add('just-bought');
      setTimeout(() => card.classList.remove('just-bought'), 480);
    });

    // Timeline
    els.timeline.addEventListener('click', (e) => {
      const node = e.target.closest('.journey-node');
      if (!node) return;
      const idx = Number(node.dataset.look);
      if (idx < state.unlocked) {
        if (idx !== state.activeLook) {
          setActiveLook(idx);
        } else {
          showToast('Этот образ уже на сцене', 'i-spark');
        }
      } else if (state.pendingPuzzle && idx === pendingLookIndex()) {
        openPuzzle();
      } else {
        showToast(`Следующий образ откроется на ${idx * 10} уровне. Продолжай выступать!`, 'i-lock');
      }
    });

    // Header buttons
    els.howBtn.addEventListener('click', () => openModal('howModal', '#howOkBtn'));
    els.soundBtn.addEventListener('click', () => {
      state.sound = !state.sound;
      Sound.enabled = state.sound;
      updateSoundButton();
      if (state.sound) { Sound.ensure(); Sound.click(0, false); }
      saveState();
    });
    els.galleryBtn.addEventListener('click', openGallery);

    // Modals — close buttons
    els.howCloseBtn.addEventListener('click', () => closeModal('howModal'));
    els.howOkBtn.addEventListener('click', () => { closeModal('howModal'); Sound.click(0, false); });
    els.galleryCloseBtn.addEventListener('click', () => closeModal('galleryModal'));
    els.lookCloseBtn.addEventListener('click', () => closeModal('lookModal'));
    els.lookPrevBtn.addEventListener('click', () => stepViewer(-1));
    els.lookNextBtn.addEventListener('click', () => stepViewer(1));
    els.viewerApplyBtn.addEventListener('click', () => {
      const idx = ui.viewerIndex;
      if (idx === state.activeLook) return;
      if (setActiveLook(idx)) renderViewer(idx);
    });
    els.lookViewerImg.addEventListener('error', () => { els.lookViewerImg.alt = 'Не удалось загрузить изображение образа'; });
    els.resetBtn.addEventListener('click', armReset);
    els.puzzleCloseBtn.addEventListener('click', () => {
      if (ui.puzzle && ui.puzzle.solved) {
        if (ui.puzzle.revealShown) closeReveal();
      } else closePuzzle();
    });
    els.puzzleLaterBtn.addEventListener('click', closePuzzle);
    els.revealBtn.addEventListener('click', closeReveal);
    els.hintBtn.addEventListener('click', showPuzzleHint);

    // Puzzle tiles
    els.puzzleGrid.addEventListener('click', (e) => {
      const tile = e.target.closest('.puzzle-tile');
      if (!tile) return;
      onTileClick(Number(tile.dataset.pos));
    });

    // Gallery items
    els.galleryGrid.addEventListener('click', (e) => {
      const item = e.target.closest('.gallery-item');
      if (!item) return;
      const idx = Number(item.dataset.gallery);
      if (idx < state.unlocked) {
        closeModal('galleryModal');
        setTimeout(() => { if (!anyModalOpen()) openLookViewer(idx); }, 170);
      } else if (state.pendingPuzzle && idx === pendingLookIndex()) {
        closeModal('galleryModal');
        setTimeout(() => { if (state.pendingPuzzle && !anyModalOpen()) openPuzzle(); }, 240);
      } else {
        showToast(`Образ откроется на ${idx * 10} уровне — продолжай выступать!`, 'i-lock');
      }
    });

    // Backdrop clicks (only when both mousedown & click land on the backdrop)
    [['puzzleModal', () => {
      if (ui.puzzle && ui.puzzle.solved) { if (ui.puzzle.revealShown) closeReveal(); }
      else closePuzzle();
    }], ['galleryModal', () => closeModal('galleryModal')], ['howModal', () => closeModal('howModal')], ['lookModal', () => closeModal('lookModal')]].forEach(([id, action]) => {
      const modal = $(id);
      let downOnBackdrop = false;
      modal.addEventListener('mousedown', (e) => { downOnBackdrop = e.target === modal; });
      modal.addEventListener('click', (e) => {
        if (e.target === modal && downOnBackdrop) action();
        downOnBackdrop = false;
      });
    });

    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (anyModalOpen()) { e.preventDefault(); closeTopModal(); }
        return;
      }
      if (anyModalOpen()) {
        const top = ui.modalStack[ui.modalStack.length - 1];
        if (top === 'lookModal' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
          e.preventDefault();
          stepViewer(e.key === 'ArrowLeft' ? -1 : 1);
        }
        return;
      }
      if (e.code === 'Space' && !e.repeat) {
        const target = e.target;
        const interactive = target && target.closest && target.closest('button, a, input, textarea, select, [role="button"]');
        if (interactive) return; // native activation handles buttons; portrait card handles its own keydown
        e.preventDefault();
        handleStageClick({ clientX: 0, clientY: 0 }, false);
      }
    });

    // Resize & lifecycle
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (ambient) ambient.resize();
        if (confetti) confetti.resize();
      }, 160);
    });
    window.addEventListener('pagehide', saveState);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) saveState();
    });
  }

  /* ───────────── Main loop ───────────── */
  let lastTs = 0, uiAcc = 0, saveAcc = 0;
  function frame(ts) {
    const dt = lastTs ? Math.min(0.1, (ts - lastTs) / 1000) : 0;
    lastTs = ts;
    const paused = anyModalOpen();
    if (!paused && dt > 0) {
      if (!state.pendingPuzzle) {
        if (ui.feverRemaining > 0) {
          ui.feverRemaining = Math.max(0, ui.feverRemaining - dt * 1000);
          if (ui.feverRemaining === 0) endFever();
        }
        const gain = autoRateNow() * dt;
        if (gain > 0) applyGain(gain);
        if (!state.pendingPuzzle && ui.feverRemaining <= 0) {
          const prev = state.charge;
          state.charge = Math.min(FEVER_NEED, state.charge + FEVER_PER_SEC * dt);
          if (prev < FEVER_NEED && state.charge >= FEVER_NEED) onFeverReady();
        }
      }
      if (state.combo > 0 && ts - ui.lastClickAt > 1900) state.combo = 0;
    }
    if (ambient) ambient.update(dt);
    if (confetti) confetti.update(dt);
    uiAcc += dt;
    saveAcc += dt;
    if (uiAcc >= 0.07) {
      uiAcc = 0;
      refreshUI();
    }
    if (saveAcc >= 3) {
      saveAcc = 0;
      if (!paused) saveState();
    }
    requestAnimationFrame(frame);
  }

  /* ───────────── Boot ───────────── */
  function init() {
    cacheEls();
    ui.front = els.portraitA;
    ui.back = els.portraitB;
    Sound.enabled = state.sound;
    updateSoundButton();
    ambient = new AmbientField(els.ambientCanvas);
    confetti = new ConfettiField(els.confettiCanvas);
    buildUpgrades();
    renderTimeline();
    bindEvents();
    applyLook(state.activeLook, { instant: true });
    refreshUI();
    if (state.pendingPuzzle) {
      setTimeout(() => {
        if (state.pendingPuzzle && !anyModalOpen()) {
          showToast('Пазл ждёт решения! Нажми «Собрать образ» или на образ в пути к звёздам.', 'i-puzzle', 'gold', 4200);
        }
      }, 1100);
    }
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
