'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

/**
 * Ouverture de la piste « Aplats » : cent disques pour cent emplois, dont un jaune, celui du lecteur.
 * Trois scènes en aplat se succèdent au défilement dans un même cadre fixe :
 *  0. bleu : le titre ; les disques défilent en bande perforée, le jaune est le point final du titre ;
 *  1. ciel : ils se rangent en carré de 100, soixante restent pleins (FMI, 2024) ;
 *  2. jaune : le disque jaune grandit jusqu'à devenir la page.
 * Mouvement réduit : mêmes scènes, sans trajet ni bande animée.
 */
const N = 100;
const MIEN = 59; // place du disque jaune dans le carré (60e : à la frontière)
const VOISIN = 69; // juste dessous, de l'autre côté de la frontière
const BLEU = '#1f4bff', JAUNE = '#ffeb57', BLANC = '#ffffff';

const borne = (v: number) => Math.max(0, Math.min(1, v));
const doux = (v: number) => { const x = borne(v); return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** Quatre armures de tissage : trou ouvert (1) ou fermé (0). */
const armures: ((c: number, r: number) => boolean)[] = [
  (c, r) => (c + r) % 4 < 2,
  (c, r) => (Math.abs((c % 8) - 4) + r) % 4 < 2,
  (c, r) => (c - r + 40) % 4 < 2,
  (c, r) => (Math.floor(c / 2) + Math.floor(r / 2)) % 2 === 0,
];

export function Recit() {
  const cadre = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const toile = useRef<HTMLCanvasElement>(null);
  const [pause, setPause] = useState(false);
  const enPause = useRef(false);
  const relance = useRef<() => void>(() => {});

  useEffect(() => { enPause.current = pause; relance.current(); }, [pause]);

  useEffect(() => {
    const sec = cadre.current!, sc = scene.current!, cv = toile.current!;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const q = <T extends HTMLElement>(s: string) => sc.querySelector<T>(s)!;
    const bande = q('[data-bande]'), carre = q('[data-carre]'), point = q('[data-point]');
    const ciel = q('[data-ciel]'), jaune = q('[data-jaune]');
    const calme = matchMedia('(prefers-reduced-motion: reduce)');
    let W = 0, H = 0, rows = 4, pas = 60, bx = 0, by = 0, cx = 0, cy = 0, cp = 0, px = 0, py = 0, pr = 0;
    let collant = 64, pose0 = false;
    let t = 0, avant = 0, raf = 0, visible = true, mx = -999, my = -999;

    const mesure = () => {
      const o = sc.getBoundingClientRect();
      W = o.width; H = o.height; collant = parseFloat(getComputedStyle(sc).top) || 0;
      const d = Math.min(2, devicePixelRatio || 1);
      cv.width = Math.round(W * d); cv.height = Math.round(H * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      const b = bande.getBoundingClientRect(), g = carre.getBoundingClientRect(), p = point.getBoundingClientRect();
      rows = [10, 5, 4].find((r) => (r * W) / (N / r - 1) <= b.height * 1.12) ?? 4;
      pas = Math.max(W / (N / rows - 1), b.height / rows);
      bx = 0; by = b.top - o.top;
      cp = g.width / 10; cx = g.left - o.left; cy = g.top - o.top;
      // Le disque se pose sur la ligne de base, à la place du point final.
      pr = p.width / 2; px = p.left - o.left + pr; py = p.bottom - o.top - pr;
    };

    const ouverture = (c: number, r: number) => {
      const v = t / 2.6 - c * 0.045, k = Math.floor(v);
      const a = armures[((k % 4) + 4) % 4](c, r) ? 1 : 0, b = armures[(((k + 1) % 4) + 4) % 4](c, r) ? 1 : 0;
      return mix(a, b, doux((v - k - 0.72) / 0.28));
    };

    const dessine = () => {
      const r = sec.getBoundingClientRect();
      let p = borne((collant - r.top) / Math.max(1, r.height - H));
      if (calme.matches) p = p < 0.22 ? 0 : p < 0.7 ? 0.55 : 1;
      const A = borne((p - 0.05) / 0.33), Z = doux((p - 0.66) / 0.22);
      const voile = doux(A * 1.25), bord = H * (1 - voile);
      ciel.style.clipPath = `inset(${(1 - voile) * 100}% 0 0 0)`;
      const cols = N / rows, tour = cols * pas;

      // Hésitation : le jaune échange sa place avec son voisin, de part et d'autre de la frontière.
      const h = (t % 6) / 6, pose = borne((A - 0.9) / 0.1);
      const va = (h < 0.5 ? doux((h - 0.3) / 0.16) : 1 - doux((h - 0.8) / 0.16)) * pose;

      const d: { x: number; y: number; r: number; creux: number }[] = [];
      for (let i = 0; i < N; i++) {
        if (i === MIEN) continue;
        const c = i % cols, l = Math.floor(i / cols);
        const x0 = ((((c * pas + t * 9) % tour) + tour) % tour) - pas * 0.5 + bx;
        const y0 = by + (l + 0.5) * pas;
        let o = ouverture(c, l);
        const e = Math.hypot(mx - x0, my - y0);
        if (A < 0.02 && e < pas * 2.2) o = Math.max(o, 1 - e / (pas * 2.2));
        const gc = i % 10, gl = Math.floor(i / 10);
        let x1 = cx + (gc + 0.5) * cp, y1 = cy + (gl + 0.5) * cp;
        let vide = i >= 60 ? 1 : 0;
        if (i === VOISIN) { y1 -= va * cp; vide = 1 - va; }
        const k = doux(A * 1.55 - (gc + gl) * 0.028);
        const creux = vide * borne((A - 0.72 - (i - 60) * 0.004) / 0.12);
        d.push({ x: mix(x0, x1, k), y: mix(y0, y1, k) - Math.sin(k * Math.PI) * pas * 0.6, r: mix(pas * mix(0.085, 0.4, o), cp * 0.38, k), creux });
      }
      ctx.clearRect(0, 0, W, H);
      const passe = (haut: number, bas: number, teinte: string) => {
        if (bas <= haut) return;
        ctx.save(); ctx.beginPath(); ctx.rect(0, haut, W, bas - haut); ctx.clip();
        ctx.fillStyle = teinte;
        for (const s of d) {
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7);
          if (s.creux > 0) { const c = s.r * 0.86 * s.creux; ctx.moveTo(s.x + c, s.y); ctx.arc(s.x, s.y, c, 0, 7); }
          ctx.fill('evenodd');
        }
        ctx.restore();
      };
      passe(0, bord, BLANC); passe(bord, H, BLEU);

      const k = doux(A * 1.3 - 0.15);
      const gx = cx + 9.5 * cp + Math.sin(va * Math.PI) * cp * 0.9, gy = cy + 5.5 * cp + va * cp;
      const x = mix(px, gx, k), y = mix(py, gy, k);
      const loin = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 2;
      const R = mix(mix(pr, cp * 0.44, k), loin, Z);
      if (pose0) { ctx.fillStyle = JAUNE; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); }
      jaune.style.clipPath = `circle(${Z > 0 ? R : 0}px at ${x}px ${y}px)`;
      jaune.style.pointerEvents = Z > 0.9 ? 'auto' : 'none';
      sc.dataset.scene = Z > 0.5 ? '2' : A > 0.5 ? '1' : '0';
    };

    const boucle = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - avant) / 1000); avant = now;
      const vivant = visible && !enPause.current && !calme.matches;
      if (vivant) t += dt;
      dessine();
      if (vivant) raf = requestAnimationFrame(boucle);
    };
    const demande = () => { if (!raf) { avant = performance.now(); raf = requestAnimationFrame(boucle); } };
    relance.current = demande;

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; demande(); });
    io.observe(sec);
    const ro = new ResizeObserver(() => { mesure(); demande(); });
    ro.observe(sc);
    const bouge = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; const o = sc.getBoundingClientRect(); mx = e.clientX - o.left; my = e.clientY - o.top; };
    const sort = () => { mx = my = -999; };
    sc.addEventListener('pointermove', bouge); sc.addEventListener('pointerleave', sort);
    addEventListener('scroll', demande, { passive: true });
    calme.addEventListener('change', demande);
    mesure(); dessine();
    // Le point final monte avec le titre ; la toile prend le relais une fois le titre en place.
    Promise.allSettled([document.fonts?.ready, ...q('h1').getAnimations({ subtree: true }).map((a) => a.finished)]).then(() => {
      if (raf === -1) return;
      pose0 = true; mesure(); sc.classList.add('pret'); demande();
    });
    return () => {
      cancelAnimationFrame(raf); raf = -1; io.disconnect(); ro.disconnect();
      sc.removeEventListener('pointermove', bouge); sc.removeEventListener('pointerleave', sort);
      removeEventListener('scroll', demande); calme.removeEventListener('change', demande);
    };
  }, []);

  /** Au clavier, atteindre un lien de la dernière scène y amène la page. */
  const rejoint = () => {
    const s = cadre.current, v = scene.current;
    if (!s || !v || v.dataset.scene === '2') return;
    scrollTo({ top: s.getBoundingClientRect().bottom + scrollY - innerHeight, behavior: 'instant' });
  };

  return (
    <section ref={cadre} className="recit" aria-label="Cent emplois, dont le vôtre">
      <div ref={scene} className="recit-scene" data-scene="0">
        <div className="recit-couche recit-bleu">
          <h1 className="recit-titre" aria-label="L’IA est inévitable. La subir ne l’est pas.">
            <span aria-hidden="true" className="ligne l1"><span><i>L’IA est</i> <i>inévitable.</i></span></span>
            <span aria-hidden="true" className="ligne l2"><span>La subir</span></span>
            <span aria-hidden="true" className="ligne l3"><span>ne l’est pas<b data-point /></span></span>
          </h1>
          <div className="recit-intro">
            <p>L’Institut 1801 aide salariés, entreprises et territoires à s’y préparer.</p>
            <div className="recit-actions">
              <Link href="/carriere/diagnostic/#diagnostic" className="ap-btn ap-btn-blanc">Tester mon métier</Link>
              <Link href="/business/" className="ap-btn ap-btn-trait">Auditer mon entreprise</Link>
            </div>
          </div>
          <div data-bande className="recit-bande" />
        </div>

        <div data-ciel className="recit-couche recit-ciel">
          <div>
            <p className="recit-soixante"><span>60</span><small>%</small></p>
            <p className="recit-fait">des emplois des économies avancées sont exposés à l’IA.</p>
            <p className="recit-note">Exposé ne veut pas dire supprimé&nbsp;: une partie des tâches peut être faite ou aidée par l’IA. Source&nbsp;: FMI, 2024.</p>
          </div>
          <div data-carre className="recit-carre" />
        </div>

        <canvas ref={toile} className="recit-toile" aria-hidden="true" />

        <div data-jaune className="recit-couche recit-jaune">
          <h2 className="recit-question"><span>Où en est</span> <span>le vôtre&nbsp;?</span></h2>
          <div className="recit-reponse">
            <p>Un diagnostic gratuit de 3 minutes&nbsp;: ce qui va changer, ce qui restera, et vers quoi vous tourner si besoin.</p>
            <Link href="/carriere/diagnostic/#diagnostic" className="ap-btn ap-btn-encre" onFocus={rejoint}>Tester mon métier</Link>
          </div>
        </div>

        <button type="button" className="recit-pause" aria-pressed={pause} onClick={() => setPause((v) => !v)} aria-label={pause ? 'Relancer l’animation' : 'Mettre l’animation en pause'}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">{pause ? <path d="M3 1.5v11l9-5.5z" fill="currentColor" /> : <path d="M3 2h3v10H3zM8 2h3v10H8z" fill="currentColor" />}</svg>
        </button>
      </div>
    </section>
  );
}
