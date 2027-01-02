// MUSE — аксессуары и сборка итогового SVG.
import { CX, GOLD, GOLD_DARK, n, W, armD, armX, makeCtx, bodySvg, hairBack, hairFront } from './art-core.js';
import { drawTop } from './art-tops.js';
import { drawBottom } from './art-bottoms.js';
import { drawDress } from './art-dresses.js';
import { drawOuter, drawShoes } from './art-outer.js';

export function baseLook(c) {
  return { ...c.base, n: 'Знакомство', d: 'Базовый образ героини — с него начинается коллекция.', open: 2 };
}

function drawAccessories(c, look, ctx) {
  const ac = look.c, a = look.a, sW = c.body.sW, hW = c.body.hW;
  let s = '';
  for (const key of (look.acc || [])) {
    switch (key) {
      case 'shades':
        s += `<g><path d="M146 94 Q160 90 174 96 L172 106 Q160 114 149 108 Q145 101 146 94 Z" fill="#14121c" fill-opacity=".94" stroke="${ac}" stroke-width="2.4"/><path d="M214 94 Q200 90 186 96 L188 106 Q200 114 211 108 Q215 101 214 94 Z" fill="#14121c" fill-opacity=".94" stroke="${ac}" stroke-width="2.4"/><path d="M174 98 Q180 95 186 98" fill="none" stroke="${ac}" stroke-width="2.4"/><path d="M146 95 L138 99M214 95 L222 99" stroke="${ac}" stroke-width="2.2" stroke-linecap="round"/><path d="M151 98 Q160 96 167 99M193 99 Q200 96 209 98" fill="none" stroke="#fff" stroke-width="1.8" opacity=".55" stroke-linecap="round"/></g>`;
        break;
      case 'glasses':
        s += `<g><rect x="147" y="94" width="25" height="16" rx="7" fill="#fff" fill-opacity=".14" stroke="${ac}" stroke-width="2.3"/><rect x="188" y="94" width="25" height="16" rx="7" fill="#fff" fill-opacity=".14" stroke="${ac}" stroke-width="2.3"/><path d="M172 99 Q180 96 188 99M147 98 L138 101M213 98 L222 101" fill="none" stroke="${ac}" stroke-width="2.2" stroke-linecap="round"/><path d="M151 103 L158 111M192 103 L199 111" stroke="#fff" stroke-width="1.6" opacity=".55" stroke-linecap="round"/></g>`;
        break;
      case 'hoops':
        for (const sg of [-1, 1]) s += `<circle cx="${CX + sg * 40}" cy="121" r="8.6" fill="none" stroke="${GOLD}" stroke-width="3.2"/><circle cx="${CX + sg * 39}" cy="104" r="2.6" fill="${GOLD}"/>`;
        break;
      case 'chain':
        s += `<path d="M162 152 Q180 162 198 152" fill="none" stroke="${GOLD}" stroke-width="3.2" stroke-linecap="round"/><circle cx="${CX}" cy="159" r="3.2" fill="${GOLD}" stroke="${GOLD_DARK}" stroke-width="1"/>`;
        break;
      case 'pendant':
        s += `<path d="M159 152 Q180 180 201 152" fill="none" stroke="${GOLD}" stroke-width="1.8" stroke-linecap="round"/><path d="M180 176 l5 7 l-5 8 l-5 -8 Z" fill="${ac}" stroke="${GOLD}" stroke-width="1.6"/>`;
        break;
      case 'pearls':
        for (let i = 0; i < 11; i++) {
          const t = i / 10, x = 161 + t * 38, y = 153 + Math.sin(t * Math.PI) * 17;
          s += `<circle cx="${n(x)}" cy="${n(y)}" r="${i === 5 ? 3.6 : 2.7}" fill="#fffaf1" stroke="#cbbdab" stroke-width=".8"/><circle cx="${n(x - 0.8)}" cy="${n(y - 0.8)}" r=".8" fill="#fff"/>`;
        }
        break;
      case 'bodyChain':
        s += `<path d="M157 183 Q180 284 203 183" fill="none" stroke="${GOLD}" stroke-width="2.2"/><path d="M${n(CX - W(c, 326) + 5)} 326 Q${CX} 348 ${n(CX + W(c, 326) - 5)} 326" fill="none" stroke="${GOLD}" stroke-width="2.4"/><path d="M180 270 L180 310" stroke="${GOLD}" stroke-width="2.2"/><circle cx="180" cy="313" r="5" fill="${ac}" stroke="${GOLD}" stroke-width="1.8"/><circle cx="180" cy="313" r="1.5" fill="#fff" opacity=".65"/>`;
        break;
      case 'beltChain': {
        const w = W(c, 308) + 2;
        s += `<path d="M${n(CX - w)} 305 Q${CX} 339 ${n(CX + w)} 305" fill="none" stroke="${GOLD}" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="0.1 7"/><path d="M${n(CX - w + 12)} 305 Q${CX} 328 ${n(CX + w - 12)} 305" fill="none" stroke="${GOLD}" stroke-width="2" opacity=".85"/><circle cx="${CX}" cy="329" r="4.5" fill="${GOLD}" stroke="${GOLD_DARK}" stroke-width="1.2"/>`;
        break;
      }
      case 'cuff': {
        const cx = CX + armX(c, 326), cy = 326;
        s += `<g transform="rotate(-12 ${n(cx)} ${cy})"><rect x="${n(cx - 11)}" y="${cy - 7}" width="22" height="14" rx="5" fill="${GOLD}" stroke="${GOLD_DARK}" stroke-width="1.4"/><path d="M${n(cx - 6)} ${cy - 3} L${n(cx + 6)} ${cy - 3}" stroke="#fff" stroke-width="1.8" opacity=".5" stroke-linecap="round"/><circle cx="${n(cx + 3)}" cy="${cy + 2}" r="2.2" fill="${ac}"/></g>`;
        break;
      }
      case 'gloves':
        for (const sg of [-1, 1]) {
          s += `<path d="${armD(c, sg, 262, 342)}" fill="none" stroke="${ac}" stroke-width="15.5" stroke-linecap="round"/><ellipse cx="${CX + sg * (sW + 10)}" cy="361" rx="7.4" ry="11.8" transform="rotate(${sg * -9} ${CX + sg * (sW + 10)} 361)" fill="${ac}"/><path d="M${n(CX + sg * (armX(c, 264) - 8))} 264 L${n(CX + sg * (armX(c, 264) + 8))} 264" stroke="${GOLD}" stroke-width="2.2"/>`;
        }
        break;
      case 'flower': {
        const fx = CX - 39, fy = 60;
        let petals = '';
        for (let i = 0; i < 6; i++) petals += `<ellipse cx="0" cy="-10" rx="6.5" ry="12" transform="rotate(${i * 60})" fill="${a}" stroke="#000" stroke-opacity=".16" stroke-width="1.2"/>`;
        s += `<g transform="translate(${fx} ${fy})">${petals}<circle r="6" fill="${GOLD}" stroke="${GOLD_DARK}" stroke-width="1.2"/><circle cx="-2" cy="-2" r="1.6" fill="#fff" opacity=".6"/></g>`;
        break;
      }
      case 'crown': {
        s += `<g><path d="M147 58 L150 26 L165 43 L180 18 L195 43 L210 26 L213 58 Q180 65 147 58 Z" fill="${GOLD}" stroke="${GOLD_DARK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M148 59 Q180 66 212 59 L211 68 Q180 75 149 68 Z" fill="#e2a32d" stroke="${GOLD_DARK}" stroke-width="1.6"/><circle cx="150" cy="29" r="3.2" fill="${ac}" stroke="${GOLD_DARK}" stroke-width="1"/><circle cx="180" cy="21" r="3.8" fill="${ac}" stroke="${GOLD_DARK}" stroke-width="1"/><circle cx="210" cy="29" r="3.2" fill="${ac}" stroke="${GOLD_DARK}" stroke-width="1"/><circle cx="180" cy="64" r="3" fill="#fff" opacity=".7"/><path d="M156 56 L158 38M202 56 L200 38" stroke="#fff" stroke-width="1.6" opacity=".4" stroke-linecap="round"/></g>`;
        break;
      }
      case 'halo':
        s += `<ellipse cx="180" cy="27" rx="42" ry="8.5" fill="none" stroke="#ffe28a" stroke-width="10" opacity=".22"/><ellipse cx="180" cy="27" rx="42" ry="8.5" fill="none" stroke="#ffe28a" stroke-width="4"/><path d="M152 23 Q180 15 208 23" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7" stroke-linecap="round"/>`;
        break;
      case 'beret':
        s += `<g transform="rotate(-12 168 46)"><ellipse cx="168" cy="46" rx="47" ry="22" fill="${a}" stroke="#000" stroke-opacity=".22" stroke-width="1.6"/><path d="M126 52 Q168 68 210 52" fill="none" stroke="#000" stroke-width="2" opacity=".2"/><path d="M158 24 Q164 16 170 24" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round"/><path d="M136 38 Q156 28 180 28" fill="none" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/></g>`;
        break;
      case 'bandana': {
        const col = look.c;
        s += `<g><path d="M137 82 C136 48 158 30 180 30 C204 30 226 48 225 84 Q180 58 137 82 Z" fill="${col}" stroke="#000" stroke-opacity=".2" stroke-width="1.5"/><path d="M140 74 Q180 50 222 76" fill="none" stroke="#fff" stroke-width="2.2" opacity=".3"/><path d="M224 76 Q240 64 246 78 Q234 86 224 82 Z" fill="${col}" stroke="#000" stroke-opacity=".2" stroke-width="1.3"/><path d="M224 80 Q238 82 244 96 Q230 92 222 84 Z" fill="${col}" stroke="#000" stroke-opacity=".2" stroke-width="1.3"/><circle cx="226" cy="78" r="4" fill="${col}" stroke="#000" stroke-opacity=".2" stroke-width="1.2"/></g>`;
        break;
      }
      case 'visor':
        s += `<g><path d="M143 80 Q180 58 217 80 L217 89 Q180 70 143 89 Z" fill="${a}" stroke="#000" stroke-opacity=".2" stroke-width="1.5"/><path d="M143 85 Q180 69 217 85 Q237 89 243 96 Q194 87 143 90 Z" fill="${a}" stroke="${ac}" stroke-width="1.8"/><path d="M153 82 Q180 68 207 82" fill="none" stroke="#fff" stroke-width="2" opacity=".3"/><circle cx="180" cy="77" r="3" fill="${ac}"/></g>`;
        break;
      case 'headphones':
        s += `<g><path d="M134 98 C130 38 230 38 226 98" fill="none" stroke="${ac}" stroke-width="7" stroke-linecap="round"/><path d="M134 96 C131 42 229 42 226 96" fill="none" stroke="#fff" stroke-width="1.6" opacity=".3" stroke-linecap="round"/><rect x="123" y="88" width="21" height="34" rx="9" fill="${ac}" stroke="#111" stroke-opacity=".35" stroke-width="1.6"/><rect x="216" y="88" width="21" height="34" rx="9" fill="${ac}" stroke="#111" stroke-opacity=".35" stroke-width="1.6"/><circle cx="133.5" cy="105" r="5" fill="#111" opacity=".28"/><circle cx="226.5" cy="105" r="5" fill="#111" opacity=".28"/></g>`;
        break;
      default: break;
    }
  }
  return s;
}

