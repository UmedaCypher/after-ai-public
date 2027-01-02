/**
 * Outils de dessin de la piste « Aplats » : formes, trames et boucle d'animation partagée.
 * Couleurs toujours à plat ; la matière vient des trames (lignes fines, points), jamais d'un dégradé.
 */
export const C = {
  lavande: '#e9ebf8', blanc: '#ffffff', glacier: '#b3d6ff', bleu: '#2a48f5', violet: '#7a5cf0', marine: '#0b1538', citron: '#e0f45c',
} as const;
export type Couleur = keyof typeof C;

export const borne = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const doux = (v: number) => { const x = borne(v); return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };
export const sortie = (v: number) => 1 - (1 - borne(v)) ** 4;
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Avance par crans, comme un métier à tisser : immobile, puis un quart de tour franc. */
export const cran = (v: number, part = 0.3) => { const k = Math.floor(v); return k + doux((v - k - (1 - part)) / part); };

export type Genre = 'quart' | 'anneau' | 'demi' | 'feuille' | 'para' | 'disque' | 'arche' | 'carre' | 'double';
export type Trame = 'lignes' | 'points' | 'biais' | 'serre';

/** Trace une forme de côté s, centrée sur l'origine. */
export function chemin(g: CanvasRenderingContext2D, genre: Genre, s: number) {
  const h = s / 2;
  g.beginPath();
  switch (genre) {
    case 'quart': g.moveTo(-h, h); g.arc(-h, h, s, -Math.PI / 2, 0); g.closePath(); break;
    case 'anneau': g.arc(-h, h, s, -Math.PI / 2, 0); g.arc(-h, h, s * 0.52, 0, -Math.PI / 2, true); g.closePath(); break;
    case 'demi': g.arc(0, h / 2, h, Math.PI, 0); g.closePath(); break;
    case 'feuille': g.moveTo(-h, -h); g.lineTo(0, -h); g.arc(0, 0, h, -Math.PI / 2, 0); g.lineTo(h, h); g.lineTo(0, h); g.arc(0, 0, h, Math.PI / 2, Math.PI); g.closePath(); break;
    case 'para': g.moveTo(-h * 0.35, -h); g.lineTo(h, -h); g.lineTo(h * 0.35, h); g.lineTo(-h, h); g.closePath(); break;
    case 'disque': g.arc(0, 0, h, 0, 7); break;
    case 'arche': g.moveTo(-h, h); g.lineTo(-h, 0); g.arc(0, 0, h, Math.PI, 0); g.lineTo(h, h); g.closePath(); break;
    case 'double': g.arc(-h, h, s, -Math.PI / 2, 0); g.lineTo(-h, h); g.closePath(); g.moveTo(h, -h); g.arc(h, -h, s * 0.42, Math.PI / 2, Math.PI); g.closePath(); break;
    default: g.rect(-h, -h, s, s);
  }
}

const motifs = new Map<string, HTMLCanvasElement>();
/** Trame répétée, nette sur écran Retina. */
export function trame(g: CanvasRenderingContext2D, type: Trame, couleur: string, pas = 7) {
  const cle = `${type}${couleur}${pas}`;
  let m = motifs.get(cle);
  if (!m) {
    m = document.createElement('canvas'); m.width = m.height = pas * 4;
    const x = m.getContext('2d')!; x.scale(4, 4); x.fillStyle = x.strokeStyle = couleur;
    if (type === 'lignes') x.fillRect(0, 0, 1, pas);
    else if (type === 'serre') x.fillRect(0, 0, pas * 0.5, pas);
    else if (type === 'points') { x.beginPath(); x.arc(pas / 2, pas / 2, pas * 0.17, 0, 7); x.fill(); }
    else { x.lineWidth = 1; x.beginPath(); for (const o of [-pas, 0, pas]) { x.moveTo(o - 1, pas + 1); x.lineTo(o + pas + 1, -1); } x.stroke(); }
    motifs.set(cle, m);
  }
  const p = g.createPattern(m, 'repeat')!;
  p.setTransform(new DOMMatrix().scale(0.25));
  return p;
}

