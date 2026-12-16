import { GLSL_COMMON } from './gl';

/**
 * Éclipse, en lumière diffuse. Coordonnées en px CSS, y vers le haut.
 * Pas de contour net : une source de lumière floue (blanc chaud → braise → fuchsia → violet),
 * un astre sombre aux bords fondus qui la masque, et une halation qui s'allume sur son bord.
 * Grain, lignes de contour très légères et une distorsion lente donnent la matière.
 */
export const ECLIPSE_FRAG = GLSL_COMMON + /* glsl */ `
uniform vec2 uRes; uniform float uScale, uTime, uR, uCov;
uniform vec2 uSun, uMoon;

void main() {
  vec2 p = gl_FragCoord.xy / uScale;
  float t = uTime;

  // Distorsion lente, comme à travers de l'air chaud.
  vec2 warp = vec2(fbm(p * 0.004 + vec2(0.0, t * 0.05)), fbm(p * 0.004 + vec2(3.7, -t * 0.04))) - 0.5;
  vec2 pd = p + warp * uR * 0.35;

  float rs = length(pd - uSun) / uR;           // distance au centre de la lumière, en rayons
  float dm = length(p + warp * uR * 0.1 - uMoon) / uR; // l'astre ondule à peine

  // Fond : indigo profond, plus violet vers le bas.
  vec2 uv = gl_FragCoord.xy / (uRes * uScale);
  vec3 col = mix(vec3(0.075, 0.045, 0.16), vec3(0.035, 0.025, 0.075), uv.y);

  // La lumière : un cœur blanc chaud qui passe à la braise, au fuchsia puis au violet.
  float core = exp(-pow(rs / 0.8, 2.4));
  float mid = exp(-pow(rs / 1.55, 1.7));
  float far = exp(-rs / 3.0);
  vec3 light = vec3(1.3, 1.05, 0.85) * core
             + vec3(1.10, 0.30, 0.06) * mid * 1.05
             + vec3(0.90, 0.10, 0.45) * far * 0.6;
  // Lignes de contour : une texture d'onde, à peine visible.
  light *= 0.975 + 0.025 * sin(rs * 46.0 - t * 0.6);

  // L'astre sombre, aux bords fondus.
  float moon = smoothstep(1.09, 0.93, dm);
  // Sa présence assourdit la lumière à mesure qu'il la couvre.
  light *= mix(1.0, 0.35, smoothstep(0.6, 1.0, uCov));
  col += light * (1.0 - moon);

  // Halation : un anneau de lumière sur le bord de l'astre, d'autant plus vif qu'il couvre la source.
  float rimDist = abs(dm - 1.012);
  float behind = exp(-pow(max(rs - 0.2, 0.0) / 1.25, 2.0));
  float rimGain = 0.35 + 1.6 * smoothstep(0.55, 0.99, uCov);
  col += vec3(1.15, 0.62, 0.42) * exp(-rimDist / 0.035) * behind * rimGain;
  col += vec3(1.00, 0.22, 0.48) * exp(-rimDist / 0.22) * behind * rimGain * 0.45;

  // Couronne diffuse à la totalité : des filaments très doux.
  float k = smoothstep(0.82, 0.995, uCov);
  float ang = atan(pd.y - uMoon.y, pd.x - uMoon.x);
  float fil = fbm(vec2(ang * 3.0, dm * 0.8 - t * 0.04));
  col += vec3(1.0, 0.78, 0.68) * k * exp(-max(dm - 1.0, 0.0) / (0.35 + 0.6 * fil)) * (1.0 - moon) * 0.7;

  // L'astre lui-même : un indigo très sombre, légèrement éclairé par le bord.
  vec3 moonCol = vec3(0.045, 0.028, 0.085) + vec3(0.25, 0.08, 0.12) * exp(-rimDist / 0.18) * behind;
  col = mix(col, moonCol, moon * 0.97);

  col = tonemap(col);
  col *= 0.86 + 0.14 * smoothstep(1.25, 0.3, length(uv - 0.5));
  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 97.0) - 0.5) * 0.07;
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Horizon, en lumière diffuse. Coordonnées en px CSS, y vers le haut ; uH = hauteur de l'horizon.
 * Un champ bleu nuit, une lueur qui se lève derrière un horizon flou, son reflet étiré dans l'eau.
 * L'élévation (uElev) réchauffe la lumière : violet et fuchsia au ras, braise puis or plus haut.
 */
export const HORIZON_FRAG = GLSL_COMMON + /* glsl */ `
uniform vec2 uRes; uniform float uScale, uTime, uR, uH, uElev;
uniform vec2 uSun;

