// MUSE — нижняя часть гардероба: 11 фасонов.
import { CX, n, pt, W, legW, skirtW, curve, segs, GOLD } from './art-core.js';
import { tubeD, holeD } from './art-shape.js';

export function drawBottom(c, look, ctx) {
  const a = look.a, b = look.b, ac = look.c, SK = ctx.skin, pat = look.pat;
  const bW = c.body.bW, wW = c.body.wW, hW = c.body.hW;
  let s = '';
  const P = (d, color = ac) => { s += ctx.pat(d, pat, color, true); };
  const F = (d, fill, rule = 'evenodd') => { s += `<path d="${d}" fill="${fill}" fill-rule="${rule}"/>`; };

  switch (look.bot) {
    case 'shorts': {
      const gap = `M${CX} 343 L${CX - 8} 368 L${CX + 8} 368 Z`;
      const d = holeD(tubeD(c, 294, 364, { pad1: 2, pad2: 3.2, flare: 1 }), [gap]);
      F(d, b); P(d);
      s += `<path d="M${n(CX - W(c, 301) - 2)} 300 Q${CX} 306 ${n(CX + W(c, 301) + 2)} 300" fill="none" stroke="#000" stroke-width="1.6" opacity=".2"/>`;
      s += `<path d="M${CX} 300 L${CX} 342" stroke="#000" stroke-width="1.3" opacity=".22"/>`;
      s += `<path d="M${n(CX - W(c, 358) - 2)} 359 Q${CX - 26} 365 ${CX - 9} 362M${n(CX + W(c, 358) + 2)} 359 Q${CX + 26} 365 ${CX + 9} 362" fill="none" stroke="#fff" stroke-width="1.8" opacity=".25"/>`;
      break;
    }
    case 'microShorts': {
      const gap = `M${CX} 335 L${CX - 8} 362 L${CX + 8} 362 Z`;
      const d = holeD(tubeD(c, 324, 357, { pad1: 2, pad2: 3 }), [gap]);
      F(d, b); P(d);
      const tx = W(c, 328) + 2;
      for (const sg of [-1, 1]) {
        s += `<path d="M${CX + sg * tx} 327 Q${CX + sg * (tx + 13)} 319 ${CX + sg * (tx + 15)} 330 Q${CX + sg * (tx + 6)} 331 ${CX + sg * tx} 332 Q${CX + sg * (tx + 9)} 339 ${CX + sg * (tx + 5)} 344" fill="none" stroke="${ac}" stroke-width="3" stroke-linecap="round"/>`;
      }
      s += `<path d="M${n(CX - W(c, 326) - 2)} 326 Q${CX} 331 ${n(CX + W(c, 326) + 2)} 326" fill="none" stroke="${ac}" stroke-width="2.2" opacity=".85"/>`;
      break;
    }
    case 'bikiniBottom': {
      const lx = CX - W(c, 326) - 2, rx = CX + W(c, 326) + 2;
      const d = `M${n(lx)} 325 Q${CX - 22} 333 ${CX} 338 Q${CX + 22} 333 ${n(rx)} 325 Q${CX + 24} 342 ${CX + 20} 354 Q${CX + 9} 363 ${CX} 365 Q${CX - 9} 363 ${CX - 20} 354 Q${CX - 24} 342 ${n(lx)} 325 Z`;
      F(d, b, 'nonzero'); P(d);
      for (const sg of [-1, 1]) {
        const x = CX + sg * (W(c, 327) + 2);
        s += `<circle cx="${n(x)}" cy="326" r="5.5" fill="${ac}"/><path d="M${n(x)} 326 Q${n(x + sg * 13)} 318 ${n(x + sg * 16)} 328M${n(x)} 326 Q${n(x + sg * 10)} 335 ${n(x + sg * 4)} 338" fill="none" stroke="${ac}" stroke-width="3" stroke-linecap="round"/>`;
      }
      s += `<circle cx="${CX}" cy="339" r="3" fill="none" stroke="${ac}" stroke-width="2"/>`;
      break;
    }
    case 'miniSkirt': {
      const d = tubeD(c, 292, 379, { pad1: 2, pad2: 3.2, flare: 4 });
      F(d, b, 'nonzero'); P(d);
      s += `<path d="M${n(CX - W(c, 299) - 2)} 298 Q${CX} 304 ${n(CX + W(c, 299) + 2)} 298" fill="none" stroke="#000" stroke-width="1.8" opacity=".2"/>`;
      s += `<path d="M${CX} 302 L${CX} 380" stroke="#000" stroke-width="1.2" opacity=".18"/>`;
      s += `<path d="M${n(CX - W(c, 376) - 5)} 374 Q${CX} 384 ${n(CX + W(c, 376) + 5)} 374" fill="none" stroke="#fff" stroke-width="2" opacity=".25"/>`;
      break;
    }
    case 'pleatedSkirt': {
      const d = tubeD(c, 294, 393, { pad1: 2, pad2: 3, flare: 13 });
      F(d, b, 'nonzero'); P(d);
      const hemW = W(c, 391) + 16;
      for (let i = -7; i <= 7; i++) {
        const t = i / 7;
        s += `<path d="M${n(CX + t * wW * 0.9)} 301 L${n(CX + t * hemW)} 391" stroke="#000" stroke-width="1.4" opacity=".26"/>`;
        s += `<path d="M${n(CX + t * wW * 0.9 + 1.5)} 301 L${n(CX + t * hemW + 2.5)} 391" stroke="#fff" stroke-width="1" opacity=".16"/>`;
      }
      s += `<path d="M${n(CX - W(c, 300) - 2)} 299 Q${CX} 305 ${n(CX + W(c, 300) + 2)} 299" fill="none" stroke="${ac}" stroke-width="3" opacity=".85"/>`;
      break;
    }
    case 'cargoShorts': {
      const gap = `M${CX} 341 L${CX - 17} 393 L${CX + 17} 393 Z`;
      const d = holeD(tubeD(c, 294, 390, { pad1: 3, pad2: 5.5, flare: 1.5 }), [gap]);
      F(d, b); P(d);
      const px = W(c, 358) + 3;
      for (const sg of [-1, 1]) {
        const x = CX + sg * px;
        s += `<rect x="${n(x - 10)}" y="350" width="20" height="24" rx="3" fill="#000" opacity=".2"/>`;
        s += `<rect x="${n(x - 10)}" y="350" width="20" height="24" rx="3" fill="none" stroke="${ac}" stroke-width="1.8" opacity=".85"/>`;
        s += `<path d="M${n(x - 10)} 357 L${n(x + 10)} 357" stroke="${ac}" stroke-width="1.8" opacity=".85"/>`;
        s += `<path d="M${n(CX + sg * (wW + 6))} 300 Q${n(CX + sg * (wW + 15))} 332 ${n(CX + sg * (hW + 2))} 342" fill="none" stroke="${ac}" stroke-width="2.4" opacity=".8"/>`;
      }
      s += `<path d="M${CX} 300 L${CX} 340" stroke="#000" stroke-width="1.3" opacity=".22"/>`;
      s += `<path d="M${n(CX - W(c, 386) - 6)} 385 Q${CX} 392 ${n(CX + W(c, 386) + 6)} 385" fill="none" stroke="#fff" stroke-width="1.8" opacity=".22"/>`;
      break;
    }
    case 'pants': {
      const d = tubeD(c, 294, 594, { pad1: 2, pad2: 6, flare: 4 });
      F(d, b, 'nonzero'); P(d);
      s += `<path d="M${n(CX - W(c, 300) - 2)} 299 Q${CX} 304 ${n(CX + W(c, 300) + 2)} 299" fill="none" stroke="#000" stroke-width="2" opacity=".22"/>`;
      s += `<path d="M${CX} 303 C${CX - 2} 390 ${CX - 1} 500 ${CX} 594" fill="none" stroke="#000" stroke-width="1.4" opacity=".22"/>`;
      s += `<path d="M${n(CX - 21)} 304 Q${n(CX - 32)} 322 ${n(CX - 22)} 344M${n(CX + 21)} 304 Q${n(CX + 32)} 322 ${n(CX + 22)} 344" fill="none" stroke="#000" stroke-width="1.5" opacity=".22"/>`;
      s += `<path d="M${n(CX - W(c, 590) - 8)} 590 L${n(CX - 5)} 590M${n(CX + 5)} 590 L${n(CX + W(c, 590) + 8)} 590" stroke="#fff" stroke-width="2" opacity=".22"/>`;
      break;
    }
    case 'cargoPants': {
      const d = tubeD(c, 298, 588, { pad1: 4, pad2: 8, flare: 3 });
      F(d, b, 'nonzero'); P(d);
      s += `<path d="M${CX} 304 C${CX + 2} 400 ${CX - 1} 500 ${CX} 588" fill="none" stroke="#000" stroke-width="1.5" opacity=".22"/>`;
      const px = W(c, 426) + 2;
      for (const sg of [-1, 1]) {
        const x = CX + sg * px;
        s += `<rect x="${n(x - 12)}" y="404" width="24" height="32" rx="4" fill="#000" opacity=".18"/>`;
        s += `<rect x="${n(x - 12)}" y="404" width="24" height="32" rx="4" fill="none" stroke="${ac}" stroke-width="2" opacity=".8"/>`;
        s += `<path d="M${n(x - 12)} 414 L${n(x + 12)} 414M${n(x - 6)} 404 L${n(x - 6)} 414" stroke="${ac}" stroke-width="2" opacity=".8"/>`;
        s += `<path d="M${n(CX + sg * (W(c, 578) + 2))} 500 L${n(CX + sg * (W(c, 584) + 5))} 579" stroke="${ac}" stroke-width="2.4" opacity=".8"/>`;
      }
      s += `<path d="M${n(CX - W(c, 582) - 9)} 582 L${n(CX - 7)} 582M${n(CX + 7)} 582 L${n(CX + W(c, 582) + 9)} 582" stroke="#fff" stroke-width="2" opacity=".22"/>`;
      break;
    }
    case 'leggings': {
      const gap = `M${CX - 2} 345 L${CX + 2} 345 L${CX + 17} 590 L${CX - 17} 590 Z`;
      const d = holeD(tubeD(c, 294, 572, { side: legW, pad1: 1.3, pad2: 1.3 }), [gap]);
      F(d, b); P(d);
      for (const sg of [-1, 1]) {
        const pts = [306, 360, 420, 480, 540, 566].map(y => [CX + sg * (legW(c, y) - 2.2), y]);
        s += `<path d="${curve(pts)}" fill="none" stroke="${ac}" stroke-width="2.6" opacity=".9"/>`;
      }
      s += `<path d="M${n(CX - W(c, 300) - 1)} 299 Q${CX} 305 ${n(CX + W(c, 300) + 1)} 299" fill="none" stroke="#000" stroke-width="1.8" opacity=".22"/>`;
      break;
    }
    case 'cutoutPants': {
      const gap = `M${CX - 2} 345 L${CX + 2} 345 L${CX + 15} 592 L${CX - 15} 592 Z`;
      const holes = [gap];
      for (const sg of [-1, 1]) holes.push(`M${CX + sg * (W(c, 327) - 12) - 13} 328 a13 20 0 1 0 26 0 a13 20 0 1 0 -26 0 Z`);
      const d = holeD(tubeD(c, 294, 588, { side: legW, pad1: 2, pad2: 2.2 }), holes);
      F(d, b); P(d);
      for (const sg of [-1, 1]) {
        const cx = CX + sg * (W(c, 327) - 12);
        s += `<ellipse cx="${n(cx)}" cy="328" rx="13" ry="20" fill="none" stroke="${ac}" stroke-width="2.6" opacity=".9"/>`;
        s += `<path d="M${n(cx - 17)} 302 Q${n(cx - 22)} 326 ${n(cx - 15)} 352" fill="none" stroke="${ac}" stroke-width="2.2" opacity=".8"/>`;
      }
      s += `<path d="M${CX} 303 L${CX} 342M${n(CX - W(c, 300) - 2)} 300 Q${CX} 306 ${n(CX + W(c, 300) + 2)} 300" fill="none" stroke="#000" stroke-width="1.5" opacity=".22"/>`;
      break;
    }
    case 'slitSkirt': {
      const hw = skirtW(c, 598) + 2.6;
      const slit = `M${CX + 7} 383 L${CX + 20} 383 L${n(CX + hw - 7)} 601 L${CX + 3} 601 Z`;
      const d = holeD(tubeD(c, 294, 598, { side: skirtW, pad1: 2, pad2: 2.6 }), [slit]);
      F(d, b); P(d);
      s += `<path d="M${CX + 7} 383 L${CX + 3} 601M${CX + 20} 383 L${n(CX + hw - 7)} 600" fill="none" stroke="${ac}" stroke-width="2.6" opacity=".9"/>`;
      s += `<path d="M${n(CX - W(c, 300) - 2)} 299 Q${CX} 305 ${n(CX + W(c, 300) + 2)} 299" fill="none" stroke="#000" stroke-width="2" opacity=".22"/>`;
      s += `<path d="M${CX - 18} 310 C${CX - 24} 390 ${CX - 22} 480 ${CX - 30} 594M${CX - 34} 370 C${CX - 40} 450 ${CX - 44} 520 ${CX - 52} 594" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/>`;
      break;
    }
    default:
      F(tubeD(c, 294, 364, { pad1: 2, pad2: 3 }), b, 'nonzero'); P(tubeD(c, 294, 364, { pad1: 2, pad2: 3 }));
  }
  return s;
}
