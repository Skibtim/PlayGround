// MUSE — интерфейс ателье образов.
import { CHARACTERS, LABELS, FILTERS, lookParts, diffHint } from './data.js';
import { renderAvatar, baseLook } from './art-accessories.js';

const STORE_KEY = 'muse.atelier.v2.progress';
const $ = (sel, root = document) => root.querySelector(sel);
const view = $('#view');
const topnav = $('#topnav');
const toastEl = $('#toast');
const modal = $('#modal');

/* ---------- Состояние ---------- */
let progress = loadProgress();
let state = {
  route: 'home',          // home | hero | studio
  filter: 'all',
  heroId: null,
  lookIdx: 0,
  tab: 'top',
  chosen: null,
  result: null
};

function loadProgress() {
  // В новой версии прогресс начинается с чистого листа.
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch { return {}; }
}
function saveProgress() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch {}
}
function lookStars(id, idx) {
  return progress[id]?.[idx] || 0;
}
function totalDone() {
  let n = 0;
  for (const c of CHARACTERS) for (let i = 0; i < c.looks.length; i++) if (lookStars(c.id, i) > 0) n++;
  return n;
}
function totalStars() {
  let n = 0;
  for (const c of CHARACTERS) for (let i = 0; i < c.looks.length; i++) n += lookStars(c.id, i);
  return n;
}
function completedFor(c) {
  return c.looks.reduce((s, _, i) => s + (lookStars(c.id, i) > 0 ? 1 : 0), 0);
}
function starsFor(c) {
  return c.looks.reduce((s, _, i) => s + lookStars(c.id, i), 0);
}

/* ---------- Утилиты ---------- */
function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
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
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}
const STYLE = document.createElement('style');
STYLE.textContent = '@keyframes fade{from{opacity:0}}\n.hero-card,.look-card{animation:rise .32s cubic-bezier(.2,.8,.2,1) both}\n@keyframes rise{from{opacity:0;transform:translateY(10px)}}';
document.head.appendChild(STYLE);

function heroArt(c, look, label) {
  return renderAvatar(c, look, { label });
}

/* ---------- Навигация ---------- */
function navItems() {
  const items = [
    { id: 'home', label: 'Героини' },
    { id: 'collection', label: 'Коллекция' }
  ];
  return items;
}
function renderNav() {
  const active = state.route === 'studio' || state.route === 'hero' ? 'collection' : state.route;
  topnav.innerHTML = navItems().map(it =>
    `<button type="button" data-nav="${it.id}" class="${active === it.id ? 'on' : ''}">${it.label}</button>`
  ).join('');
  $('#progressPill').innerHTML = `<i></i>${totalDone()} / 100 образов`;
}
function go(route) {
  state.route = route;
  if (route === 'home') { state.heroId = null; state.result = null; }
  if (route === 'collection') {
    if (!state.heroId) state.heroId = CHARACTERS[0].id;
  }
  renderNav();
  render();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

/* ---------- Главная: героини ---------- */
function renderHome() {
  const list = CHARACTERS.filter(c => state.filter === 'all' || c.filter === state.filter);
  view.innerHTML = `
    <div class="hero-head">
      <div>
        <p class="eyebrow">Коллекция сезона · 10 героинь · 100 образов</p>
        <h1>Выбери музу и собери её образ</h1>
        <p class="sub">Все образы коллекции открыты с самого начала. Читай бриф, подбирай вещи в ателье и собирай звёзды за точные попадания.</p>
      </div>
      <div class="filters" id="filters">
        ${FILTERS.map(f => `<button type="button" class="chip${state.filter === f.id ? ' on' : ''}" data-filter="${f.id}">${f.label}</button>`).join('')}
      </div>
    </div>
    <div class="hero-grid" id="heroGrid">
      ${list.map((c, i) => {
        const done = completedFor(c);
        return `
        <button type="button" class="hero-card" data-hero="${c.id}" style="--c1:${c.bg};--c2:${c.bg2};--hc:${c.accent};animation-delay:${Math.min(i * 30, 180)}ms">
          <div class="hero-art">
            ${heroArt(c, baseLook(c), `${c.name} — базовая героиня`)}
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
    if (!b) return;
    state.filter = b.dataset.filter;
    render();
  });
  $('#heroGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-hero]');
    if (!b) return;
    state.heroId = b.dataset.hero;
    go('hero');
  });
}

