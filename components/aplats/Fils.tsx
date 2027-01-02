'use client';
import { useEffect, useRef } from 'react';
import { borne, branche, C, doux, mix } from './toile';

/**
 * Cent fils pour cent emplois, dont un citron : celui du lecteur. Le même faisceau raconte trois choses au défilement :
 *  0. un ruban qui se retourne (la conviction) ; 1. soixante fils se nouent, quarante restent droits (FMI, 2024) ;
 *  2. le faisceau se sépare, dans la proportion 92 M / 170 M (Forum économique mondial, 2025).
 */
const N = 100, S = 44, MIEN = 52;
const BAS = Math.round((92 / (92 + 170)) * N); // 35 fils vers le bas
const rang = (i: number) => (i * 61) % N; // mélange fixe : les fils ne partent pas par blocs

export function Fils() {
  const sec = useRef<HTMLElement>(null), cv = useRef<HTMLCanvasElement>(null), sc = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const se = sec.current!, s = sc.current!;
    const b = branche(cv.current!, (g, { W, H, t, calme, mx }) => {
      const r = se.getBoundingClientRect();
      let p = borne(-r.top / Math.max(1, r.height - H));
      if (calme) p = p < 0.28 ? 0 : p < 0.66 ? 0.48 : 1;
      const A = borne((p - 0.16) / 0.2), B = borne((p - 0.56) / 0.2), et = p < 0.27 ? 0 : p < 0.67 ? 1 : 2;
      if (s.dataset.etape !== String(et)) s.dataset.etape = String(et);
      const m = W < 900, cx = m ? W * 0.37 : W * 0.58, hy = m ? H * 0.47 : H * 0.15, hb = m ? H * 0.84 : H * 0.83, R = m ? W * 0.3 : Math.min(W * 0.15, H * 0.3);
      const hes = doux((Math.sin(t * 0.7) + 1) / 2), fin = m ? 0.5 : 0.7, ym = m ? H * 0.6 : H * 0.5;
      const trait = (i: number) => {
        const q = rang(i), a = doux(A * 1.5 - q * 0.005), c = doux(B * 1.5 - q * 0.005), noue = q < 60, l = noue ? q / 60 : (q - 60) / 40;
        g.beginPath();
        for (let k = 0; k <= S; k++) {
          const u = k / S;
          const tw = Math.cos(u * 4.6 + t * 0.28 + mx * 0.25), o = (i - 49.5) / N;
          let x = u * W * 1.04 - W * 0.02, y = H * (m ? 0.68 : 0.66) + o * H * 0.46 * tw + Math.sin(u * 3.4 + t * 0.35) * H * 0.07;
          if (a > 0) {
            let x1: number, y1: number;
            if (noue) { const th = l * 6.2832 + t * 0.12 + u * 2.35; x1 = cx + Math.cos(th) * R; y1 = mix(hb, hy, u) + Math.sin(th) * R * 0.2; }
            else { x1 = cx + R * 1.45 + l * (m ? W * 0.14 : W * 0.13); y1 = mix(hb, hy, u); }
            x = mix(x, x1, a); y = mix(y, y1, a);
          }
          if (c > 0) {
            const bas = i === MIEN ? hes : q < BAS ? 1 : 0, e = doux((u - 0.3) / 0.62);
            const fx = u * W * fin * 1.02 - W * 0.02, base = ym + o * H * 0.09;
            const haut = (m ? H * 0.53 : H * 0.27) + (q / N - 0.67) * H * (m ? 0.1 : 0.26), dessous = (m ? H * 0.8 : H * 0.77) + (q / BAS - 0.5) * H * (m ? 0.05 : 0.14);
            const cible = i === MIEN ? mix(m ? H * 0.535 : H * 0.3, m ? H * 0.8 : H * 0.77, hes) : bas ? dessous : haut;
            x = mix(x, fx, c); y = mix(y, mix(base, cible, e) + Math.sin(u * 6 + t * 0.6 + o * 2) * H * 0.012, c);
          }
          if (k) g.lineTo(x, y); else g.moveTo(x, y);
        }
        const teinte = c > 0.5 ? (q < BAS ? '#8f9ccf' : '#8fb9ff') : noue && a > 0.5 ? '#8fb9ff' : a > 0.5 ? '#5c6aa8' : i % 3 ? '#6f8dff' : '#b3d6ff';
        g.strokeStyle = i === MIEN ? C.citron : teinte; g.lineWidth = i === MIEN ? 3.5 : 1; g.stroke();
      };
      for (let i = 0; i < N; i++) if (i !== MIEN) trait(i);
      trait(MIEN);
    }, { hote: s });
    return b.fin;
  }, []);
  return (
    <section ref={sec} className="fils" data-nuit aria-labelledby="ap-fils-t">
      <div ref={sc} className="fils-scene" data-etape="0">
        <canvas ref={cv} aria-hidden="true" />
        <div className="fils-etape e0"><h2 id="ap-fils-t">L’IA va transformer chaque métier. La vraie question est de savoir comment vous allez vous y préparer.</h2></div>
        <div className="fils-etape e1">
          <p className="fils-n">60&nbsp;%</p>
          <p className="fils-t">des emplois des économies avancées sont exposés à l’IA.</p>
          <p className="fils-s">Cent fils, cent emplois&nbsp;: soixante se nouent. Source&nbsp;: FMI, 2024.</p>
        </div>
        <div className="fils-etape e2">
          <h3>Des emplois disparaissent, d’autres apparaissent. <span>Tout l’enjeu est de savoir de quel côté est le vôtre.</span></h3>
          <p className="fils-haut"><b>170&nbsp;M</b>d’emplois créés dans le monde d’ici 2030</p>
          <p className="fils-bas"><b>92&nbsp;M</b>d’emplois supprimés sur la même période</p>
          <p className="fils-s">Faisceaux proportionnels aux emplois. Source&nbsp;: Forum économique mondial, 2025.</p>
        </div>
      </div>
    </section>
  );
}
