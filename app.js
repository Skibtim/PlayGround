// YUME — интерфейс аниме-ателье образов.
import { CHARACTERS, LABELS, FILTERS, lookParts, diffHint } from './data.js';
import { renderAvatar, baseLook } from './art-accessories.js';

const STORE_KEY = 'yume.atelier.v3.progress';
const OLD_KEYS = ['muse.atelier.v2.progress', 'muse.atelier.v1.progress'];
const $ = (sel, root = document) => root.querySelector(sel);
const view = $('#view');
const topnav = $('#topnav');
const toastEl = $('#toast');
const modal = $('#modal');

/* ---------- Прогресс: чистый старт в новой версии ---------- */
function loadProgress() {
  try {
    for (const k of OLD_KEYS) localStorage.removeItem(k);
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch { return {}; }
}
let progress = loadProgress();
function saveProgress() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch {}
}
const lookStars = (id, idx) => progress[id]?.[idx] || 0;
function totalDone() {
  let n = 0;
  for (const c of CHARACTERS) for (let i = 0; i < c.looks.length; i++) if (lookStars(c.id, i) > 0) n++;
  return n;
}
const completedFor = c => c.looks.reduce((s, _, i) => s + (lookStars(c.id, i) > 0 ? 1 : 0), 0);
const starsFor = c => c.looks.reduce((s, _, i) => s + lookStars(c.id, i), 0);

/* ---------- Кэш SVG для карточек ---------- */
const svgCache = new Map();
function thumb(c, look, key) {
  const k = `${c.id}:${key}`;
  let v = svgCache.get(k);
  if (!v) {
    v = renderAvatar(c, look, { label: `${c.name} — ${look.n || 'базовый образ'}` });
    svgCache.set(k, v);
  }
  return v;
}

/* ---------- Состояние ---------- */
let state = {
  route: 'home',
  filter: 'all',
  heroId: null,
  lookIdx: 0,
  tab: 'top',
  chosen: null,
  result: null
};

/* ---------- Утилиты ---------- */
function starsHtml(n, big = false) {
  let s = '<span class="star-row">';
  for (let i = 0; i < 3; i++) s += `<span class="star${i < n ? ' on' : ''}${big ? ' big' : ''}">★</span>`;
  return s + '</span>';
}
let toastTimer = 0;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2300);
}
function isDark(hex) {
  const h = String(hex || '#ffffff').replace('#', '');
  const f = h.length === 3 ? h.split('').map(x => x + x).join('') : h.padEnd(6, '0');
  const r = parseInt(f.slice(0, 2), 16), g = parseInt(f.slice(2, 4), 16), b = parseInt(f.slice(4, 6), 16);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) < 128;
}

