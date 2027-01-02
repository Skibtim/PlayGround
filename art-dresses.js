// MUSE — платья, комбинезоны и купальники: 11 фасонов.
import { CX, n, pt, W, legW, skirtW, curve, segs, poly, GOLD } from './art-core.js';
import { tubeD, holeD, flaredSkirtD, sleeveLayer } from './art-shape.js';

export function drawDress(c, look, ctx) {
  const a = look.a, b = look.b, ac = look.c, SK = ctx.skin, pat = look.pat;
  const sW = c.body.sW, bW = c.body.bW, wW = c.body.wW, hW = c.body.hW;
  let s = '';
  const F = (d, fill, rule = 'evenodd') => { s += `<path d="${d}" fill="${fill}" fill-rule="${rule}"/>`; };
  const P = (d, color = ac) => { s += ctx.pat(d, pat, color, true); };

  switch (look.dress || 'slipDress') {
    case 'slipDress': {
      const d = tubeD(c, 198, 382, { pad1: 2, pad2: 3.6, flare: 1 });
      for (const sg of [-1, 1]) s += `<path d="M${CX + sg * (sW - 16)} 177 L${n(CX + sg * (W(c, 201) + 1.5))} 201" stroke="${a}" stroke-width="3.4" stroke-linecap="round"/>`;
      F(d, a, 'nonzero'); P(d);
      s += `<path d="M${CX - 27} 195 Q${CX} 226 ${CX + 27} 195 Z" fill="${SK}"/>`;
      s += `<path d="M${CX - 27} 195 Q${CX} 226 ${CX + 27} 195" fill="none" stroke="${ac}" stroke-width="2.2" opacity=".85"/>`;
      s += `<path d="M${CX - 30} 215 C${CX - 38} 260 ${CX - 28} 300 ${CX - 34} 356" fill="none" stroke="#fff" stroke-width="3.5" opacity=".22" stroke-linecap="round"/>`;
      s += `<path d="M${CX + 24} 238 C${CX + 36} 284 ${CX + 26} 330 ${CX + 36} 374" fill="none" stroke="#000" stroke-width="3" opacity=".12" stroke-linecap="round"/>`;
      s += `<path d="M${n(CX - W(c, 378) - 4)} 379 Q${CX} 387 ${n(CX + W(c, 378) + 4)} 379" fill="none" stroke="${ac}" stroke-width="2" opacity=".7"/>`;
      break;
    }
    case 'bodycon': {
      const h1 = `M${n(CX - (W(c, 305) - 9) - 11)} 305 a11 17 0 1 0 22 0 a11 17 0 1 0 -22 0 Z`;
      const h2 = `M${n(CX + (W(c, 319) - 9) - 11)} 319 a11 17 0 1 0 22 0 a11 17 0 1 0 -22 0 Z`;
      const d = holeD(tubeD(c, 198, 486, { pad1: 1.8, pad2: 2.6 }), [h1, h2]);
      F(d, a); P(d);
      const cut = `M${CX - 13} 196 L${n(CX - sW - 4)} 193 L${n(CX - W(c, 213) - 4)} 213 L${CX - 15} 208 Z`;
      s += `<path d="${cut}" fill="${SK}"/>`;
      s += `<path d="M${n(CX - (W(c, 305) - 9))} 288 Q${n(CX - (W(c, 305) - 9) - 4)} 305 ${n(CX - (W(c, 305) - 9))} 324M${n(CX + (W(c, 319) - 9))} 302 Q${n(CX + (W(c, 319) - 9) + 4)} 319 ${n(CX + (W(c, 319) - 9))} 338" fill="none" stroke="${ac}" stroke-width="2.6" opacity=".9"/>`;
      s += `<path d="M${CX + 22} 250 C${CX + 30} 310 ${CX + 22} 390 ${CX + 28} 470" fill="none" stroke="#fff" stroke-width="3.2" opacity=".2" stroke-linecap="round"/>`;
      const ruche = [340, 360, 380, 400, 420, 440, 460];
      for (const y of ruche) {
        const w = W(c, y) + 2 - (y - 336) / 10;
        s += `<path d="M${n(CX + w - 16)} ${y} Q${n(CX + w - 6)} ${y + 4} ${n(CX + w)} ${y - 2}M${n(CX - w + 8)} ${y + 5} Q${n(CX - w + 18)} ${y + 9} ${n(CX - w + 26)} ${y + 4}" fill="none" stroke="#000" stroke-width="1.4" opacity=".2"/>`;
      }
      s += `<path d="M${n(CX - W(c, 483) - 2)} 481 Q${CX} 489 ${n(CX + W(c, 483) + 2)} 481" fill="none" stroke="${ac}" stroke-width="2.2" opacity=".75"/>`;
      break;
    }
    case 'gown': {
      const hw = W(c, 604) + 14 + 10;
      // Шлейф
      s += `<path d="M${n(CX + 20)} 560 C${n(CX + 70)} 580 ${n(CX + 92)} 606 ${n(CX + 108)} 618 C${n(CX + 58)} 622 ${n(CX + 20)} 614 ${n(CX)} 606 Z" fill="${a}" opacity=".55"/>`;
      const slit = `M${CX - 9} 379 L${CX - 22} 379 L${n(CX - hw + 7)} 605 L${CX - 2} 605 Z`;
      const d = holeD(tubeD(c, 207, 604, { pad1: 2, pad2: 14, flare: 10 }), [slit]);
      F(d, a); P(d);
      for (const sg of [-1, 1]) {
        const cup = `M${CX + sg * 2} 203 C${CX + sg * 7} 186 ${CX + sg * 20} 183 ${CX + sg * (bW - 5)} 194 C${CX + sg * (bW - 1)} 198 ${CX + sg * (bW + 1)} 203 ${CX + sg * (bW + 1)} 211 L${CX + sg * 2} 213 Z`;
        s += `<path d="${cup}" fill="${a}"/>`;
        s += `<path d="M${CX + sg * (sW + 2)} 200 Q${CX + sg * (sW + 9)} 208 ${CX + sg * (sW + 16)} 208" fill="none" stroke="${a}" stroke-width="14" stroke-linecap="round" opacity=".95"/>`;
      }
      s += `<path d="M${CX - 3} 204 Q${CX} 213 ${CX + 3} 204" fill="none" stroke="${SK}" stroke-width="6"/>`;
      s += `<path d="M${CX - 22} 379 L${CX - 2} 605M${CX - 9} 379 L${n(CX - hw + 7)} 600" fill="none" stroke="${ac}" stroke-width="2.8" opacity=".9"/>`;
      s += `<path d="M${CX - 10} 380 C${CX - 18} 440 ${CX - 26} 520 ${CX - 34} 596" fill="none" stroke="#fff" stroke-width="3.5" opacity=".2" stroke-linecap="round"/>`;
      s += `<path d="M${CX + 8} 380 C${CX + 22} 460 ${CX + 36} 530 ${CX + 44} 590" fill="none" stroke="#000" stroke-width="4" opacity=".12" stroke-linecap="round"/>`;
      for (const y of [280, 300, 320]) s += `<path d="M${CX + 16} ${y} Q${CX + 26} ${y + 8} ${CX + 34} ${y + 4}M${CX - 14} ${y + 4} Q${CX - 24} ${y + 10} ${CX - 34} ${y + 2}" fill="none" stroke="#000" stroke-width="1.3" opacity=".18"/>`;
      break;
    }
    case 'sundress': {
      for (const sg of [-1, 1]) s += `<path d="M${CX + sg * (sW - 14)} 166 L${n(CX + sg * (sW - 16))} 201" stroke="${a}" stroke-width="4.5" stroke-linecap="round"/>`;
      const bod = tubeD(c, 197, 298, { pad1: 2, pad2: 2 });
      F(bod, a, 'nonzero'); P(bod);
      const skirt = flaredSkirtD(c, 296, 397, W(c, 296) + 2, wW + 35, 2);
      F(skirt, a, 'nonzero'); P(skirt);
      s += `<path d="M${CX - 22} 194 Q${CX - 10} 207 ${CX} 198 Q${CX + 10} 207 ${CX + 22} 194 Q${CX} 203 ${CX - 22} 194 Z" fill="${SK}"/>`;
      s += `<path d="M${n(CX - W(c, 296) - 2.5)} 295 Q${CX} 301 ${n(CX + W(c, 296) + 2.5)} 295 L${n(CX + W(c, 296) + 2.5)} 303 Q${CX} 309 ${n(CX - W(c, 296) - 2.5)} 303 Z" fill="${ac}"/>`;
      s += `<circle cx="${CX}" cy="299" r="4.5" fill="${ac}" stroke="#000" stroke-opacity=".2" stroke-width="1.1"/>`;
      s += `<path d="M${n(CX - wW - 28)} 388 Q${CX - wW - 10} 398 ${CX - 24} 393 M${CX + 24} 393 Q${CX + wW + 10} 398 ${n(CX + wW + 28)} 388" fill="none" stroke="#fff" stroke-width="2.2" opacity=".3"/>`;
      s += `<path d="M${CX - 12} 206 C${CX - 22} 232 ${CX - 8} 258 ${CX - 16} 288" fill="none" stroke="#fff" stroke-width="3" opacity=".22" stroke-linecap="round"/>`;
      break;
    }
    case 'romper': {
      const gap = `M${CX - 1} 340 L${CX + 1} 340 L${CX + 15} 370 L${CX - 15} 370 Z`;
      const d = holeD(tubeD(c, 188, 366, { pad1: 2, pad2: 2.8 }), [gap]);
      F(d, a); P(d);
      s += `<path d="M${CX - 20} 185 L${CX} 234 L${CX + 20} 185 Z" fill="${SK}"/>`;
      s += `<path d="M${CX - 20} 185 L${CX} 234 L${CX + 20} 185" fill="none" stroke="${ac}" stroke-width="2.6" opacity=".85"/>`;
      s += `<path d="${tubeD(c, 286, 297, { pad1: 2.8, pad2: 2.8 })}" fill="${ac}"/>`;
      s += `<circle cx="${CX}" cy="291" r="5" fill="${GOLD}" stroke="#000" stroke-opacity=".2" stroke-width="1"/>`;
      s += `<path d="M${CX} 298 L${CX} 340" stroke="#000" stroke-width="1.4" opacity=".22"/>`;
      s += `<path d="M${n(CX - W(c, 363) - 3)} 363 Q${CX - 26} 370 ${CX - 9} 366M${n(CX + W(c, 363) + 3)} 363 Q${CX + 26} 370 ${CX + 9} 366" fill="none" stroke="#fff" stroke-width="2" opacity=".25"/>`;
      break;
    }
    case 'swimsuit': {
      const left = [];
      for (let i = 0; i <= 18; i++) { const y = 192 + i * 7.5; left.push([CX - (W(c, y) + 1.6), y]); }
      const rightRev = left.map(([x, y]) => [2 * CX - x, y]).reverse();
      const outer = curve(left) + ` C${n(CX - hW + 4)} 345 ${CX - 22} 360 ${CX} 367 C${CX + 22} 360 ${n(CX + hW - 4)} 345 ${n(rightRev[0][0])} ${n(rightRev[0][1])}` + segs(rightRev) + ' Z';
      const h1 = `M${n(CX - (W(c, 305) - 8) - 8)} 305 a8 14 0 1 0 16 0 a8 14 0 1 0 -16 0 Z`;
      const h2 = `M${n(CX + (W(c, 305) - 8) - 8)} 305 a8 14 0 1 0 16 0 a8 14 0 1 0 -16 0 Z`;
      const d = holeD(outer, [h1, h2]);
      F(d, a); P(d);
      for (const sg of [-1, 1]) s += `<path d="M${CX + sg * 11} 149 Q${CX + sg * 13} 180 ${CX + sg * 26} 203" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round"/>`;
      s += `<path d="M${CX - 24} 190 L${CX} 253 L${CX + 24} 190 Z" fill="${SK}"/>`;
      s += `<path d="M${CX - 24} 190 L${CX} 253 L${CX + 24} 190" fill="none" stroke="${ac}" stroke-width="2.4" opacity=".85"/>`;
      s += `<path d="M${n(CX - (W(c, 305) - 8))} 296 Q${n(CX - (W(c, 305) - 8) - 4)} 305 ${n(CX - (W(c, 305) - 8))} 314M${n(CX + (W(c, 305) - 8))} 296 Q${n(CX + (W(c, 305) - 8) + 4)} 305 ${n(CX + (W(c, 305) - 8))} 314" fill="none" stroke="${ac}" stroke-width="2.4" opacity=".9"/>`;
      s += `<path d="M${CX - 26} 222 C${CX - 36} 270 ${CX - 22} 320 ${CX - 16} 354" fill="none" stroke="#fff" stroke-width="3.2" opacity=".25" stroke-linecap="round"/>`;
      s += `<circle cx="${CX}" cy="255" r="3.5" fill="none" stroke="${GOLD}" stroke-width="1.8"/>`;
      break;
    }
    case 'blazerDress': {
      s += sleeveLayer(c, 'long', a);
      const d = tubeD(c, 188, 398, { pad1: 4, pad2: 5 });
      F(d, a, 'nonzero'); P(d);
      s += `<path d="M${CX - 24} 185 L${CX} 252 L${CX + 24} 185 Z" fill="${SK}"/>`;
      s += `<path d="M${CX - 24} 184 L${CX - 11} 184 L${CX + 6} 256 L${CX - 25} 232 Z" fill="${a}" stroke="#000" stroke-opacity=".2" stroke-width="1.4"/>`;
      s += `<path d="M${CX + 24} 184 L${CX + 11} 184 L${CX + 6} 256 L${CX + 25} 232 Z" fill="${a}" stroke="#000" stroke-opacity=".2" stroke-width="1.4"/>`;
      s += `<path d="M${CX - 25} 184 Q${CX - 38} 200 ${CX - 30} 232M${CX + 25} 184 Q${CX + 38} 200 ${CX + 30} 232" fill="none" stroke="${ac}" stroke-width="6" stroke-linecap="round"/>`;
      s += `<path d="M${CX + 6} 256 L${CX + 6} 397" stroke="#000" stroke-width="1.6" opacity=".24"/>`;
      for (const [x, y] of [[CX + 15, 272], [CX + 15, 292], [CX - 13, 272], [CX - 13, 292]]) s += `<circle cx="${x}" cy="${y}" r="3.4" fill="${ac}" stroke="#000" stroke-opacity=".25" stroke-width="0.9"/>`;
      s += `<path d="M${CX - 28} 330 Q${CX - 22} 338 ${CX - 12} 332M${CX + 28} 330 Q${CX + 22} 338 ${CX + 12} 332" fill="none" stroke="#000" stroke-width="1.6" opacity=".25" stroke-linecap="round"/>`;
      s += `<path d="M${CX - 1} 262 C${CX - 2} 320 ${CX - 1} 370 ${CX - 1} 396" fill="none" stroke="#fff" stroke-width="3" opacity=".16" stroke-linecap="round"/>`;
      break;
    }
    case 'catsuit': {
      // Ноги
      const gap = `M${CX - 2} 344 L${CX + 2} 344 L${CX + 16} 590 L${CX - 16} 590 Z`;
      const legs = holeD(tubeD(c, 320, 588, { side: legW, pad1: 1.8, pad2: 2 }), [gap]);
      F(legs, a); P(legs);
      // Торс
      const h1 = `M${n(CX - (W(c, 302) - 9) - 10)} 302 a10 16 0 1 0 20 0 a10 16 0 1 0 -20 0 Z`;
      const h2 = `M${n(CX + (W(c, 316) - 9) - 10)} 316 a10 16 0 1 0 20 0 a10 16 0 1 0 -20 0 Z`;
      const torso = holeD(tubeD(c, 188, 338, { pad1: 1.8, pad2: 1.8 }), [h1, h2]);
      F(torso, a); P(torso);
      s += sleeveLayer(c, 'long', a);
      s += `<path d="M${CX - 21} 186 L${CX} 246 L${CX + 21} 186 Z" fill="${SK}"/>`;
      s += `<path d="M${CX - 21} 186 L${CX} 246 L${CX + 21} 186" fill="none" stroke="${ac}" stroke-width="2.4" opacity=".85"/>`;
      for (const sg of [-1, 1]) {
        const cx = CX + sg * (W(c, 302) - 9), cx2 = CX + sg * (W(c, 316) - 9);
        s += `<ellipse cx="${n(cx)}" cy="302" rx="10" ry="16" fill="none" stroke="${ac}" stroke-width="2.4" opacity=".9"/>`;
        s += `<ellipse cx="${n(cx2)}" cy="316" rx="10" ry="16" fill="none" stroke="${ac}" stroke-width="2.4" opacity=".9"/>`;
        const pts = [322, 380, 440, 500, 560, 584].map(y => [CX + sg * (legW(c, y) - 2.4), y]);
        s += `<path d="${curve(pts)}" fill="none" stroke="${ac}" stroke-width="2.8" opacity=".9"/>`;
      }
      s += `<path d="M${n(CX - W(c, 334) - 1)} 332 Q${CX} 340 ${n(CX + W(c, 334) + 1)} 332" fill="none" stroke="${ac}" stroke-width="2.4" opacity=".85"/>`;
      s += `<path d="M${CX + 26} 208 C${CX + 36} 250 ${CX + 20} 300 ${CX + 24} 336" fill="none" stroke="#fff" stroke-width="2.8" opacity=".2" stroke-linecap="round"/>`;
      break;
    }
    case 'wrapDress': {
      const bod = tubeD(c, 190, 300, { pad1: 2, pad2: 2 });
      F(bod, a, 'nonzero'); P(bod);
      const hemW = wW + 37;
      const slit = `M${CX + 7} 340 L${CX + 18} 340 L${n(CX + hemW - 8)} 424 L${CX + 5} 424 Z`;
      const skirt = holeD(flaredSkirtD(c, 296, 421, W(c, 296) + 2, hemW, 3), [slit]);
      F(skirt, a); P(skirt);
      s += `<path d="M${CX - 23} 187 L${CX} 243 L${CX + 23} 187 Z" fill="${SK}"/>`;
      s += `<path d="M${CX - 23} 187 L${CX + 14} 243 L${CX + 6} 298" fill="none" stroke="#000" stroke-width="1.8" opacity=".22"/>`;
      s += `<path d="M${CX + 23} 187 L${CX - 9} 238" fill="none" stroke="#fff" stroke-width="2.6" opacity=".26"/>`;
      s += `<path d="${tubeD(c, 289, 302, { pad1: 3, pad2: 3 })}" fill="${ac}"/>`;
      s += `<ellipse cx="${CX - 9}" cy="295" rx="7.5" ry="5.5" fill="${ac}" stroke="#000" stroke-opacity=".2" stroke-width="1.2"/>`;
      s += `<path d="M${CX - 15} 301 Q${CX - 26} 320 ${CX - 34} 330M${CX - 5} 301 Q${CX - 2} 322 ${CX - 5} 338" fill="none" stroke="${ac}" stroke-width="4.5" stroke-linecap="round"/>`;
      s += `<path d="M${CX + 7} 340 L${CX + 5} 424M${CX + 18} 340 L${n(CX + hemW - 8)} 424" fill="none" stroke="${ac}" stroke-width="2.6" opacity=".9"/>`;
      s += `<path d="M${CX - 24} 308 C${CX - 38} 350 ${CX - 42} 390 ${CX - 52} 418" fill="none" stroke="#fff" stroke-width="2.8" opacity=".2" stroke-linecap="round"/>`;
      break;
    }
    case 'kaftan': {
      // Широкие рукава-крылья
      for (const sg of [-1, 1]) {
        const wing = poly([[CX + sg * (sW + 14), 206], [CX + sg * (sW + 46), 318], [CX + sg * (sW + 38), 396], [CX + sg * (sW + 6), 336], [CX + sg * (wW + 20), 274]]);
        s += `<path d="${wing}" fill="${a}" opacity=".94"/>`;
        s += `<path d="M${CX + sg * (sW + 44)} 320 L${CX + sg * (sW + 37)} 391" fill="none" stroke="${ac}" stroke-width="2.6" opacity=".8"/>`;
      }
      const hw = W(c, 604) + 46 + 10;
      const lSlit = poly([[CX - 42, 372], [CX - 27, 372], [CX - (hw - 6), 606], [CX - (hw - 28), 606]]);
      const rSlit = poly([[CX + 42, 372], [CX + 27, 372], [CX + (hw - 6), 606], [CX + (hw - 28), 606]]);
      const d = holeD(tubeD(c, 186, 604, { pad1: 8, pad2: 46, flare: 10 }), [lSlit, rSlit]);
      F(d, a); P(d);
      s += `<path d="M${CX - 26} 184 L${CX} 254 L${CX + 26} 184 Z" fill="${SK}"/>`;
      s += `<path d="M${CX - 26} 184 L${CX} 254 L${CX + 26} 184" fill="none" stroke="${ac}" stroke-width="3.2"/>`;
      s += `<path d="M${n(CX - 42)} 372 L${n(CX - (hw - 28))} 605M${n(CX - 27)} 372 L${n(CX - (hw - 6))} 605M${CX + 42} 372 L${n(CX + (hw - 28))} 605M${CX + 27} 372 L${n(CX + (hw - 6))} 605" fill="none" stroke="${ac}" stroke-width="2.6" opacity=".85"/>`;
      s += `<path d="M${n(CX - hw + 6)} 599 Q${CX} 612 ${n(CX + hw - 6)} 599" fill="none" stroke="${ac}" stroke-width="3" opacity=".85"/>`;
      s += `<path d="M${CX - 46} 226 C${CX - 58} 300 ${CX - 64} 430 ${CX - 78} 590" fill="none" stroke="#fff" stroke-width="3" opacity=".22" stroke-linecap="round"/>`;
      s += `<path d="${tubeD(c, 286, 298, { pad1: 4, pad2: 4 })}" fill="${ac}" opacity=".95"/>`;
      break;
    }
    case 'qipao': {
      s += sleeveLayer(c, 'cap', a);
      const hem = W(c, 414) + 2.5;
      const slit = `M${CX + 28} 366 L${CX + 35} 366 L${n(CX + hem + 1)} 417 L${n(CX + hem - 22)} 417 Z`;
      const d = holeD(tubeD(c, 188, 415, { pad1: 2.5, pad2: 2.5 }), [slit]);
      F(d, a); P(d);
      s += `<path d="M${CX + 28} 366 L${n(CX + hem - 22)} 414M${CX + 35} 366 L${n(CX + hem + 1)} 415" fill="none" stroke="${ac}" stroke-width="2.8" opacity=".9"/>`;
      // Воротник-стойка
      s += `<path d="M164 148 Q180 156 196 148 L195 170 Q180 177 165 170 Z" fill="${a}" stroke="${ac}" stroke-width="2.4"/>`;
      s += `<path d="M${CX} 173 Q${CX + 18} 185 ${n(CX + W(c, 208) + 1.5)} 207" fill="none" stroke="${ac}" stroke-width="3"/>`;
      for (const [x, y] of [[CX + 1, 162], [CX + 1, 172], [CX + 12, 185], [CX + 24, 197]]) {
        s += `<path d="M${x - 4} ${y} Q${x} ${y - 4} ${x + 4} ${y} Q${x} ${y + 4} ${x - 4} ${y}" fill="none" stroke="${ac}" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="1.5" fill="${GOLD}"/>`;
      }
      s += `<path d="M${CX - 26} 220 C${CX - 34} 270 ${CX - 24} 330 ${CX - 30} 402" fill="none" stroke="#fff" stroke-width="3" opacity=".2" stroke-linecap="round"/>`;
      s += `<path d="M${n(CX - hem + 2)} 410 Q${CX - 8} 419 ${CX + 8} 417" fill="none" stroke="${ac}" stroke-width="2.2" opacity=".8"/>`;
      break;
    }
    default: {
      const d = tubeD(c, 198, 382, { pad1: 2, pad2: 3.6 });
      F(d, a, 'nonzero'); P(d);
    }
  }
  return s;
}
