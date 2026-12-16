import { GLSL_COMMON } from './gl';

/**
 * Éclipse, en lumière diffuse. Coordonnées en px CSS, y vers le haut.
 * Pas de contour net : une source de lumière floue (blanc glacé → bleu du site → bleu nuit),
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

  // Fond : le noir bleuté des bandes sombres du site.
  vec2 uv = gl_FragCoord.xy / (uRes * uScale);
  vec3 col = mix(vec3(0.050, 0.060, 0.095), vec3(0.028, 0.032, 0.048), uv.y);

  // La lumière : un cœur blanc glacé qui passe au bleu #2f6bff puis à un bleu nuit.
  float core = exp(-pow(rs / 0.8, 2.4));
  float mid = exp(-pow(rs / 1.55, 1.7));
  float far = exp(-rs / 3.0);
  vec3 light = vec3(1.15, 1.22, 1.35) * core
             + vec3(0.16, 0.38, 1.05) * mid * 1.0
             + vec3(0.08, 0.13, 0.45) * far * 0.55;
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
  col += vec3(0.85, 0.93, 1.20) * exp(-rimDist / 0.035) * behind * rimGain;
  col += vec3(0.18, 0.40, 1.00) * exp(-rimDist / 0.22) * behind * rimGain * 0.45;

  // Couronne diffuse à la totalité : des filaments très doux.
  float k = smoothstep(0.82, 0.995, uCov);
  float ang = atan(pd.y - uMoon.y, pd.x - uMoon.x);
  float fil = fbm(vec2(ang * 3.0, dm * 0.8 - t * 0.04));
  col += vec3(0.78, 0.86, 1.0) * k * exp(-max(dm - 1.0, 0.0) / (0.35 + 0.6 * fil)) * (1.0 - moon) * 0.7;

  // L'astre lui-même : un noir bleuté, légèrement éclairé par le bord.
  vec3 moonCol = vec3(0.030, 0.034, 0.055) + vec3(0.08, 0.14, 0.30) * exp(-rimDist / 0.18) * behind;
  col = mix(col, moonCol, moon * 0.97);

  col = tonemap(col);
  col *= 0.86 + 0.14 * smoothstep(1.25, 0.3, length(uv - 0.5));
  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 97.0) - 0.5) * 0.06;
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Horizon, en lumière diffuse sur fond clair. Coordonnées en px CSS, y vers le haut ; uH = hauteur de l'horizon.
 * Le blanc du site, une lueur bleue floue qui se lève derrière un horizon fondu, son reflet étiré dans l'eau.
 * L'élévation (uElev) intensifie la lueur. Les textes d'origine (encre sur blanc) restent lisibles.
 */
export const HORIZON_FRAG = GLSL_COMMON + /* glsl */ `
uniform vec2 uRes; uniform float uScale, uTime, uR, uH, uElev;
uniform vec2 uSun;

const vec3 ICE = vec3(0.812, 0.863, 1.0);   // --color-blue-ice
const vec3 BLUE = vec3(0.184, 0.420, 1.0);  // --color-blue
const vec3 DEEP = vec3(0.114, 0.310, 0.839); // --color-blue-deep

// Teinte la couleur de fond par la lueur : glace au loin, bleu au milieu, bleu profond au cœur.
vec3 tint(vec3 col, vec2 p, float e, float k) {
  vec2 d = (p - uSun) / uR;
  d.y *= 0.92;
  float r = length(d);
  float s = clamp(0.55 + e * 0.6, 0.0, 1.0) * k;
  float far = exp(-r / 4.2);
  float mid = exp(-pow(r / 1.9, 1.5));
  float core = exp(-pow(r / 0.85, 2.2));
  // Lueur étirée le long de l'horizon.
  float band = exp(-abs(p.y - uH) / (uR * 0.4)) * exp(-abs(p.x - uSun.x) / (uR * 6.0));
  col = mix(col, ICE, clamp((far * 0.75 + band * 0.5) * s, 0.0, 1.0));
  col = mix(col, BLUE, clamp(mid * 0.7 * s, 0.0, 1.0));
  col = mix(col, DEEP, clamp(core * 0.55 * s, 0.0, 1.0));
  return col;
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
    // Ciel : blanc en haut, gris bleuté très pâle vers l'horizon.
    col = mix(vec3(0.925, 0.937, 0.961), vec3(1.0), smoothstep(0.0, 0.9, h01));
    float above = smoothstep(uH - uR * 0.05, uH + uR * 0.14, pd.y);
    col = tint(col, pd, e, above);
    // Voile de brume claire.
    col = mix(col, vec3(1.0), smoothstep(0.55, 0.85, fbm(vec2(p.x * 0.002 + t * 0.01, p.y * 0.008))) * (1.0 - h01) * 0.25);
  } else {
    // Eau : le reflet, étiré et ondulé, qui pâlit avec la profondeur.
    float d = uH - p.y;
    float persp = 40.0 / (d + 40.0);
    float wave = fbm(vec2(p.x * 0.006 * persp, log(d + 6.0) * 7.0 - t * 0.5)) - 0.5;
    vec2 q = vec2(pd.x + wave * (10.0 + d * 0.25), uH + d * 0.55);
    float depth = smoothstep(0.0, uRes.y * 0.5, d);
    col = mix(vec3(0.89, 0.91, 0.945), vec3(0.965, 0.973, 0.984), depth);
    col = tint(col, q, e, mix(0.6, 0.12, depth));
    // Fines lignes claires sur l'eau, dans l'axe.
    float lines = pow(0.5 + 0.5 * sin(log(d + 6.0) * 60.0 - t * 1.2 + wave * 8.0), 6.0);
    col = mix(col, vec3(1.0), lines * exp(-abs(q.x - uSun.x) / (uR * (0.8 + d * 0.01))) * 0.35 * (1.0 - depth));
  }

  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 97.0) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}
`;