/* ---------- Навигация ---------- */
function renderNav() {
  const active = state.route === 'studio' || state.route === 'hero' ? 'collection' : state.route;
  topnav.innerHTML = `
    <button type="button" data-nav="home" class="${active === 'home' ? 'on' : ''}">Героини</button>
    <button type="button" data-nav="collection" class="${active === 'collection' ? 'on' : ''}">Коллекция</button>`;
  $('#progressPill').innerHTML = `<i></i>${totalDone()} / 100 образов`;
}
function go(route) {
  state.route = route;
  if (route === 'home') { state.heroId = null; state.result = null; }
  if (route === 'collection' && !state.heroId) state.heroId = CHARACTERS[0].id;
  studioRefs = null;
  renderNav();
  render();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

/* ---------- Главная ---------- */
function renderHome() {
  const list = CHARACTERS.filter(c => state.filter === 'all' || c.filter === state.filter);
  view.innerHTML = `
    <div class="hero-head">
      <div>
        <p class="eyebrow">Новая коллекция · 10 аниме-героинь · 100 открытых образов</p>
        <h1>Выбери музу и собери её образ</h1>
        <p class="sub">Все героини — взрослые (21+) и все 100 образов открыты с самого начала. Читай бриф, подбирай вещи и получай до трёх звёзд за точное попадание.</p>
      </div>
      <div class="filters" id="filters">
        ${FILTERS.map(f => `<button type="button" class="chip${state.filter === f.id ? ' on' : ''}" data-filter="${f.id}">${f.label}</button>`).join('')}
      </div>
    </div>
    <div class="steps">
      <div class="step-card"><span class="step-num">1</span><div><b>Выбери героиню</b><small>10 разных характеров, стилей и мимики</small></div></div>
      <div class="step-card"><span class="step-num">2</span><div><b>Открой любой из 10 образов</b><small>Все образы доступны без замков</small></div></div>
      <div class="step-card"><span class="step-num">3</span><div><b>Собери наряд по брифу</b><small>Точное попадание — 3 звезды и рекорд</small></div></div>
    </div>
    <div class="hero-grid" id="heroGrid">
      ${list.map((c, i) => {
        const done = completedFor(c);
        return `
        <button type="button" class="hero-card" data-hero="${c.id}" style="--c1:${c.bg};--c2:${c.bg2};--hc:${c.accent};animation-delay:${Math.min(i * 28, 170)}ms">
          <div class="hero-art">
            ${thumb(c, baseLook(c), 'base')}
            <span class="hero-tag">${c.aesthetic}</span>
            <span class="hero-age">${c.age}+</span>
          </div>
          <div class="hero-body">
            <div class="hero-name"><h3>${c.name}</h3><span>${c.latin}</span></div>
            <div class="hero-tagline">${c.tagline}</div>
            <div class="hero-meta">
              <span class="hero-theme">${c.theme}</span>
              <span class="hero-stars">${starsHtml(Math.round(starsFor(c) / 10))}<b>${done}/10</b></span>
            </div>
          </div>
        </button>`;
      }).join('')}
    </div>`;

  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (!b || b.dataset.filter === state.filter) return;
    state.filter = b.dataset.filter;
    renderHome();
  });
  $('#heroGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-hero]');
    if (!b) return;
    state.heroId = b.dataset.hero;
    go('hero');
  });
}

/* ---------- Страница героини ---------- */
function lookCards(c) {
  return c.looks.map((l, i) => {
    const st = lookStars(c.id, i);
    return `
    <button type="button" class="look-card${st ? ' done' : ''}" data-look="${i}">
      <div class="look-art">
        ${thumb(c, l, 'look' + i)}
        <span class="look-open">открыт</span>
        <span class="look-badge">${st ? starsHtml(st) : 'Собрать'}</span>
      </div>
      <div class="look-body">
        <h4>${i + 1}. ${l.n}</h4>
        <p>${l.d}</p>
        <span class="look-cta">${st ? `Собрано · ${st} из 3 ★` : 'Открыть в ателье →'}</span>
      </div>
    </button>`;
  }).join('');
}

function renderHero() {
  const c = CHARACTERS.find(x => x.id === state.heroId) || CHARACTERS[0];
  state.heroId = c.id;
  const done = completedFor(c), stars = starsFor(c);
  const darkBg = isDark(c.bg);
  const bink = darkBg ? '#fbf7ff' : '#1b1526';
  const btag = darkBg ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.5)';
  view.innerHTML = `
    <div class="hero-banner" style="--c1:${c.bg};--c2:${c.bg2};--bink:${bink};--btag:${btag}">
      <div class="banner-art">${thumb(c, baseLook(c), 'base')}</div>
      <div class="banner-info">
        <p class="eyebrow">${c.latin} · ${c.age}+ · ${c.aesthetic}</p>
        <h1>${c.name}</h1>
        <p>${c.tagline}. Тема — ${c.theme.toLowerCase()}. В коллекции 10 открытых образов: выбери любой и повтори его в ателье.</p>
        <div class="banner-tags"><span>${c.aesthetic}</span><span>${c.theme}</span><span>${filterLabel(c.filter)}</span></div>
        <div class="banner-stats">
          <div><b>${done}/10</b><small>образов собрано</small></div>
          <div><b>${stars}/30</b><small>звёзд</small></div>
          <div><b>10</b><small>образов открыто</small></div>
        </div>
      </div>
    </div>
    <div class="section-head">
      <h2>Коллекция образов</h2>
      <p class="sub">Нажми на карточку, чтобы открыть бриф и собрать образ в ателье.</p>
    </div>
    <div class="look-grid" id="lookGrid">${lookCards(c)}</div>`;
  $('#lookGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-look]');
    if (b) openStudio(Number(b.dataset.look));
  });
}