/* ---------- Страница героини и коллекция образов ---------- */
function isDark(hex) {
  const h = String(hex || '#ffffff').replace('#', '');
  const f = h.length === 3 ? h.split('').map(x => x + x).join('') : h.padEnd(6, '0');
  const r = parseInt(f.slice(0, 2), 16), g = parseInt(f.slice(2, 4), 16), b = parseInt(f.slice(4, 6), 16);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) < 128;
}

function renderHero() {
  const c = CHARACTERS.find(x => x.id === state.heroId) || CHARACTERS[0];
  state.heroId = c.id;
  const done = completedFor(c), stars = starsFor(c);
  const darkBg = isDark(c.bg);
  const bink = darkBg ? '#fbf7ff' : '#1d1726';
  const btag = darkBg ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.5)';
  view.innerHTML = `
    <div class="hero-banner${darkBg ? ' dark-bg' : ''}" style="--c1:${c.bg};--c2:${c.bg2};color:${bink};--btag:${btag}">
      <div class="banner-art">${heroArt(c, baseLook(c), c.name)}</div>
      <div class="banner-info">
        <p class="eyebrow">${c.latin} · ${c.age}+ · ${c.aesthetic}</p>
        <h1>${c.name}</h1>
        <p>${c.tagline}. Тема — ${c.theme.toLowerCase()}. В коллекции 10 открытых образов: выбери любой и повтори его в ателье.</p>
        <div class="banner-tags"><span>${c.aesthetic}</span><span>${c.theme}</span><span>${c.filter === 'bold' ? 'Дерзкая' : c.filter === 'soft' ? 'Нежная' : c.filter === 'glam' ? 'Гламур' : 'Альтернатива'}</span></div>
        <div class="banner-stats">
          <div><b>${done}/10</b><small>образов собрано</small></div>
          <div><b>${stars}/30</b><small>звёзд</small></div>
          <div><b>${c.looks.length}</b><small>образов открыто</small></div>
        </div>
      </div>
    </div>
    <div class="section-head">
      <h2>Коллекция образов</h2>
      <p class="sub">Нажми на карточку, чтобы открыть бриф и собрать образ в ателье.</p>
    </div>
    <div class="look-grid" id="lookGrid">
      ${c.looks.map((l, i) => {
        const st = lookStars(c.id, i);
        return `
        <button type="button" class="look-card${st ? ' done' : ''}" data-look="${i}">
          <div class="look-art">
            ${heroArt(c, l, `${c.name} — ${l.n}`)}
            <span class="look-open">открыт</span>
            <span class="look-badge">${st ? starsHtml(st) : 'Собрать'}</span>
          </div>
          <div class="look-body">
            <h4>${i + 1}. ${l.n}</h4>
            <p>${l.d}</p>
            <span class="look-cta">${st ? `Собрано · ${st} из 3 ★` : 'Открыть в ателье →'}</span>
          </div>
        </button>`;
      }).join('')}
    </div>`;
  $('#lookGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-look]');
    if (!b) return;
    openStudio(Number(b.dataset.look));
  });
}