vec3 glow(vec2 p, float e) {
  vec2 d = (p - uSun) / uR;
  d.y *= 0.92;
  float r = length(d);
  float warm = clamp(e * 0.9 + 0.55, 0.0, 1.0);
  vec3 coreC = mix(vec3(1.15, 0.62, 0.45), vec3(1.3, 1.1, 0.8), warm);
  vec3 midC = mix(vec3(1.0, 0.22, 0.38), vec3(1.0, 0.42, 0.12), warm);
  vec3 farC = mix(vec3(0.55, 0.12, 0.55), vec3(0.85, 0.20, 0.35), warm);
  float light = clamp(1.0 + e * 1.3, 0.0, 1.0);
  vec3 c = coreC * 1.15 * exp(-pow(r / 0.8, 2.4))
         + midC * exp(-pow(r / 1.9, 1.5)) * 0.9
         + farC * exp(-r / 4.5) * 0.6;
  // Lueur étirée le long de l'horizon.
  c += midC * exp(-abs(p.y - uH) / (uR * 0.35)) * exp(-abs(p.x - uSun.x) / (uR * 6.0)) * 0.55;
  return c * light;
}

void main() {
  vec2 p = gl_FragCoord.xy / uScale;
  float t = uTime;
  vec2 uv = gl_FragCoord.xy / (uRes * uScale);
  float e = uElev;

  // Air chaud : ondulation douce, plus forte près de l'horizon.
  float near = exp(-abs(p.y - uH) / (uR * 1.2));
  vec2 warp = vec2(fbm(vec2(p.y * 0.02, t * 0.35)) - 0.5, fbm(p * 0.003 + t * 0.03) - 0.5);
  vec2 pd = p + vec2(warp.x * uR * 0.25 * near, warp.y * uR * 0.2);

  float h01 = clamp((p.y - uH) / max(uRes.y - uH, 1.0), 0.0, 1.0);
  vec3 col;

  if (p.y >= uH) {
    // Champ : violet près de l'horizon, bleu nuit en haut ; la lueur, coupée par un horizon flou.
    col = mix(vec3(0.22, 0.10, 0.30), vec3(0.06, 0.05, 0.20), smoothstep(0.0, 0.9, h01));
    float above = smoothstep(uH - uR * 0.05, uH + uR * 0.12, pd.y);
    col += glow(pd, e) * above;
    // Voile de brume très léger.
    col += vec3(0.4, 0.2, 0.35) * smoothstep(0.55, 0.85, fbm(vec2(p.x * 0.002 + t * 0.01, p.y * 0.008))) * (1.0 - h01) * 0.25;
  } else {
    // Eau : le reflet, étiré et ondulé, qui s'assombrit avec la profondeur.
    float d = uH - p.y;
    float persp = 40.0 / (d + 40.0);
    float wave = fbm(vec2(p.x * 0.006 * persp, log(d + 6.0) * 7.0 - t * 0.5)) - 0.5;
    vec2 q = vec2(pd.x + wave * (10.0 + d * 0.25), uH + d * 0.55);
    float depth = smoothstep(0.0, uRes.y * 0.5, d);
    col = mix(vec3(0.16, 0.08, 0.24), vec3(0.04, 0.03, 0.11), depth);
    col += glow(q, e) * mix(0.55, 0.12, depth);
    // Fines lignes de lumière sur l'eau, dans l'axe.
    float lines = pow(0.5 + 0.5 * sin(log(d + 6.0) * 60.0 - t * 1.2 + wave * 8.0), 6.0);
    col += vec3(1.0, 0.55, 0.3) * lines * exp(-abs(q.x - uSun.x) / (uR * (0.8 + d * 0.01))) * 0.18 * (1.0 - depth) * clamp(1.0 + e * 1.3, 0.0, 1.0);
  }

  col = tonemap(col);
  col *= 0.86 + 0.14 * smoothstep(1.25, 0.3, length(uv - 0.5));
  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 97.0) - 0.5) * 0.07;
  gl_FragColor = vec4(col, 1.0);
}
`;