function filterLabel(id) {
  return { bold: 'Дерзкая', soft: 'Нежная', glam: 'Гламур', alt: 'Альтернатива' }[id] || '';
}

function renderCollection() {
  const c = CHARACTERS.find(x => x.id === state.heroId) || CHARACTERS[0];
  state.heroId = c.id;
  view.innerHTML = `
    <div class="hero-head">
      <div>
        <p class="eyebrow">Общая коллекция · 100 открытых образов</p>
        <h1>${c.name}: все 10 образов</h1>
        <p class="sub">${c.theme} · ${c.aesthetic}. Все образы открыты — выбирай героиню или сразу открывай образ в ателье.</p>
      </div>
    </div>
    <div class="tabs" id="heroTabs" style="border-bottom:1px solid var(--line);margin-bottom:16px">
      ${CHARACTERS.map(h => `<button type="button" class="tab${h.id === c.id ? ' on' : ''}" data-hero-tab="${h.id}">${h.name} <small>${completedFor(h)}/10</small></button>`).join('')}
    </div>
    <div class="look-grid" id="lookGrid">${lookCards(c)}</div>`;
  $('#heroTabs').addEventListener('click', e => {
    const b = e.target.closest('[data-hero-tab]');
    if (!b || b.dataset.heroTab === state.heroId) return;
    state.heroId = b.dataset.heroTab;
    renderCollection();
  });
  $('#lookGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-look]');
    if (b) openStudio(Number(b.dataset.look));
  });
}

/* ---------- Ателье ---------- */
const PATTERNS = [
  ['none', 'без узора'], ['stripes', 'полосы'], ['lines', 'линии'], ['dots', 'горошек'],
  ['grid', 'сетка'], ['checker', 'шахматка'], ['sparkle', 'блёстки'], ['celestial', 'звёзды'],
  ['fishnet', 'сеточка'], ['lace', 'кружево'], ['waves', 'волны'], ['circuit', 'схема']
];
const TOP_KEYS = Object.keys(LABELS.top);
const BOT_KEYS = Object.keys(LABELS.bot);
const DRESS_KEYS = Object.keys(LABELS.dress);
const OUTER_KEYS = Object.keys(LABELS.outer);
const SHOE_KEYS = Object.keys(LABELS.shoes);
const ACC_KEYS = Object.keys(LABELS.acc);
const TABS = [
  ['top', 'Верх', '👕'], ['bot', 'Низ', '👖'], ['dress', 'Платья', '👗'], ['outer', 'Слой', '🧥'],
  ['shoes', 'Обувь', '👠'], ['acc', 'Аксессуары', '💎'], ['color', 'Цвета', '🎨'], ['pat', 'Узор', '✦']
];

function paletteFor(c, target) {
  const set = new Set([target.a, target.b, target.c, c.base.a, c.base.b, c.base.c, c.accent,
    '#15121a', '#f4efe6', '#ffffff', '#c0392b', '#e85d75', '#f5b83d', '#3d8b6d', '#3b6fd4', '#7a5cff', '#8a4f2d', '#9aa3ad']);
  return [...set].filter(Boolean);
}
function startChosen(c) {
  return { top: 'crop', bot: 'shorts', dress: null, outer: null, shoes: 'flats', acc: [], a: c.base.a, b: c.base.b, c: c.base.c, pat: 'none' };
}
function chosenLook(ch) {
  return {
    top: ch.dress ? null : ch.top, bot: ch.dress ? null : ch.bot, dress: ch.dress,
    outer: ch.outer, shoes: ch.shoes, acc: ch.acc, a: ch.a, b: ch.b, c: ch.c, pat: ch.pat, n: 'Твой образ'
  };
}

let studioRefs = null;
let studioChar = null;
let studioTarget = null;