function renderCollection() {
  const c = CHARACTERS.find(x => x.id === state.heroId) || CHARACTERS[0];
  state.heroId = c.id;
  view.innerHTML = `
    <div class="hero-head">
      <div>
        <p class="eyebrow">Общая коллекция · ${c.looks.length} образов героини</p>
        <h1>${c.name}: все образы</h1>
        <p class="sub">${c.theme} · ${c.aesthetic}. Все 10 образов открыты. Выбери героиню или открой образ в ателье.</p>
      </div>
    </div>
    <div class="tabs" id="heroTabs" style="border-bottom:1px solid var(--line);margin-bottom:16px">
      ${CHARACTERS.map(h => `<button type="button" class="tab${h.id === c.id ? ' on' : ''}" data-hero-tab="${h.id}">${h.name} <small>${completedFor(h)}/10</small></button>`).join('')}
    </div>
    <div class="look-grid" id="lookGrid">
      ${c.looks.map((l, i) => {
        const st = lookStars(c.id, i);
        return `
        <button type="button" class="look-card${st ? ' done' : ''}" data-look="${i}">
          <div class="look-art">
            ${heroArt(c, l, `${c.name} — ${l.n}`)}
            <span class="look-open">открыт</span>
            <span class="look-badge">${st ? starsHtml(st) : 'Собрать'}</span>
          </div>
          <div class="look-body">
            <h4>${i + 1}. ${l.n}</h4>
            <p>${l.d}</p>
            <span class="look-cta">${st ? `Собрано · ${st} из 3 ★` : 'Открыть в ателье →'}</span>
          </div>
        </button>`;
      }).join('')}
    </div>`;
  $('#heroTabs').addEventListener('click', e => {
    const b = e.target.closest('[data-hero-tab]');
    if (!b) return;
    state.heroId = b.dataset.heroTab;
    render();
  });
  $('#lookGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-look]');
    if (!b) return;
    openStudio(Number(b.dataset.look));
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

function paletteFor(c, target) {
  const set = new Set([target.a, target.b, target.c, c.base.a, c.base.b, c.base.c, c.accent,
    '#15121a', '#f4efe6', '#ffffff', '#c0392b', '#e85d75', '#f0b53d', '#3d8b6d', '#3b6fd4', '#6b4dff', '#8a4f2d', '#9aa3ad']);
  return [...set].filter(Boolean);
}

function startChosen(c) {
  return { top: 'crop', bot: 'shorts', dress: null, outer: null, shoes: 'flats', acc: [], a: c.base.a, b: c.base.b, c: c.base.c, pat: 'none' };
}

function openStudio(idx) {
  const c = CHARACTERS.find(x => x.id === state.heroId) || CHARACTERS[0];
  state.heroId = c.id;
  state.lookIdx = idx;
  state.route = 'studio';
  state.chosen = startChosen(c);
  state.tab = 'top';
  state.result = null;
  renderNav();
  render();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function evaluate(chosen, target) {
  const checks = [];
  if (target.dress) {
    checks.push(chosen.dress === target.dress);
  } else {
    checks.push(chosen.top === target.top);
    checks.push(chosen.bot === target.bot);
  }
  checks.push((chosen.outer || null) === (target.outer || null));
  checks.push(chosen.shoes === target.shoes);
  const ta = [...(target.acc || [])].sort().join(',');
  const ca = [...(chosen.acc || [])].sort().join(',');
  checks.push(ta === ca);
  const score = checks.filter(Boolean).length / checks.length;
  const stars = score === 1 ? 3 : score >= 0.7 ? 2 : score >= 0.4 ? 1 : 0;
  return { score, stars };
}

function studioLook() {
  const c = CHARACTERS.find(x => x.id === state.heroId);
  const target = c.looks[state.lookIdx];
  const ch = state.chosen;
  const l = {
    top: ch.dress ? null : ch.top,
    bot: ch.dress ? null : ch.bot,
    dress: ch.dress,
    outer: ch.outer,
    shoes: ch.shoes,
    acc: ch.acc,
    a: ch.a, b: ch.b, c: ch.c, pat: ch.pat,
    n: 'Твой образ'
  };
  return l;
}

function renderStudio() {
  const c = CHARACTERS.find(x => x.id === state.heroId);
  const target = c.looks[state.lookIdx];
  const chosen = state.chosen;
  const look = studioLook();
  const parts = lookParts(target);
  const palette = paletteFor(c, target);
  const best = lookStars(c.id, state.lookIdx);
  const tabs = [
    ['top', 'Верх'], ['bot', 'Низ'], ['dress', 'Платья'], ['outer', 'Верхний слой'],
    ['shoes', 'Обувь'], ['acc', 'Аксессуары'], ['color', 'Цвета'], ['pat', 'Узор']
  ];
  const accCount = chosen.acc.length;

  const renderPanel = () => {
    let p = '';
    if (state.tab === 'top') {
      p = `<p class="hint-line">Выбери верх. Если надето платье, оно заменится раздельным комплектом.</p>
        <div class="opt-grid">${TOP_KEYS.map(k => `<button type="button" class="opt${!chosen.dress && chosen.top === k ? ' on' : ''}" data-set="top:${k}">${LABELS.top[k]}</button>`).join('')}</div>`;
    } else if (state.tab === 'bot') {
      p = `<p class="hint-line">Выбери низ: шорты, юбку или брюки.</p>
        <div class="opt-grid">${BOT_KEYS.map(k => `<button type="button" class="opt${!chosen.dress && chosen.bot === k ? ' on' : ''}" data-set="bot:${k}">${LABELS.bot[k]}</button>`).join('')}</div>`;
    } else if (state.tab === 'dress') {
      p = `<p class="hint-line">Цельное платье или комбинезон заменяет верх и низ.</p>
        <div class="opt-grid"><button type="button" class="opt none${!chosen.dress ? ' on' : ''}" data-set="dress:none">без платья</button>${DRESS_KEYS.map(k => `<button type="button" class="opt${chosen.dress === k ? ' on' : ''}" data-set="dress:${k}">${LABELS.dress[k]}</button>`).join('')}</div>`;
    } else if (state.tab === 'outer') {
      p = `<p class="hint-line">Верхний слой можно добавить или убрать.</p>
        <div class="opt-grid"><button type="button" class="opt none${!chosen.outer ? ' on' : ''}" data-set="outer:none">без слоя</button>${OUTER_KEYS.map(k => `<button type="button" class="opt${chosen.outer === k ? ' on' : ''}" data-set="outer:${k}">${LABELS.outer[k]}</button>`).join('')}</div>`;
    } else if (state.tab === 'shoes') {
      p = `<p class="hint-line">Обувь завершает силуэт.</p>
        <div class="opt-grid">${SHOE_KEYS.map(k => `<button type="button" class="opt${chosen.shoes === k ? ' on' : ''}" data-set="shoes:${k}">${LABELS.shoes[k]}</button>`).join('')}</div>`;
    } else if (state.tab === 'acc') {
      p = `<p class="hint-line">Можно надеть до двух аксессуаров. Выбрано: ${accCount}/2.</p>
        <div class="opt-grid">${ACC_KEYS.map(k => `<button type="button" class="opt${chosen.acc.includes(k) ? ' on' : ''}" data-set="acc:${k}">${LABELS.acc[k]}</button>`).join('')}</div>`;
    } else if (state.tab === 'color') {
      p = `<div class="color-row"><label>Основной цвет — A</label><div class="swatches">${palette.map(col => `<button type="button" class="swatch${chosen.a === col ? ' on' : ''}" style="background:${col}" data-color="a:${col}" aria-label="Цвет A ${col}"></button>`).join('')}</div></div>
        <div class="color-row"><label>Второй цвет — B</label><div class="swatches">${palette.map(col => `<button type="button" class="swatch${chosen.b === col ? ' on' : ''}" style="background:${col}" data-color="b:${col}" aria-label="Цвет B ${col}"></button>`).join('')}</div></div>
        <div class="color-row"><label>Акцент — C</label><div class="swatches">${palette.map(col => `<button type="button" class="swatch${chosen.c === col ? ' on' : ''}" style="background:${col}" data-color="c:${col}" aria-label="Цвет C ${col}"></button>`).join('')}</div></div>`;
    } else if (state.tab === 'pat') {
      p = `<div class="opt-grid">${PATTERNS.map(([k, lbl]) => `<button type="button" class="opt${chosen.pat === k ? ' on' : ''}" data-pat="${k}">${lbl}</button>`).join('')}</div>`;
    }
    return p;
  };

  view.innerHTML = `
    <div class="studio">
      <section class="stage" style="--c1:${c.bg};--c2:${c.bg2}">
        <div class="stage-top">
          <button type="button" class="back-btn" id="backHero">← Коллекция</button>
          <span class="stage-like">${c.name} · ${c.age}+ · образ ${state.lookIdx + 1}/10</span>
        </div>
        <div class="stage-art" id="stageArt">${renderAvatar(c, look, { label: `${c.name} в твоём образе` })}</div>
        <div class="stage-caption">
          <h3>${c.name} — твой образ</h3>
          <p>${chosen.dress ? LABELS.dress[chosen.dress] : `${LABELS.top[chosen.top]} + ${LABELS.bot[chosen.bot]}`}${chosen.outer ? ` · ${LABELS.outer[chosen.outer]}` : ''} · ${LABELS.shoes[chosen.shoes]}</p>
        </div>
      </section>
      <section>
        <div class="brief">
          <div class="brief-head">
            <p class="eyebrow">Бриф · ${state.lookIdx + 1}/10${best ? ` · рекорд ${best}★` : ''}</p>
            <button type="button" class="back-btn" id="viewTarget" style="background:rgba(29,23,38,.06)">Показать образ-цель</button>
          </div>
          <div class="brief-title">${target.n}</div>
          <p class="brief-desc">${target.d}</p>
          <div class="parts">${parts.map(pt => `<span class="part-chip ${pt.key}">${pt.label}</span>`).join('')}</div>
        </div>
        <div class="panel">
          <div class="tabs" id="studioTabs">
            ${tabs.map(([k, lbl]) => `<button type="button" class="tab${state.tab === k ? ' on' : ''}" data-tab="${k}">${lbl}${k === 'acc' ? `<small>${accCount}</small>` : ''}</button>`).join('')}
          </div>
          <div id="panelBody">${renderPanel()}</div>
          <div class="actions">
            <button type="button" class="btn primary" id="checkBtn">Сдать образ</button>
            <button type="button" class="btn ghost" id="hintBtn">Подсказка</button>
            <button type="button" class="btn ghost" id="resetLookBtn">Сбросить наряд</button>
          </div>
          <div class="result ${state.result ? 'show ' + state.result.cls : ''}" id="resultBox">${state.result ? state.result.html : ''}</div>
        </div>
      </section>
    </div>`;

  $('#backHero').addEventListener('click', () => go('hero'));
  $('#viewTarget').addEventListener('click', () => openTargetModal(c, target));
  $('#studioTabs').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    state.tab = b.dataset.tab;
    updateStudio();
  });
  $('#panelBody').addEventListener('click', e => {
    const setBtn = e.target.closest('[data-set]');
    if (setBtn) {
      const [cat, val] = setBtn.dataset.set.split(':');
      applySet(cat, val);
      updateStudio();
      return;
    }
    const colorBtn = e.target.closest('[data-color]');
    if (colorBtn) {
      const [k, val] = colorBtn.dataset.color.split(':');
      chosen[k] = val;
      updateStudio();
      return;
    }
    const patBtn = e.target.closest('[data-pat]');
    if (patBtn) {
      chosen.pat = patBtn.dataset.pat;
      updateStudio();
    }
  });
  $('#checkBtn').addEventListener('click', checkLook);
  $('#hintBtn').addEventListener('click', showHint);
  $('#resetLookBtn').addEventListener('click', () => {
    state.chosen = startChosen(c);
    state.result = null;
    updateStudio();
    toast('Наряд сброшен');
  });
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

function updateStudio() {
  const c = CHARACTERS.find(x => x.id === state.heroId);
  const keepScroll = window.scrollY;
  renderStudio();
  window.scrollTo({ top: keepScroll, behavior: 'auto' });
}
function checkLook() {
  const c = CHARACTERS.find(x => x.id === state.heroId);
  const target = c.looks[state.lookIdx];
  const chosen = state.chosen;
  const { score, stars } = evaluate(chosen, target);
  const prev = lookStars(c.id, state.lookIdx);
  if (stars > prev) {
    progress[c.id] = progress[c.id] || {};
    progress[c.id][state.lookIdx] = stars;
    saveProgress();
    renderNav();
  }
  let cls = 'weak', title = 'Пока не то';
  if (stars === 3) { cls = 'great'; title = 'Идеально! Образ собран в точку.'; }
  else if (stars === 2) { cls = 'ok'; title = 'Очень близко!'; }
  else if (stars === 1) { cls = 'ok'; title = 'Есть попадание, но образ ещё не тот.'; }
  const hint = stars === 3 ? '' : diffHint(chosen, target);
  state.result = {
    cls,
    html: `<span>${title}</span> ${starsHtml(stars, true)}${hint ? `<div style="margin-top:4px;font-weight:600">${hint}</div>` : ''}${stars > prev ? '<div style="margin-top:4px">Новый рекорд сохранён ✦</div>' : ''}`
  };
  updateStudio();
  if (stars === 3) toast(`Образ «${target.n}» собран на 3★!`);
}

function showHint() {
  const c = CHARACTERS.find(x => x.id === state.heroId);
  const target = c.looks[state.lookIdx];
  const hint = diffHint(state.chosen, target);
  state.result = { cls: 'ok', html: `<span>Подсказка:</span> ${hint}` };
  updateStudio();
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
        <p style="margin-top:4px">Сезонная открытость: <b>${target.open}/5</b></p>
      </div>
    </div>`;
  const close = () => { modal.hidden = true; modal.innerHTML = ''; };
  $('#modalClose').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); }, { once: true });
}

/* ---------- Роутер и запуск ---------- */
function render() {
  if (state.route === 'home') renderHome();
  else if (state.route === 'hero') renderHero();
  else if (state.route === 'collection') renderCollection();
  else if (state.route === 'studio') renderStudio();
}

topnav.addEventListener('click', e => {
  const b = e.target.closest('[data-nav]');
  if (!b) return;
  if (b.dataset.nav === 'collection') { state.heroId = state.heroId || CHARACTERS[0].id; go('collection'); }
  else go('home');
});
$('#brandBtn').addEventListener('click', () => go('home'));
$('#resetBtn').addEventListener('click', () => {
  if (!totalDone()) { toast('Прогресс и так чистый'); return; }
  progress = {};
  saveProgress();
  renderNav();
  state.result = null;
  render();
  toast('Прогресс сброшен — все образы ждут заново');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.hidden) { modal.hidden = true; modal.innerHTML = ''; }
});

renderNav();
render();