export interface Piece { x: number; y: number; s: number; genre: Genre; fond?: string; tr?: Trame; trc?: string; pas?: number; rot?: number; trait?: string }
/** Pose une pièce : aplat, trame, puis contour fin. */
export function pose(g: CanvasRenderingContext2D, p: Piece) {
  g.save(); g.translate(p.x, p.y); g.rotate((p.rot ?? 0) * Math.PI / 2);
  chemin(g, p.genre, p.s);
  if (p.fond) { g.fillStyle = p.fond; g.fill(); }
  if (p.tr) { g.fillStyle = trame(g, p.tr, p.trc ?? C.marine, p.pas); g.fill(); }
  if (p.trait) { g.strokeStyle = p.trait; g.lineWidth = 1; g.stroke(); }
  g.restore();
}

export interface Etat { W: number; H: number; t: number; /** pointeur, -1 à 1 depuis le centre */ mx: number; my: number; /** survol, 0 à 1 */ h: number; calme: boolean; rect: DOMRect }
export const EVT = 'aplats-pause';
export const enPause = () => document.documentElement.dataset.aplatsPause === '1';

/**
 * Branche un dessin sur une toile : taille, densité d'écran, visibilité, pointeur, pause et mouvement réduit.
 * Le dessin n'est refait que si la toile est à l'écran ; `anime: false` ne le refait qu'au défilement.
 */
export function branche(cv: HTMLCanvasElement, dessine: (g: CanvasRenderingContext2D, e: Etat) => void, { anime = true, hote = cv.parentElement! }: { anime?: boolean; hote?: HTMLElement } = {}) {
  const g = cv.getContext('2d');
  if (!g) return { redessine: () => {}, fin: () => {} };
  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  let W = 0, H = 0, raf = 0, avant = 0, t = 0, vu = false, clos = false, cx = 0, cy = 0, mx = 0, my = 0, h = 0, survol = false;
  const taille = () => {
    const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0);
  };
  const image = (now: number) => {
    raf = 0; if (clos) return;
    const dt = Math.min(0.05, (now - avant) / 1000); avant = now;
    const vit = anime && vu && !calme.matches && !enPause();
    if (vit) t += dt;
    if (!calme.matches && !enPause()) { const k = 1 - Math.exp(-dt * 5); mx += (cx - mx) * k; my += (cy - my) * k; h += ((survol ? 1 : 0) - h) * k; }
    if (W && H) { g.clearRect(0, 0, W, H); dessine(g, { W, H, t, mx, my, h, calme: calme.matches, rect: cv.getBoundingClientRect() }); }
    if (vit) raf = requestAnimationFrame(image);
  };
  const redessine = () => { if (!raf && !clos) { avant = performance.now(); raf = requestAnimationFrame(image); } };
  const defile = () => { if (vu) redessine(); };
  const io = new IntersectionObserver(([e]) => { vu = e.isIntersecting; redessine(); }, { rootMargin: '80px' });
  const ro = new ResizeObserver(() => { taille(); redessine(); });
  const bouge = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; const r = cv.getBoundingClientRect(); survol = true; cx = ((e.clientX - r.left) / r.width) * 2 - 1; cy = ((e.clientY - r.top) / r.height) * 2 - 1; };
  const quitte = () => { cx = cy = 0; survol = false; };
  io.observe(cv); ro.observe(cv);
  hote.addEventListener('pointermove', bouge); hote.addEventListener('pointerleave', quitte);
  addEventListener('scroll', defile, { passive: true }); addEventListener(EVT, redessine); calme.addEventListener('change', redessine);
  return {
    redessine,
    fin: () => {
      clos = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      hote.removeEventListener('pointermove', bouge); hote.removeEventListener('pointerleave', quitte);
      removeEventListener('scroll', defile); removeEventListener(EVT, redessine); calme.removeEventListener('change', redessine);
    },
  };
}