function openStudio(idx) {
  const c = CHARACTERS.find(x => x.id === state.heroId) || CHARACTERS[0];
  state.heroId = c.id;
  state.lookIdx = idx;
  state.route = 'studio';
  state.chosen = startChosen(c);
  state.tab = 'top';
  state.result = null;
  renderNav();
  renderStudio();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function renderStudio() {
  const c = CHARACTERS.find(x => x.id === state.heroId) || CHARACTERS[0];
  const target = c.looks[state.lookIdx];
  studioChar = c; studioTarget = target;
  const ch = state.chosen;
  const best = lookStars(c.id, state.lookIdx);
  const darkBg = isDark(c.bg);

  view.innerHTML = `
    <div class="studio">
      <section class="stage" style="--c1:${c.bg};--c2:${c.bg2}">
        <div class="stage-top">
          <button type="button" class="back-btn" id="backHero">← Коллекция</button>
          <span class="stage-like">${c.name} · ${c.age}+ · образ ${state.lookIdx + 1}/10</span>
        </div>
        <div class="stage-art" id="stageArt"></div>
        <div class="stage-caption">
          <h3><span>${c.name} — твой образ</span><span id="bestStars">${best ? starsHtml(best) : ''}</span></h3>
          <p id="stageCaption"></p>
        </div>
      </section>
      <section>
        <div class="brief">
          <div class="brief-head">
            <p class="eyebrow">Бриф · образ ${state.lookIdx + 1} из 10</p>
            <button type="button" class="back-btn" id="viewTarget" style="background:rgba(27,21,38,.06)">Показать образ-цель</button>
          </div>
          <div class="brief-title">${target.n}</div>
          <p class="brief-desc">${target.d}</p>
          <div class="parts">${lookParts(target).map(pt => `<span class="part-chip ${pt.key}">${pt.label}</span>`).join('')}</div>
        </div>
        <div class="panel">
          <div class="tabs" id="studioTabs">
            ${TABS.map(([k, lbl, ico]) => `<button type="button" class="tab${state.tab === k ? ' on' : ''}" data-tab="${k}"><span class="ico">${ico}</span>${lbl}${k === 'acc' ? `<small id="accCount">${ch.acc.length}</small>` : ''}</button>`).join('')}
          </div>
          <div id="panelBody"></div>
          <div class="actions">
            <button type="button" class="btn primary" id="checkBtn">Проверить образ</button>
            <button type="button" class="btn ghost" id="hintBtn">Подсказка</button>
            <button type="button" class="btn ghost" id="resetLookBtn">Сбросить наряд</button>
          </div>
          <div class="result" id="resultBox"></div>
        </div>
      </section>
    </div>`;

  studioRefs = {
    art: $('#stageArt'),
    caption: $('#stageCaption'),
    best: $('#bestStars'),
    panel: $('#panelBody'),
    tabs: $('#studioTabs'),
    accCount: $('#accCount'),
    result: $('#resultBox')
  };
  renderPanel();
  syncStudio();
  if (state.result) showResult(state.result);

  $('#backHero').addEventListener('click', () => go('hero'));
  $('#viewTarget').addEventListener('click', () => openTargetModal(c, target));
  $('#studioTabs').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]');
    if (!b || b.dataset.tab === state.tab) return;
    state.tab = b.dataset.tab;
    for (const t of studioRefs.tabs.children) t.classList.toggle('on', t.dataset.tab === state.tab);
    renderPanel();
  });
  studioRefs.panel.addEventListener('click', e => {
    const setBtn = e.target.closest('[data-set]');
    if (setBtn) {
      const i = setBtn.dataset.set.indexOf(':');
      applySet(setBtn.dataset.set.slice(0, i), setBtn.dataset.set.slice(i + 1));
      onChoiceChanged();
      return;
    }
    const colorBtn = e.target.closest('[data-color]');
    if (colorBtn) {
      const i = colorBtn.dataset.color.indexOf(':');
      ch[colorBtn.dataset.color.slice(0, i)] = colorBtn.dataset.color.slice(i + 1);
      onChoiceChanged();
      return;
    }
    const patBtn = e.target.closest('[data-pat]');
    if (patBtn) { ch.pat = patBtn.dataset.pat; onChoiceChanged(); }
  });
  $('#checkBtn').addEventListener('click', checkLook);
  $('#hintBtn').addEventListener('click', showHint);
  $('#resetLookBtn').addEventListener('click', () => {
    state.chosen = startChosen(c);
    state.result = null;
    renderPanel();
    syncStudio();
    studioRefs.result.className = 'result';
    studioRefs.result.innerHTML = '';
    toast('Наряд сброшен');
  });
}

