/**
 * Attestation de réussite dessinée en canvas, exportable en image (PNG) et en PDF, sans service externe.
 * Le PDF est un A4 paysage qui contient l'image en JPEG haute définition (petit fichier, rendu identique partout).
 */
import qrcode from 'qrcode-generator';

export interface CertificateData {
  name: string;
  title: string;
  duration: string;
  modules: number;
  date: string;
  /** Code de vérification (attestation enregistrée dans un compte). */
  code?: string;
  /** Adresse du site, sans protocole (institut1801.fr). */
  host: string;
  org: string;
}

export const W = 2480;
export const H = 1754;
const C = { ink: '#091734', ink2: '#394b68', muted: '#52627c', line: '#dce4f1', blue: '#2154d5', soft: '#e8efff' };
const SANS = '"Geist Variable", ui-sans-serif, system-ui, sans-serif';
const MONO = '"Geist Mono Variable", ui-monospace, monospace';

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

/** Réduit la taille de police jusqu'à ce que le texte tienne sur une ligne. */
function fit(ctx: CanvasRenderingContext2D, text: string, weight: number, size: number, maxWidth: number) {
  let s = size;
  do { ctx.font = `${weight} ${s}px ${SANS}`; s -= 4; } while (ctx.measureText(text).width > maxWidth && s > 48);
}

export async function drawCertificate(canvas: HTMLCanvasElement, d: CertificateData) {
  await Promise.all([
    document.fonts.load(`600 100px "Geist Variable"`),
    document.fonts.load(`400 40px "Geist Variable"`),
    document.fonts.load(`500 30px "Geist Mono Variable"`),
  ]).catch(() => {});
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const M = 170;

  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, W, H);
  // Grille fine et halos cyan et lavande, comme sur le site.
  ctx.fillStyle = 'rgba(27,57,100,0.05)';
  for (let x = 60; x < W; x += 118) ctx.fillRect(x, 60, 2, H - 120);
  for (let y = 60; y < H; y += 118) ctx.fillRect(60, y, W - 120, 2);
  for (const [x, y, r, rgb, a] of [[W - 260, 260, 900, '153,132,252', 0.26], [W - 900, 120, 800, '152,221,255', 0.36], [M, H / 2 + 60, 1300, '255,255,255', 1]] as const) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},${a})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  // Filet de cadre.
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 3;
  ctx.strokeRect(60, 60, W - 120, H - 120);

  // Logo : disque + arc bleu, nom.
  ctx.fillStyle = C.ink;
  ctx.beginPath(); ctx.arc(M + 36, M + 36, 36, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5b8cff'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(M + 36, M + 36 + 18, 20, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.textBaseline = 'middle';
  const [word, num] = [d.org.replace(/\s*\d+$/, ''), d.org.match(/\d+$/)?.[0] ?? ''];
  ctx.font = `600 58px ${SANS}`;
  ctx.fillStyle = C.ink;
  ctx.fillText(word, M + 100, M + 38);
  ctx.font = `500 58px ${SANS}`;
  ctx.fillStyle = C.muted;
  ctx.fillText(num, M + 100 + ctx.measureText(word + ' ').width + 6, M + 38);

  ctx.font = `500 30px ${MONO}`;
  ctx.fillStyle = C.ink2;
  ctx.textAlign = 'right';
  ctx.fillText('ATTESTATION DE RÉUSSITE', W - M, M + 38);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  ctx.font = `400 46px ${SANS}`;
  ctx.fillStyle = C.muted;
  ctx.fillText(`L’${d.org} atteste que`, M, 560);

  fit(ctx, d.name || 'Votre nom', 600, 150, W - 2 * M);
  ctx.fillStyle = C.ink;
  ctx.fillText(d.name || 'Votre nom', M, 740);
  const trait = ctx.createLinearGradient(M, 0, M + 220, 0);
  trait.addColorStop(0, '#095fc5'); trait.addColorStop(0.52, '#2843de'); trait.addColorStop(1, '#6528cd');
  ctx.fillStyle = trait;
  ctx.fillRect(M, 800, 220, 8);
  ctx.fillStyle = C.line;
  ctx.fillRect(M + 220, 803, W - 2 * M - 220, 2);

  ctx.font = `400 50px ${SANS}`;
  ctx.fillStyle = C.ink2;
  const sentence = `a suivi et réussi la formation « ${d.title} » de l’Académie de l’${d.org} (${d.duration}, ${d.modules} modules), en validant chacun de ses modules.`;
  wrap(ctx, sentence, 1700).forEach((l, i) => ctx.fillText(l, M, 930 + i * 74));

  // Pied : date, vérification, QR code.
  const baseY = H - M;
  ctx.font = `400 40px ${SANS}`;
  ctx.fillStyle = C.ink2;
  ctx.fillText(`Délivrée le ${d.date}`, M, baseY - 70);
  ctx.font = `400 30px ${SANS}`;
  ctx.fillStyle = C.muted;
  ctx.fillText('Attestation de réussite délivrée par l’Académie. Ne constitue pas une certification professionnelle.', M, baseY);

  if (d.code) {
    const url = `https://${d.host}/attestation/${d.code}/`;
    const qr = qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    const n = qr.getModuleCount();
    // Cases en pixels entiers : pas de filets blancs entre les modules du QR code.
    const cell = Math.floor(260 / n);
    const size = cell * n;
    const x0 = W - M - size;
    const y0 = baseY - size - 60;
    ctx.fillStyle = C.ink;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect(x0 + c * cell, y0 + r * cell, cell, cell);
    ctx.textAlign = 'right';
    ctx.font = `500 28px ${MONO}`;
    ctx.fillStyle = C.ink2;
    ctx.fillText(`${d.host}/attestation/${d.code}`, W - M, baseY);
    ctx.textAlign = 'left';
  }
}

/** PDF minimal (A4 paysage) qui contient l'attestation en JPEG. */
export function canvasToPdf(canvas: HTMLCanvasElement, title: string): Blob {
  const jpeg = atob(canvas.toDataURL('image/jpeg', 0.92).split(',')[1]);
  const img = new Uint8Array(jpeg.length);
  for (let i = 0; i < jpeg.length; i++) img[i] = jpeg.charCodeAt(i);
  const pw = 842, ph = 595;
  const content = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
  const enc = new TextEncoder();
  // Titre du document : chaîne UTF-16BE en hexadécimal, avec marque d'ordre.
  const hex = (s: string) => 'FEFF' + Array.from(s).map((ch) => ch.charCodeAt(0).toString(16).padStart(4, '0')).join('').toUpperCase();
  const parts: (Uint8Array | string)[] = [];
  const offsets: number[] = [];
  let length = 0;
  const push = (p: Uint8Array | string) => { const b = typeof p === 'string' ? enc.encode(p) : p; parts.push(b); length += b.length; };
  const obj = (n: number, body: () => void) => { offsets[n] = length; push(`${n} 0 obj\n`); body(); push('\nendobj\n'); };

  push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  obj(1, () => push('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'));
  obj(3, () => push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`));
  obj(4, () => { push(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`); push(img); push('\nendstream'); });
  obj(5, () => push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`));
  obj(6, () => push(`<< /Title <${hex(title)}> /Producer (Institut 1801) >>`));
  const xref = length;
  push(`xref\n0 7\n0000000000 65535 f \n${offsets.slice(1).map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`);
  push(`trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts as BlobPart[], { type: 'application/pdf' });
}

export function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
