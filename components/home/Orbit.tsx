'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
const icons = [
  'M2 12Q12 -2 22 12Q12 26 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
  'M2 9L12 4L22 9L12 14ZM6 12V17Q12 21 18 17V12M22 9V16',
  'M3 20V12M9 20V8M15 20V12M21 20V4',
  'M2 6L9 3L15 6L22 3V18L15 21L9 18L2 21ZM9 3V18M15 6V21',
  'M12 3V21M6 21H18M3 6H21M6 6L2 15Q6 19 10 15ZM18 6L14 15Q18 19 22 15Z',
  'M4 3H20V21H4ZM8 7H16M8 12H9M15 12H16M8 17H9M15 17H16',
  'M3 15V11A9 9 0 0 1 21 11V16Q21 21 12 21M3 11H7V17H3ZM21 11H17V17H21Z',
  'M2 5H16V19H2ZM16 10L22 6V18L16 14',
  'M7 6L1 12L7 18M17 6L23 12L17 18M14 3L10 21',
  'M2 11L12 3L22 11M5 9V21H19V9M10 21V14H14V21',
];

const pillars = [
  ['Observatoire', 'Observer'],
  ['Académie', 'Former'],
  ['Business', 'Accompagner'],
  ['Territoires', 'Anticiper'],
];
const jobs = [
  ['juriste', 'Juriste', 'élevée'],
  ['comptable', 'Comptable', 'élevée'],
  ['conseiller-relation-client', 'Conseiller client', 'élevée'],
  ['monteur-video', 'Monteur vidéo', 'moyenne'],
  ['developpeur', 'Développeur', 'élevée'],
  ['agent-immobilier', 'Agent immobilier', 'faible'],
];
const tones = [220, 257, 202, 233, 248, 216, 195, 264, 224, 202];
function Icon({ index }: { index: number }) {
  return (
    <i aria-hidden="true">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d={icons[index]} />
      </svg>
    </i>
  );
}