function renderPanel() {
  const c = studioChar, ch = state.chosen;
  const palette = paletteFor(c, studioTarget);
  let p = '';
  if (state.tab === 'top') {
    p = `<p class="hint-line">Выбери верх. Если надето платье, оно заменится раздельным комплектом.</p>
      <div class="opt-grid">${TOP_KEYS.map(k => `<button type="button" class="opt${!ch.dress && ch.top === k ? ' on' : ''}" data-set="top:${k}">${LABELS.top[k]}</button>`).join('')}</div>`;
  } else if (state.tab === 'bot') {
    p = `<p class="hint-line">Выбери низ: шорты, юбку или брюки.</p>
      <div class="opt-grid">${BOT_KEYS.map(k => `<button type="button" class="opt${!ch.dress && ch.bot === k ? ' on' : ''}" data-set="bot:${k}">${LABELS.bot[k]}</button>`).join('')}</div>`;
  } else if (state.tab === 'dress') {
    p = `<p class="hint-line">Цельное платье или комбинезон заменяет верх и низ.</p>
      <div class="opt-grid"><button type="button" class="opt none${!ch.dress ? ' on' : ''}" data-set="dress:none">без платья</button>${DRESS_KEYS.map(k => `<button type="button" class="opt${ch.dress === k ? ' on' : ''}" data-set="dress:${k}">${LABELS.dress[k]}</button>`).join('')}</div>`;
  } else if (state.tab === 'outer') {
    p = `<p class="hint-line">Верхний слой можно добавить или убрать.</p>
      <div class="opt-grid"><button type="button" class="opt none${!ch.outer ? ' on' : ''}" data-set="outer:none">без слоя</button>${OUTER_KEYS.map(k => `<button type="button" class="opt${ch.outer === k ? ' on' : ''}" data-set="outer:${k}">${LABELS.outer[k]}</button>`).join('')}</div>`;
  } else if (state.tab === 'shoes') {
    p = `<p class="hint-line">Обувь завершает силуэт.</p>
      <div class="opt-grid">${SHOE_KEYS.map(k => `<button type="button" class="opt${ch.shoes === k ? ' on' : ''}" data-set="shoes:${k}">${LABELS.shoes[k]}</button>`).join('')}</div>`;
  } else if (state.tab === 'acc') {
    p = `<p class="hint-line">Можно надеть до двух аксессуаров. Выбрано: ${ch.acc.length}/2.</p>
      <div class="opt-grid">${ACC_KEYS.map(k => `<button type="button" class="opt${ch.acc.includes(k) ? ' on' : ''}" data-set="acc:${k}">${LABELS.acc[k]}</button>`).join('')}</div>`;
  } else if (state.tab === 'color') {
    p = `<div class="color-row"><label>Основной цвет — A</label><div class="swatches">${palette.map(col => `<button type="button" class="swatch${ch.a === col ? ' on' : ''}" style="background:${col}" data-color="a:${col}" aria-label="Цвет A ${col}"></button>`).join('')}</div></div>
      <div class="color-row"><label>Второй цвет — B</label><div class="swatches">${palette.map(col => `<button type="button" class="swatch${ch.b === col ? ' on' : ''}" style="background:${col}" data-color="b:${col}" aria-label="Цвет B ${col}"></button>`).join('')}</div></div>
      <div class="color-row"><label>Акцент — C</label><div class="swatches">${palette.map(col => `<button type="button" class="swatch${ch.c === col ? ' on' : ''}" style="background:${col}" data-color="c:${col}" aria-label="Цвет C ${col}"></button>`).join('')}</div></div>`;
  } else if (state.tab === 'pat') {
    p = `<p class="hint-line">Выбери узор ткани — он влияет на настроение образа.</p>
      <div class="opt-grid">${PATTERNS.map(([k, lbl]) => `<button type="button" class="opt${ch.pat === k ? ' on' : ''}" data-pat="${k}">${lbl}</button>`).join('')}</div>`;
  }
  studioRefs.panel.innerHTML = p;
}