export function renderAvatar(c, look, opts = {}) {
  const ctx = makeCtx(c);
  const L = look || baseLook(c);
  const view = opts.view || '0 0 360 640';
  let content = '';
  content += `<ellipse cx="180" cy="616" rx="66" ry="9" fill="#070510" opacity=".2"/>`;
  content += hairBack(c, ctx);
  content += bodySvg(c, ctx);
  if (L.dress) content += drawDress(c, L, ctx);
  else { content += drawTop(c, L, ctx); content += drawBottom(c, L, ctx); }
  content += drawOuter(c, L, ctx);
  const legCovered = L.dress === 'gown' || L.dress === 'kaftan' || L.bot === 'pants' || L.bot === 'cargoPants' || L.bot === 'cutoutPants' || L.bot === 'leggings' || L.dress === 'catsuit';
  content += drawShoes(c, L.shoes || 'flats', L.c || '#222', ctx, L, { legCovered });
  content += hairFront(c, ctx);
  content += drawAccessories(c, L, ctx);

  const defs = `<linearGradient id="sk-${ctx.uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.skinLight}"/><stop offset=".5" stop-color="${c.skin}"/><stop offset="1" stop-color="${c.skinShade}"/></linearGradient>` +
    `<linearGradient id="hg-${ctx.uid}" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="${c.hair}"/><stop offset=".55" stop-color="${c.hair2}"/><stop offset="1" stop-color="${c.hair}"/></linearGradient>` +
    ctx.defs.join('');
  const label = opts.label || `${c.name} — ${L.n || 'образ'}`;
  return `<svg class="avatar-svg${opts.cls ? ' ' + opts.cls : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="${view}" role="img" aria-label="${label}" preserveAspectRatio="${opts.par || 'xMidYMid meet'}"><defs>${defs}</defs>${content}</svg>`;
}
