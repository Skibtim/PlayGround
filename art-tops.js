// MUSE — верхняя часть гардероба: 14 фасонов.
import { CX, n, pt, W, GOLD, poly } from './art-core.js';
import { tubeD, holeD, sleeveLayer } from './art-shape.js';

export function drawTop(c, look, ctx) {
  const a = look.a, b = look.b, ac = look.c, SK = ctx.skin, pat = look.pat;
  const sW = c.body.sW, bW = c.body.bW, wW = c.body.wW;
  let s = '';
  const addPat = (d, color = ac, evenodd = true) => { s += ctx.pat(d, pat, color, evenodd); };

  switch (look.top) {
    case 'crop': {
      const d = tubeD(c, 186, 252, { pad1: 1.5, pad2: 2 });
      s += `<path d="${d}" fill="${a}"/><path d="M${CX - 20} 182 Q${CX} 212 ${CX + 20} 182 Z" fill="${SK}"/>`;
      addPat(d);
      s += `<path d="M${n(CX - W(c, 247) - 1)} 246 Q${CX} 251 ${n(CX + W(c, 247) + 1)} 246" fill="none" stroke="#fff" stroke-width="1.6" opacity=".3"/>`;
      s += `<path d="M${CX - bW + 5},200 Q${CX - bW - 2},228 ${CX - wW + 2},248" fill="none" stroke="#000" stroke-width="3" opacity=".1" stroke-linecap="round"/>`;
      break;
    }
    case 'turtleneck': {
      const collar = `<path d="M165 149 Q180 155 195 149 L197 184 Q180 192 163 184 Z" fill="${a}"/>`;
      const d = tubeD(c, 182, 248, { pad1: 1.5, pad2: 2 });
      s += collar + `<path d="${d}" fill="${a}"/>`;
      addPat(d);
      for (let x = 169; x <= 192; x += 5.5) s += `<path d="M${x} 153 L${x} 183" stroke="#000" stroke-width="1.1" opacity=".18"/>`;
      for (let x = CX - wW + 6; x <= CX + wW - 6; x += 7) s += `<path d="M${x} 194 L${x} 244" stroke="#fff" stroke-width="1.2" opacity=".2"/>`;
      s += `<path d="M165 183 Q180 190 197 183" fill="none" stroke="#000" stroke-width="1.4" opacity=".22"/>`;
      break;
    }
    case 'bandeau': {
      const d = tubeD(c, 199, 230, { pad1: 2.5, pad2: 2.5 });
      s += `<path d="${d}" fill="${a}"/>`;
      addPat(d);
      s += `<path d="M${n(CX - W(c, 202) - 2)} 203 Q${CX} 209 ${n(CX + W(c, 202) + 2)} 203" fill="none" stroke="#fff" stroke-width="2" opacity=".28"/>`;
      s += `<ellipse cx="${CX}" cy="215" rx="6" ry="10" fill="${ac}" opacity=".9"/><path d="M${CX - 4} 207 Q${CX} 215 ${CX + 4} 223" fill="none" stroke="#000" stroke-width="1.3" opacity=".25"/>`;
      s += `<path d="M${n(CX - W(c, 228) - 2)} 227 Q${CX} 233 ${n(CX + W(c, 228) + 2)} 227" fill="none" stroke="#000" stroke-width="1.4" opacity=".18"/>`;
      break;
    }
    case 'halter': {
      const d = tubeD(c, 216, 249, { pad1: 2, pad2: 2 });
      const xr = W(c, 218) + 2;
      s += `<path d="M${n(CX - 12)} 149 Q${n(CX - 20)} 184 ${n(CX - xr)} 218" fill="none" stroke="${a}" stroke-width="6.5" stroke-linecap="round"/>`;
      s += `<path d="M${n(CX + 12)} 149 Q${n(CX + 20)} 184 ${n(CX + xr)} 218" fill="none" stroke="${a}" stroke-width="6.5" stroke-linecap="round"/>`;
      s += `<path d="${d}" fill="${a}"/><path d="M${CX - 19} 214 L${CX} 243 L${CX + 19} 214 Z" fill="${SK}"/>`;
      addPat(d);
      s += `<path d="M${CX - 19} 214 L${CX} 243 L${CX + 19} 214" fill="none" stroke="${ac}" stroke-width="2.2" opacity=".85"/>`;
      s += `<circle cx="${CX}" cy="244" r="3.2" fill="none" stroke="${GOLD}" stroke-width="2"/>`;
      break;
    }
    case 'bralette': {
      let cups = '';
      for (const sg of [-1, 1]) {
        const ox = CX + sg * (bW - 1), ix = CX + sg * 4;
        const strapTop = CX + sg * (bW - 9);
        s += `<path d="M${n(strapTop)} 199 Q${n(CX + sg * (bW - 14))} 172 ${n(CX + sg * 12)} 149" fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round"/>`;
        const cd = `M${n(ox)} 197 Q${n((ox + ix) / 2)} 195 ${n(ix)} 204 L${n(CX + sg * 5)} 231 Q${n((ox + ix) / 2)} 240 ${n(ox)} 233 Z`;
        cups += cd + ' ';
      }
      s += `<path d="${cups}" fill="${a}"/>`;
      addPat(cups);
      s += `<path d="M${n(CX - bW + 1)} 232 Q${CX} 242 ${n(CX + bW - 1)} 232" fill="none" stroke="${ac}" stroke-width="4" stroke-linecap="round"/>`;
      s += `<circle cx="${CX}" cy="222" r="4" fill="none" stroke="${GOLD}" stroke-width="2"/><circle cx="${CX}" cy="222" r="1.6" fill="${GOLD}"/>`;
      break;
    }
    case 'corset': {
      const d = tubeD(c, 202, 283, { pad1: 2, pad2: 2.5 });
      s += `<path d="${d}" fill="${a}"/>`;
      addPat(d);
      for (const sg of [-1, 1]) {
        const cup = `M${CX + sg * 2} 204 C${CX + sg * 7} 187 ${CX + sg * 20} 184 ${CX + sg * (bW - 5)} 195 C${CX + sg * (bW - 1)} 199 ${CX + sg * (bW + 1)} 204 ${CX + sg * (bW + 1)} 208 L${CX + sg * 2} 210 Z`;
        s += `<path d="${cup}" fill="${a}"/>`;
      }
      for (const x of [-26, -14, 14, 26]) s += `<path d="M${CX + x} ${x === -14 || x === 14 ? 208 : 200} L${CX + x} 281" stroke="#000" stroke-width="1.3" opacity=".22"/>`;
      s += `<path d="M${CX} 205 L${CX} 282" stroke="${ac}" stroke-width="2.2" opacity=".7"/>`;
      s += `<path d="M${n(CX - W(c, 281) - 2)} 278 Q${CX} 286 ${n(CX + W(c, 281) + 2)} 278" fill="none" stroke="${ac}" stroke-width="3.5" stroke-linecap="round"/>`;
      s += `<path d="M${CX - 4} 204 Q${CX} 210 ${CX + 4} 204" fill="none" stroke="#000" stroke-width="7" opacity=".75"/>`;
      break;
    }
    case 'oneShoulder': {
      const d = tubeD(c, 186, 251, { pad1: 1.5, pad2: 2 });
      const cut = `M${n(CX + 19)} 182 L${n(CX + sW + 5)} 182 L${n(CX + sW + 3)} 204 L${n(CX + 12)} 212 Z`;
      const body = holeD(d, []);
      s += `<path d="${body}" fill="${a}"/><path d="${cut}" fill="${SK}"/>`;
      addPat(holeD(d, [cut]));
      s += `<path d="M${CX - sW - 4} 190 Q${CX - sW + 4} 206 ${CX - sW + 12} 216" fill="none" stroke="#fff" stroke-width="2.4" opacity=".25" stroke-linecap="round"/>`;
      s += `<path d="M${CX - 14} 188 Q${CX - 4} 202 ${CX + 10} 208" fill="none" stroke="${ac}" stroke-width="2.4" opacity=".85"/>`;
      break;
    }
    case 'wrap': {
      const d = tubeD(c, 190, 270, { pad1: 2, pad2: 2.5 });
      s += `<path d="${d}" fill="${a}"/><path d="M${CX - 23} 187 L${CX} 242 L${CX + 23} 187 Z" fill="${SK}"/>`;
      addPat(d);
      s += `<path d="M${CX - 23} 187 L${CX + 13} 242 L${CX + 4} 270" fill="none" stroke="#000" stroke-width="2" opacity=".2"/>`;
      s += `<path d="M${CX + 23} 187 L${CX - 8} 236" fill="none" stroke="#fff" stroke-width="2.4" opacity=".28"/>`;
      const belt = tubeD(c, 260, 272, { pad1: 2.8, pad2: 2.8 });
      s += `<path d="${belt}" fill="${ac}"/><ellipse cx="${CX - 8}" cy="266" rx="7" ry="5" fill="${ac}" stroke="#000" stroke-opacity=".2" stroke-width="1.4"/>`;
      s += `<path d="M${CX - 14} 271 Q${CX - 22} 288 ${CX - 31} 294M${CX - 4} 271 Q${CX} 286 ${CX - 2} 298" fill="none" stroke="${ac}" stroke-width="4" stroke-linecap="round"/>`;
      break;
    }
    case 'shirt': {
      s += sleeveLayer(c, 'short', a);
      const d = tubeD(c, 184, 258, { pad1: 4, pad2: 5 });
      s += `<path d="${d}" fill="${a}"/><path d="M${CX - 18} 181 L${CX} 217 L${CX + 18} 181 Z" fill="${SK}"/>`;
      addPat(d);
      s += `<path d="M${CX + 1} 217 L${CX + 1} 256" stroke="#000" stroke-width="1.3" opacity=".22"/>`;
      for (const y of [227, 240, 251]) s += `<circle cx="${CX + 4}" cy="${y}" r="2.2" fill="${ac}" stroke="#000" stroke-opacity=".2" stroke-width="0.8"/>`;
      s += `<path d="M${CX - 18} 181 L${CX - 31} 189 L${CX - 13} 208 L${CX - 3} 191 Z" fill="${a}" stroke="#000" stroke-opacity=".18" stroke-width="1.2"/>`;
      s += `<path d="M${CX + 18} 181 L${CX + 31} 189 L${CX + 13} 208 L${CX + 3} 191 Z" fill="${a}" stroke="#000" stroke-opacity=".18" stroke-width="1.2"/>`;
      s += `<path d="M${CX - 8} 257 Q${CX - 20} 270 ${CX - 19} 284 Q${CX - 7} 274 ${CX - 1} 264 Z" fill="${a}"/>`;
      s += `<path d="M${CX + 8} 257 Q${CX + 20} 270 ${CX + 19} 284 Q${CX + 7} 274 ${CX + 1} 264 Z" fill="${a}"/>`;
      s += `<ellipse cx="${CX}" cy="260" rx="7" ry="6" fill="${a}" stroke="#000" stroke-opacity=".18" stroke-width="1.2"/>`;
      break;
    }
    case 'blouse': {
      s += sleeveLayer(c, 'puff', a);
      const d = tubeD(c, 185, 284, { pad1: 4.5, pad2: 5.5 });
      s += `<path d="${d}" fill="${a}"/><path d="M${CX - 18} 183 L${CX} 214 L${CX + 18} 183 Z" fill="${SK}"/>`;
      addPat(d);
      s += `<path d="M${CX} 214 L${CX} 282" stroke="#000" stroke-width="1.2" opacity=".18"/>`;
      for (const y of [226, 242, 258, 272]) s += `<circle cx="${CX + 4}" cy="${y}" r="2" fill="${ac}"/>`;
      s += `<path d="M${CX - 4} 214 Q${CX - 26} 204 ${CX - 24} 222 Q${CX - 10} 222 ${CX - 2} 218 Z" fill="${ac}"/>`;
      s += `<path d="M${CX + 4} 214 Q${CX + 26} 204 ${CX + 24} 222 Q${CX + 10} 222 ${CX + 2} 218 Z" fill="${ac}"/>`;
      s += `<circle cx="${CX}" cy="216" r="4" fill="${ac}" stroke="#000" stroke-opacity=".2" stroke-width="1"/>`;
      break;
    }
    case 'sweater': {
      s += sleeveLayer(c, 'puff', a);
      const d = tubeD(c, 199, 254, { pad1: 5, pad2: 4.5 });
      s += `<path d="${d}" fill="${a}"/>`;
      addPat(d);
      for (let x = CX - 46; x <= CX + 46; x += 7) s += `<path d="M${x} 207 Q${x + (x - CX) * 0.05} 230 ${x + (x - CX) * 0.08} 249" fill="none" stroke="#000" stroke-width="1.2" opacity=".12"/>`;
      s += `<path d="M${n(CX - W(c, 249) - 4)} 248 Q${CX} 255 ${n(CX + W(c, 249) + 4)} 248" fill="none" stroke="#fff" stroke-width="2.2" opacity=".28"/>`;
      s += `<path d="M${CX - 28} 201 Q${CX} 211 ${CX + 28} 201" fill="none" stroke="#000" stroke-width="2.2" opacity=".15"/>`;
      break;
    }
    case 'sportsBra': {
      for (const sg of [-1, 1]) s += `<path d="M${CX + sg * (sW - 18)} 168 L${CX + sg * (sW - 15)} 201" stroke="${a}" stroke-width="6.5" stroke-linecap="round"/>`;
      const d = tubeD(c, 196, 234, { pad1: 2, pad2: 2 });
      s += `<path d="${d}" fill="${a}"/><path d="M${CX - 17} 194 Q${CX} 212 ${CX + 17} 194 Z" fill="${SK}"/>`;
      addPat(d);
      s += `<path d="M${CX - 28} 200 Q${CX} 210 ${CX + 28} 200" fill="none" stroke="#fff" stroke-width="2.2" opacity=".3"/>`;
      s += `<path d="M${CX - 31} 223 Q${CX} 232 ${CX + 31} 223 L${CX + 31} 233 Q${CX} 241 ${CX - 31} 233 Z" fill="${ac}"/>`;
      break;
    }
    case 'mesh': {
      const inner = tubeD(c, 196, 231, { pad1: 2.4, pad2: 2.4 });
      s += `<path d="${inner}" fill="${a}"/>`;
      addPat(inner);
      const sheer = tubeD(c, 186, 290, { pad1: 1.8, pad2: 1.8 });
      s += `<g opacity=".3"><path d="${sheer}" fill="${a}"/>${sleeveLayer(c, 'long', a)}</g>`;
      s += `<g opacity=".8">${ctx.pat(holeD(sheer, [inner]), 'dots', '#ffffff', true)}</g>`;
      s += `<path d="M${CX - 34} 190 Q${CX} 199 ${CX + 34} 190" fill="none" stroke="${ac}" stroke-width="2" opacity=".65"/>`;
      s += `<path d="M${n(CX - W(c, 288) - 1)} 288 Q${CX} 294 ${n(CX + W(c, 288) + 1)} 288" fill="none" stroke="${ac}" stroke-width="2" opacity=".6"/>`;
      break;
    }
    case 'kimonoTop': {
      let sd = '';
      for (const sg of [-1, 1]) {
        const d = poly([[CX + sg * (sW + 2), 185], [CX + sg * (sW + 42), 256], [CX + sg * (sW + 37), 307], [CX + sg * (wW + 6), 262]]);
        sd += d + ' ';
        s += `<path d="${d}" fill="${a}"/>`;
        s += `<path d="M${CX + sg * (sW + 36)} 259 L${CX + sg * (sW + 32)} 300" stroke="${ac}" stroke-width="4" opacity=".85" stroke-linecap="round"/>`;
      }
      addPat(sd);
      const d = tubeD(c, 186, 276, { pad1: 3, pad2: 3.5 });
      s += `<path d="${d}" fill="${a}"/><path d="M${CX - 25} 184 L${CX} 246 L${CX + 25} 184 Z" fill="${SK}"/>`;
      addPat(d);
      s += `<path d="M${CX - 25} 184 L${CX} 246 M${CX + 25} 184 L${CX} 246" fill="none" stroke="${ac}" stroke-width="6" stroke-linejoin="round"/>`;
      s += `<path d="${tubeD(c, 262, 279, { pad1: 4.5, pad2: 4.5 })}" fill="${ac}"/>`;
      s += `<rect x="${CX - 10}" y="261" width="20" height="19" rx="4" fill="${ac}" stroke="#000" stroke-opacity=".2" stroke-width="1.4"/><circle cx="${CX}" cy="271" r="4" fill="${GOLD}"/>`;
      break;
    }
    default: {
      const d = tubeD(c, 188, 250, { pad1: 2, pad2: 2 });
      s += `<path d="${d}" fill="${a}"/>`;
      addPat(d);
    }
  }
  return s;
}