function applySet(cat, val) {
  const ch = state.chosen;
  if (cat === 'dress') {
    if (val === 'none') ch.dress = null;
    else { ch.dress = val; ch.top = null; ch.bot = null; }
  } else if (cat === 'top') {
    ch.dress = null; ch.top = val; if (!ch.bot) ch.bot = 'shorts';
  } else if (cat === 'bot') {
    ch.dress = null; ch.bot = val; if (!ch.top) ch.top = 'crop';
  } else if (cat === 'outer') {
    ch.outer = val === 'none' ? null : val;
  } else if (cat === 'shoes') {
    ch.shoes = val;
  } else if (cat === 'acc') {
    if (ch.acc.includes(val)) ch.acc = ch.acc.filter(a => a !== val);
    else if (ch.acc.length < 2) ch.acc = [...ch.acc, val];
    else { ch.acc = [ch.acc[1], val]; toast('Максимум два аксессуара — заменяю первый'); }
  }
}

/* Быстрое обновление без перерисовки всего экрана: только превью, подпись и активные кнопки */
let syncFrame = 0;
function onChoiceChanged() {
  const ch = state.chosen;
  // Обновляем подсветку кнопок в текущей вкладке
  for (const b of studioRefs.panel.querySelectorAll('.opt')) {
    if (b.dataset.set) {
      const i = b.dataset.set.indexOf(':');
      const cat = b.dataset.set.slice(0, i), val = b.dataset.set.slice(i + 1);
      let on = false;
      if (cat === 'dress') on = val === 'none' ? !ch.dress : ch.dress === val;
      else if (cat === 'top') on = !ch.dress && ch.top === val;
      else if (cat === 'bot') on = !ch.dress && ch.bot === val;
      else if (cat === 'outer') on = val === 'none' ? !ch.outer : ch.outer === val;
      else if (cat === 'shoes') on = ch.shoes === val;
      else if (cat === 'acc') on = ch.acc.includes(val);
      b.classList.toggle('on', on);
    } else if (b.dataset.pat) {
      b.classList.toggle('on', ch.pat === b.dataset.pat);
    }
  }
  for (const b of studioRefs.panel.querySelectorAll('.swatch')) {
    const i = b.dataset.color.indexOf(':');
    b.classList.toggle('on', ch[b.dataset.color.slice(0, i)] === b.dataset.color.slice(i + 1));
  }
  if (studioRefs.accCount) studioRefs.accCount.textContent = ch.acc.length;
  const accHint = studioRefs.panel.querySelector('.hint-line');
  if (state.tab === 'acc' && accHint) accHint.textContent = `Можно надеть до двух аксессуаров. Выбрано: ${ch.acc.length}/2.`;
  // Плавно обновляем превью в следующем кадре
  cancelAnimationFrame(syncFrame);
  syncFrame = requestAnimationFrame(syncPreview);
}

function syncPreview() {
  if (!studioRefs) return;
  const ch = state.chosen;
  studioRefs.art.innerHTML = renderAvatar(studioChar, chosenLook(ch), { label: `${studioChar.name} в твоём образе` });
  studioRefs.caption.textContent =
    (ch.dress ? LABELS.dress[ch.dress] : `${LABELS.top[ch.top]} + ${LABELS.bot[ch.bot]}`) +
    (ch.outer ? ` · ${LABELS.outer[ch.outer]}` : '') + ` · ${LABELS.shoes[ch.shoes]}`;
}
function syncStudio() {
  cancelAnimationFrame(syncFrame);
  syncFrame = requestAnimationFrame(syncPreview);
}

function evaluate(chosen, target) {
  const checks = [];
  if (target.dress) checks.push(chosen.dress === target.dress);
  else { checks.push(chosen.top === target.top); checks.push(chosen.bot === target.bot); }
  checks.push((chosen.outer || null) === (target.outer || null));
  checks.push(chosen.shoes === target.shoes);
  checks.push([...(target.acc || [])].sort().join(',') === [...(chosen.acc || [])].sort().join(','));
  const score = checks.filter(Boolean).length / checks.length;
  return { score, stars: score === 1 ? 3 : score >= 0.7 ? 2 : score >= 0.4 ? 1 : 0 };
}