export function Orbit() {
  const group = useRef<HTMLDivElement>(null);
  const paused = useRef(true);
  const [still, setPaused] = useState(true);
  const restart = useRef<() => void>(() => {});
  useEffect(() => {
    const el = group.current!;
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.orbitTarget'));
    let phase = 0,
      prev = 0,
      visible = true,
      frame = 0,
      disposed = false;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Two drawing planes keep the portrait between the near and far arcs.
    const ratio = Math.min(2, Math.max(1, devicePixelRatio));
    function layer(z: number) {
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(780 * ratio);
      canvas.height = Math.round(442 * ratio);
      canvas.style.cssText =
        'position:absolute;left:210px;top:0;width:780px;height:442px;pointer-events:none;z-index:' + z;
      canvas.setAttribute('aria-hidden', 'true');
      el.appendChild(canvas);
      return canvas.getContext('2d')!;
    }
    const far = layer(1),
      near = layer(30);
    const opaque = matchMedia('(prefers-reduced-transparency: reduce)').matches;
    const face = el.querySelector<HTMLImageElement>('.face')!;
    const blur = document.createElement('canvas');
    blur.width = 534;
    blur.height = 534;
    let ready = false;
    function cachePortrait() {
      if (!face.naturalWidth) return;
      const g = blur.getContext('2d')!;
      g.filter = 'blur(11px) saturate(115%)';
      g.drawImage(face, 32, 32, 470, 470);
      ready = true;
      render();
    }
    const items = cards.map((card, i) => {
      const [title, detail] = i < 4 ? pillars[i] : [jobs[i - 4][1], 'Exposition ' + jobs[i - 4][2]];
      const hue = tones[i];
      const sprite = document.createElement('canvas');
      sprite.width = 548;
      sprite.height = 176;
      function raster() {
        const g = sprite.getContext('2d')!;
        g.save();
        g.scale(2, 2);
        g.clearRect(0, 0, 274, 88);
        g.fillStyle = 'hsl(' + hue + ' 100% 94%)';
        g.beginPath();
        g.roundRect(22, 23, 42, 42, 12);
        g.fill();
        g.fillStyle = '#0c1a34';
        g.font = '620 19px "Geist Variable",sans-serif';
        if ('letterSpacing' in g) g.letterSpacing = '-0.65px';
        g.fillText(title, 79, 40);
        g.font = '400 15px "Geist Variable",sans-serif';
        g.letterSpacing = '0px';
        g.fillStyle = '#283b58';
        g.fillText(detail, 79, 62);
        g.translate(32, 33);
        g.scale(22 / 24, 22 / 24);
        g.lineWidth = 1.7;
        g.lineJoin = g.lineCap = 'round';
        g.strokeStyle = 'hsl(' + hue + ' 85% 47%)';
        g.stroke(new Path2D(icons[i]));
        g.restore();
      }
      raster();
      return {
        z: 0,
        card,
        raster,
        sprite,
        upper: i < 4,
        r: i < 4 ? 326 : 352,
        offset: i < 4 ? -0.61 + (i * Math.PI) / 2 : 0.38 + ((i - 4) * Math.PI) / 3,
      };
    });
    const columns = [
      -137, -136, -133, -128, -122, -117, -100, -80, -60, -40, -20, 0, 20, 40, 60, 80, 100, 117, 122,
      128, 133, 136, 137,
    ];
    const edges = columns.map((u) => 24 + Math.sqrt(400 - Math.max(0, Math.abs(u) - 117) ** 2));
    let focus: HTMLElement | null = null;
    function render() {
      for (const g of [near, far]) {
        g.setTransform(ratio, 0, 0, ratio, 390 * ratio, 0);
        g.clearRect(-390, 0, 780, 442);
      }
      for (const item of items) item.z = focus === item.card ? 2 : Math.cos(phase + item.offset);
      const sorted = items.slice().sort((a, b) => a.z - b.z);
      for (const { card, upper, sprite, offset, r, z } of sorted) {
        const active = focus === card,
          front = z > 0,
          g = front ? near : far;
        const a = phase + offset,
          mid = upper ? 145 : 303;
        function point(u: number) {
          if (active) return [u, 294, 1];
          const v = a + u / r,
            c = Math.cos(v),
            s = Math.sin(v),
            k = 1 / (1 + 0.17 * (1 - c));
          return [s * r * k, mid - ((upper ? 85 : 89) * c + 31 * s) * k, k];
        }
        const [x, y, k] = point(0);
        const points = columns.map(point);
        const outline = new Path2D();
        for (let j = 0; j < points.length; j++) {
          const [px, py, scale] = points[j];
          outline.lineTo(px, py - edges[j] * scale);
        }
        for (let j = points.length - 1; j >= 0; j--) {
          const [px, py, scale] = points[j];
          outline.lineTo(px, py + edges[j] * scale);
        }
        outline.closePath();
        if (card.tagName === 'A') {
          const w = Math.max(0.08, Math.abs(points[points.length - 1][0] - points[0][0]) / 274);
          card.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + w + ',' + k + ')';
          card.style.zIndex = front ? '32' : '2';
        }
        g.save();
        g.clip(outline);
        const strength = Math.min(1, 0.52 + Math.max(0, z) * 0.79);
        if (front && ready && !opaque && Math.abs(x) < 400) {
          g.fillStyle = '#e7f1ff';
          g.fillRect(x - 150, y - 108, 300, 216);
          g.drawImage(blur, -267, -20);
        }
        const grad = g.createLinearGradient(x - 130, y - 40, x + 130, y + 40);
        grad.addColorStop(0, front ? '#ffffffe6' : '#ffffffbd');
        grad.addColorStop(0.56, front ? '#f3f8ffbd' : '#e0eafaab');
        grad.addColorStop(1, front ? '#dfeaffcc' : '#c3d6fa9c');
        g.globalAlpha = strength;
        g.fillStyle = opaque ? '#f6f9ff' : grad;
        g.fillRect(x - 150, y - 108, 300, 216);
        g.strokeStyle = active ? '#245bf5' : '#ffffffdc';
        g.lineWidth = active ? 5 : 2;
        g.stroke(outline);
        // Project the cached lettering onto the curved surface.
        if (z > 0.15) {
          g.globalAlpha = Math.min(1, (z - 0.15) * 4);
          let start = point(-137);
          for (let j = 0; j < 24; j++) {
            const end = point(((j + 1) * 274) / 24 - 137),
              width = 274 / 24;
            const dx = (end[0] - start[0]) / width,
              dy = (end[1] - start[1]) / width;
            if (dx > 0.01) {
              g.setTransform(
                dx * ratio,
                dy * ratio,
                0,
                (start[2] + end[2]) * 0.5 * ratio,
                (390 + start[0]) * ratio,
                start[1] * ratio,
              );
              g.drawImage(sprite, j * width * 2, 0, width * 2, 176, 0, -44, width, 88);
            }
            start = end;
          }
        }
        g.restore();
      }
    }
    function play(t: number) {
      frame = 0;
      if (!el.isConnected || paused.current || !visible || document.hidden || focus) {
        prev = 0;
        return;
      }
      if (prev) phase += Math.min(50, t - prev) * 0.00015;
      prev = t;
      render();
      frame = requestAnimationFrame(play);
    }
    function start() {
      if (frame) cancelAnimationFrame(frame);
      prev = 0;
      frame = requestAnimationFrame(play);
    }

    restart.current = start;
    const sync = () => {
      paused.current = motion.matches;
      setPaused(motion.matches);
      start();
    };
    const focusIn = (e: FocusEvent) => {
      if (e.target instanceof HTMLElement && e.target.matches('a:focus-visible')) {
        focus = e.target;
        render();
      }
    };
    const focusOut = () => {
      if (focus) {
        focus = null;
        render();
        start();
      }
    };
    el.addEventListener('focusin', focusIn);
    el.addEventListener('focusout', focusOut);
    document.addEventListener('visibilitychange', start);
    motion.addEventListener('change', sync);
    const observer = new IntersectionObserver(([entry]) => {
      if (disposed) return;
      visible = entry.isIntersecting;
      start();
    });
    observer.observe(el);
    document.fonts.ready.then(() => {
      if (!disposed) {
        items.forEach((i) => i.raster());
        render();
      }
    });
    if (face.complete) cachePortrait();
    else face.addEventListener('load', cachePortrait, { once: true });
    render();
    sync();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      el.removeEventListener('focusin', focusIn);
      el.removeEventListener('focusout', focusOut);
      document.removeEventListener('visibilitychange', start);
      motion.removeEventListener('change', sync);
      face.removeEventListener('load', cachePortrait);
      far.canvas.remove();
      near.canvas.remove();
    };
  }, []);
  return (
    <div ref={group} className={still ? 'orbital still' : 'orbital'}>
      <svg className="threads" viewBox="0 0 1200 450" fill="none" aria-hidden="true">
        <path
          d="M122 9C112 196 292 160 427 199M1080 50C1089 210 930 205 771 246"
          stroke="#7595cf"
          opacity=".55"
        />
      </svg>

      <div className="note n1">
        <Icon index={0} />
        <b>Voir venir.</b>
        <span>Repérer les tâches que l’IA peut transformer.</span>
      </div>
      <div className="note n2">
        <Icon index={2} />
        <b>Pouvoir agir.</b>
        <span>Choisir les compétences à développer.</span>
      </div>
      <Image
        className="face"
        alt=""
        src="/spectre-1801.webp"
        width={470}
        height={470}
        unoptimized
        preload
      />
      <button
        className="pauseOrbit"
        type="button"
        aria-label={still ? 'Animer les cartes' : 'Suspendre les cartes'}
        onClick={() => {
          paused.current = !paused.current;
          setPaused(paused.current);
          restart.current();
        }}
      >
        {still ? '▶' : 'Ⅱ'}
      </button>

      {pillars.map(([name, detail]) => (
        <div key={name} className="orbitTarget" role="img" aria-label={name + ', ' + detail} />
      ))}
      {jobs.map(([slug, name, level]) => (
        <Link
          className="orbitTarget"
          key={slug}
          href={'/carriere/metiers/' + slug + '/'}
          prefetch={false}
          aria-label={name + ', Exposition ' + level}
        />
      ))}
    </div>
  );
}
