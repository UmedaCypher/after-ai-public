/**
 * Cookie d'accès aux formations payantes, signé (HMAC-SHA256) pour être vérifié par le middleware sans base.
 * Valeur : base64url(JSON { c: [slugs de formation] }) + "." + signature.
 * Un second cookie, lisible par le navigateur (FORMATIONS_COOKIE), sert seulement à l'affichage.
 * Fichier sans dépendance serveur : il est importé par le middleware (runtime Edge).
 */
export const ACCESS_COOKIE = 'i1801_acces';
export const FORMATIONS_COOKIE = 'i1801_formations';
export const ACCESS_MAX_AGE = 60 * 60 * 24 * 365 * 2;

const enc = new TextEncoder();

function secret(): string | null {
  return process.env.ACCESS_SECRET || process.env.SUPABASE_SECRET_KEY || null;
}

function b64url(bytes: Uint8Array): string {
  let s = '';
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64url(s: string): Uint8Array {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(b, (ch) => ch.charCodeAt(0));
}

async function hmac(data: string, key: string): Promise<string> {
  const k = await crypto.subtle.importKey('raw', enc.encode(`i1801-acces:${key}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(data))));
}

export async function signAccess(courses: string[]): Promise<string | null> {
  const key = secret();
  if (!key) return null;
  const payload = b64url(enc.encode(JSON.stringify({ c: [...new Set(courses)].sort() })));
  return `${payload}.${await hmac(payload, key)}`;
}

/** Formations ouvertes par le cookie, ou liste vide si absent, falsifié ou si le secret manque. */
export async function readAccess(value: string | undefined): Promise<string[]> {
  const key = secret();
  if (!value || !key) return [];
  const [payload, sig] = value.split('.');
  if (!payload || !sig) return [];
  const expected = await hmac(payload, key);
  if (expected.length !== sig.length) return [];
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i);
  if (diff) return [];
  try {
    const { c } = JSON.parse(new TextDecoder().decode(fromB64url(payload))) as { c?: unknown };
    return Array.isArray(c) ? c.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

/** Pose les deux cookies d'accès sur une réponse (formations déjà ouvertes sur l'appareil + nouvelles). */
export async function setAccessCookies(
  res: { cookies: { set: (name: string, value: string, opts: Record<string, unknown>) => unknown } },
  list: string[],
  secure: boolean,
): Promise<boolean> {
  const unique = [...new Set(list)];
  const signed = await signAccess(unique);
  if (!signed) return false;
  const opts = { path: '/', maxAge: ACCESS_MAX_AGE, sameSite: 'lax', secure };
  res.cookies.set(ACCESS_COOKIE, signed, { ...opts, httpOnly: true });
  res.cookies.set(FORMATIONS_COOKIE, unique.join(','), opts);
  return true;
}