function showResult(res) {
  const box = studioRefs.result;
  box.className = 'result show ' + res.cls;
  box.innerHTML = res.html;
}

function checkLook() {
  const c = studioChar, target = studioTarget, ch = state.chosen;
  const { stars } = evaluate(ch, target);
  const prev = lookStars(c.id, state.lookIdx);
  if (stars > prev) {
    progress[c.id] = progress[c.id] || {};
    progress[c.id][state.lookIdx] = stars;
    saveProgress();
    renderNav();
    if (studioRefs.best) studioRefs.best.innerHTML = starsHtml(stars);
    // Обновляем звёзды на карточке в кэше коллекции не требуется — коллекция перерисуется при возврате
  }
  let cls = 'weak', title = 'Пока не то';
  if (stars === 3) { cls = 'great'; title = 'Идеально! Образ собран в точку.'; }
  else if (stars === 2) { cls = 'ok'; title = 'Очень близко!'; }
  else if (stars === 1) { cls = 'ok'; title = 'Есть попадание, но образ ещё не тот.'; }
  const hint = stars === 3 ? '' : diffHint(ch, target);
  state.result = {
    cls,
    html: `<span>${title}</span> ${starsHtml(stars, true)}${hint ? `<div style="margin-top:4px;font-weight:600">${hint}</div>` : ''}${stars > prev ? '<div style="margin-top:4px">Новый рекорд сохранён ✦</div>' : ''}`
  };
  showResult(state.result);
  if (stars === 3) toast(`Образ «${target.n}» собран на 3★!`);
}

function showHint() {
  const hint = diffHint(state.chosen, studioTarget);
  state.result = { cls: 'ok', html: `<span>Подсказка:</span> ${hint}` };
  showResult(state.result);
}

function openTargetModal(c, target) {
  modal.hidden = false;
  modal.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-label="Образ-цель ${target.n}">
      <button type="button" class="modal-close" id="modalClose" aria-label="Закрыть">✕</button>
      <div class="modal-art" style="--c1:${c.bg};--c2:${c.bg2}">${renderAvatar(c, target, { label: `${c.name} — ${target.n}` })}</div>
      <div class="modal-info">
        <p class="eyebrow" style="margin:0">Образ-цель · ${c.name}</p>
        <h3>${target.n}</h3>
        <p>${target.d}</p>
        <div class="parts">${lookParts(target).map(pt => `<span class="part-chip ${pt.key}">${pt.label}</span>`).join('')}</div>
        <p style="margin-top:4px">Открытость образа: <b>${target.open}/5</b></p>
      </div>
    </div>`;
  const close = () => { modal.hidden = true; modal.innerHTML = ''; };
  $('#modalClose').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); }, { once: true });
}

/* ---------- Рендер и события ---------- */
function render() {
  if (state.route === 'home') renderHome();
  else if (state.route === 'hero') renderHero();
  else if (state.route === 'collection') renderCollection();
  else if (state.route === 'studio') renderStudio();
}

topnav.addEventListener('click', e => {
  const b = e.target.closest('[data-nav]');
  if (!b) return;
  if (b.dataset.nav === 'collection') {
    state.heroId = state.heroId || CHARACTERS[0].id;
    go('collection');
  } else go('home');
});
$('#brandBtn').addEventListener('click', () => go('home'));
$('#resetBtn').addEventListener('click', () => {
  if (!totalDone()) { toast('Прогресс и так чистый'); return; }
  progress = {};
  saveProgress();
  state.result = null;
  renderNav();
  if (state.route === 'studio') {
    if (studioRefs?.best) studioRefs.best.innerHTML = '';
    if (studioRefs?.result) { studioRefs.result.className = 'result'; studioRefs.result.innerHTML = ''; }
  } else render();
  toast('Прогресс сброшен — все образы ждут заново');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.hidden) { modal.hidden = true; modal.innerHTML = ''; }
});

renderNav();
render();
