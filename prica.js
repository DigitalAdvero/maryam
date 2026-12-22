/* The hidden story.
   WORDS is base64 of a UTF-8 JSON text, so the words stay out of search results and link previews of this public page.
   Read it:  JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(WORDS), c => c.charCodeAt(0))))
   PULSE is the loudness of muzika.mp3, ten values a second, so the stars can breathe with the song. */
(function () {
  'use strict';
  var WORDS = 'eyJuYW1lIjoi2YXYsdmK2YUiLCJ1aSI6eyJ0YXAiOiJEb2Rpcm5pIHphIGRhbGplIiwiY2xpY2siOiJLbGlrbmkgemEgZGFsamUiLCJhZ2FpbiI6IlByb8SNaXRhaiBwb25vdm8iLCJiYWNrIjoiTmF6YWQgbmEgc3RyYW5pY3UiLCJjbG9zZSI6IlphdHZvcmkiLCJvbiI6IlVrbGp1xI1pIG11emlrdSIsIm9mZiI6Iklza2xqdcSNaSBtdXppa3UifSwiY2hhcHRlcnMiOlt7InMiOiJoZWxkIiwibCI6W3sidCI6Ik5pc2kgcHVzdGlsYS4iLCJkIjoxMzAwfSx7InQiOiJTYWQgbW/FvmXFoSBwdXN0aXRpLiIsImQiOjMzMDB9LHsidCI6IkphIHRlYmUgbmlrYWQgbmXEh3UgcHVzdGl0aS4iLCJkIjo1NjAwLCJ3IjoxfSx7InQiOiLZhNmGINij2KrYsdmD2YPZkCDYo9io2K/Zi9inIiwiZCI6NzkwMCwidyI6MSwiayI6ImFyIn1dfSx7InMiOiJ0b290aCIsImwiOlt7InQiOiJPdmFtbyB0ZSBqZSBkb3ZlbyB1bW5qYWsuIiwiZCI6OTAwfSx7InQiOiJVbW5qYWNpIGRvxJF1IGthc25vLiBaYWJvbGUuXG5JIGRyxb5lIHNlIMSNdnLFocSHZSBvZCBzdmloIG9zdGFsaWguIiwiZCI6MzcwMH0seyJ0Ijoi2YrYo9iq2Yog2YXYqtij2K7YsdmL2KfYjCDZiNmK2KjZgtmJINil2YTZiSDYp9mE2KPYqNivIiwiZCI6NzYwMCwiayI6ImFyIn1dfSx7InMiOiJyYWluIiwibCI6W3sidCI6Ik9wcm9zdGkgemEgc3ZlIG9ubyB2cmlqZW1lXG5rYWQgbW9qZSBzcmNlIG5pamUgem5hbG9cbmtha28gZGEgdGUgdm9saS4iLCJkIjo5MDB9LHsidCI6Itiz2KfZhdit2YrZhtmKINi52YTZiSDZg9mEINmI2YLYqtmNINmE2YUg2KPYudix2YEg2YHZitmHINmD2YrZgSDYo9it2KjZg9mQIiwiZCI6NTIwMCwiayI6ImFyIn1dfSx7InMiOiJ3b3JkcyIsImwiOlt7InQiOiJaYSByaWplxI1pIGtvamUgc3UgcG9ncmXFoW5vIHp2dcSNYWxlLFxuaSB6YSBvbmUga29qZSBzdSBvc3RhbGUgdSBtZW5pLiIsImQiOjgwMH0seyJ0IjoiWmFzbHXFvnVqZcWhIGxqZXDFoWUgcmlqZcSNaS5cbkV2byBpaC4iLCJkIjo1NDAwfSx7InQiOiLYqtiz2KrYrdmC2YrZhiDYo9is2YXZhCDYp9mE2YPZhNin2YUiLCJkIjo4MDAwLCJrIjoiYXIifV19LHsicyI6Im1vb24iLCJsIjpbeyJ0IjoiS2FkIHNlIHRpIG5hc21pamXFoSxcbmkgbWplc2VjIHNlIHVnbGVkYSBuYSB0ZWJlLiIsImQiOjEyMDB9LHsidCI6IlRpIHNpIHJhemxvZyBzdmFrb2cgbW9nIG9zbWlqZWhhLiIsImQiOjUwMDB9LHsidCI6Itij2YbYqtmQINiz2KjYqCDYp9io2KrYs9in2YXYqtmKIiwiZCI6NzkwMCwiayI6ImFyIn1dfSx7InMiOiJza3kiLCJsIjpbeyJ0IjoiS29saWtvIHRlIHZvbGltPyIsImQiOjEwMDB9LHsidCI6Ik5hIG92byBuZWJvIGplIHN0YWxvIHRyaSBoaWxqYWRlIHp2aWplemRhXG5rb2plIHNhbSBwb2plZGluYcSNbm8gc3RhdmlvLiIsImQiOjMzMDB9LHsidCI6Ik1vamEgbGp1YmF2IG5pamUgc3RhbGEuIiwiZCI6NzcwMH0seyJ0Ijoi2KPYrdio2YPZkCDYqNi52K/YryDZhtis2YjZhSDYp9mE2LPZhdin2KHYjCDZiNij2YPYq9ixIiwiZCI6MTAwMDAsImsiOiJhciJ9XX0seyJzIjoiaG9tZSIsImwiOlt7InQiOiJLYWQgc2kgdGkgdHUsXG5zdmUgc2UgdSBtZW5pIHNtaXJpLiIsImQiOjEyMDB9LHsidCI6Ik1vaiBkb20gbmlqZSBtamVzdG8uXG5Nb2ogZG9tIHNpIHRpLiIsImQiOjQ2MDB9LHsidCI6Itij2YbYqtmQINio2YrYqtmKINmI2KPZhdin2YbZiiIsImQiOjc5MDAsImsiOiJhciJ9XX0seyJzIjoibmFtZSIsImwiOlt7InQiOiJabmHFoSBsaSDFoXRhIHNpIHRpIG1vbSBzcmN1PyIsImQiOjEzMDB9LHsidCI6IlN2YWtpIG5qZWdvdiBvdGt1Y2FqLiIsImQiOjQwMDB9LHsidCI6IkEgc3Zha2kgaXpnb3ZhcmEgdHZvamUgaW1lLiIsImQiOjY1MDAsImUiOiJuYW1lIn0seyJ0Ijoi2YPZhCDZhtio2LbYqdmNINmB2Yog2YLZhNio2Yog2KrZhti32YIg2KjYp9iz2YXZg9mQIiwiZCI6OTkwMCwiayI6ImFyIn1dfSx7InMiOiJmZWFyIiwibCI6W3sidCI6Ik5la2kgc2UgYm9qZSBtcmFrYS4iLCJkIjo5MDB9LHsidCI6Ik1vaiBuYWp2ZcSHaSBzdHJhaCBpa2FkXG51dmlqZWsgxIdlIGJpdGkgZGEgaXpndWJpbSB0ZWJlLiIsImQiOjUyMDB9LHsidCI6Itij2YPYqNixINiu2YjZgdmNINmB2Yog2K3Zitin2KrZitiMINin2YTZitmI2YUg2YjYr9in2KbZhdmL2KfYjCDZh9mIINij2YYg2KPYrtiz2LHZg9mQIiwiZCI6OTQwMCwiayI6ImFyIn1dfSx7InMiOiJsZWFybiIsImwiOlt7InQiOiJaYXRvIHBva3XFoWF2YW0uIEkgdcSNaW0uIiwiZCI6MTMwMH0seyJ0IjoiVcSNaW0gdGUgbmFwYW1ldDpcbmthZCDFoXV0acWhLCBrYWQgc2Ugc21pamXFoSwga2FkIHNpIHVtb3JuYS4iLCJkIjo0NDAwfSx7InQiOiLYo9iq2LnZhNmFINmD2YQg2YrZiNmF2Y0g2YPZitmBINij2K3YqNmD2ZAg2KPZg9ir2LEiLCJkIjo5MDAwLCJrIjoiYXIifV19LHsicyI6InRocmVlIiwibCI6W3sidCI6Ik5hIGVuZ2xlc2tvbSB0cmViYWp1IHRyaSByaWplxI1pLiIsImQiOjkwMCwiayI6InRhZyJ9LHsidCI6IkkgbG92ZSB5b3UuIiwiZCI6MjMwMCwiayI6InNheSIsImciOiJlbiJ9LHsidCI6Ik5hIGJvc2Fuc2tvbSBkdmlqZS4iLCJkIjo0NTAwLCJrIjoidGFnIn0seyJ0IjoiVm9saW0gdGUuIiwiZCI6NTcwMCwiayI6InNheSJ9LHsidCI6Ik5hIGFyYXBza29tIHNhbW8gamVkbmEuIiwiZCI6NzkwMCwiayI6InRhZyJ9LHsidCI6Itij2K3YqNmD2ZAiLCJkIjo5MzAwLCJrIjoic2F5IGFyIn1dfSx7InMiOiJvbmUiLCJsIjpbeyJ0IjoiU3Zha29nIGp1dHJhIHNlIHVnYXNlIHN2ZSB6dmlqZXpkZS4iLCJkIjoxMjAwfSx7InQiOiJTYW1vIGplZG5hIG9zdGFuZS4iLCJkIjo1MDAwfSx7InQiOiLYo9mG2KrZkCDZhtis2YXYqtmKINin2YTZiNit2YrYr9ipIiwiZCI6NzYwMCwiayI6ImFyIn1dfSx7InMiOiJkYXduIiwibCI6W3sidCI6Ik1vamEgamVkbmEgaSBqZWRpbmEuIiwiZCI6MTUwMH0seyJ0IjoiVm9saW0gdGUsIE1hcnlhbS4iLCJkIjo0MDAwLCJrIjoiYmlnIn0seyJ0Ijoi2KPYrdio2YPZkCDZitinINmF2LHZitmFIiwiZCI6NjQwMCwiayI6ImFyIn0seyJ0IjoiTW9qYSBidWR1xIdhIMW+ZW5hLCBtb2phIGxqdWJhdiB6YXV2aWplay4iLCJkIjo5MDAwLCJrIjoibG93In0seyJ0Ijoi2LLZiNis2KrZiiDYp9mE2YXYs9iq2YLYqNmE2YrYqdiMINmI2K3YqNmK2KjYqtmKINiv2KfYptmF2YvYpyDZiNij2KjYr9mL2KciLCJkIjoxMTIwMCwiayI6ImFyIGxvdyJ9XX1dfQ==';
  var PULSE = '498<IQK?Sj_M@;644226?LUJB>=99:@STUNLOURHY[J45Wc`XUVX]PTNMQUK<BTZ]__`cbbecYPT;:UVXZ]QEEGIJHGHOB5=CBZ^_^YZOMSQTVRGIJLLGD9332222BI>>ITUVRZZ`KILJJHLHDJVQEHFFEWZWUISRKNUTTYR6;Yf]_g]ABAIPJFGKNFMQRNWLKHGEEGEAAED@CBA>8757>J>4FJCH]aYEJJGLKN<:JOLDBHNRRUTOFJIGEJ>4B?PMGBEHIGE69KIIGHKNKADCGLLLMMOQF>?=78MSOOMGZioonkf_MJNVenooooio]Z[`bZhhoooonnkc[WXSN765?@??CB=<;;98654443210';
  var N = 3000, HORIZON = .73;
  var calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var book = null, root = null, el = {}, sea = null, stars = null, music = null, soundOn = true;
  var state = 'shut', chapter = 0, shown = 0, timers = [], heldBack = null, raf = 0, last = 0, clock = 0, sceneAt = 0;
  var released = false, lock = 0, onShut = null, onGone = null, pushed = false, origin = null, figure = null, figureAt = 0;

  /* ---------- Colours are written the way they look on screen, then turned into light ---------- */
  function light(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [n >> 16, n >> 8 & 255, n & 255].map(function (v) { return -Math.log(1 - Math.min(.985, Math.pow(v / 255, 2.2))) / 1.6; });
  }
  /* zen, mid, hor: sky from top to horizon. one: x, y, size and strength of the star that stays. reach: how far from it the others still burn. */
  var SCENES = {
    held:  { t: 3.4, zen: '#01020A', mid: '#01030C', hor: '#030713', deep: '#01020A', stars: 0, wave: .2, one: [.5, .26, 1, 1], vol: .8, low: 1 },
    tooth: { t: 4.2, zen: '#03071C', mid: '#081230', hor: '#142647', deep: '#02060F', stars: .3, wave: .3, one: [.5, .07, .8, .9], fig: 'tooth', vol: .85, low: 1 },
    rain:  { t: 4.6, zen: '#05080F', mid: '#0C1521', hor: '#1D2B3B', deep: '#04080D', stars: .5, wave: 1.15, cloud: .8, cloudC: '#1B2634', fall: .2, one: [.5, .1, .55, .5], vol: .85 },
    words: { t: 5, zen: '#050914', mid: '#0B1628', hor: '#1B2D45', deep: '#03080F', stars: .34, wave: .7, cloud: .4, cloudC: '#1A273A', fall: .045, one: [.5, .1, .7, .7], vol: .8 },
    moon:  { t: 5, zen: '#040A1E', mid: '#0B1C3E', hor: '#1F3A60', deep: '#030A17', stars: .22, wave: .42, moon: 1, one: [.8, .09, .7, .8], vol: .9, low: 1 },
    sky:   { t: 5.6, zen: '#02050F', mid: '#071330', hor: '#15294C', deep: '#020610', stars: 1, wave: .2, one: [.5, .1, .9, .9], vol: 1, low: 1 },
    home:  { t: 5.6, zen: '#030919', mid: '#081A3A', hor: '#1D3F66', deep: '#030A18', glow: '#6E9CC4', glowA: .14, stars: .4, wave: .1, one: [.5, .668, 1.05, 1], vol: .95 },
    name:  { t: 3.6, zen: '#020510', mid: '#06102A', hor: '#122342', deep: '#02050E', stars: .16, wave: .22, one: [.5, .06, .7, .8], fig: 'heart', vol: 1, low: 1 },
    fear:  { t: 6.8, zen: '#000104', mid: '#000206', hor: '#010309', deep: '#000103', stars: .3, reach: 0, wave: .12, one: [.5, .24, .8, .78], shiver: 1, vol: .3, low: 1 },
    learn: { t: 8.5, zen: '#050A22', mid: '#0E2250', hor: '#3B5F8C', deep: '#040B1C', glow: '#5E8DC0', glowA: .4, stars: .34, wave: .26, one: [.5, .13, .9, .9], vol: .75 },
    three: { t: 6.5, zen: '#081A44', mid: '#1F5480', hor: '#CDBC80', deep: '#0A3664', glow: '#DCD08A', glowA: .3, stars: .16, wave: .28, one: [.5, .1, .9, .95], vol: .9 },
    one:   { t: 6.5, zen: '#0E2F6B', mid: '#2C73A6', hor: '#EBD68C', deep: '#0F4C86', glow: '#E6DA88', glowA: .4, cloud: .16, cloudC: '#C4D6E2', stars: 0, wave: .28, one: [.5, .19, 1.25, 1], vol: .95 },
    dawn:  { t: 9.5, zen: '#123F86', mid: '#3482B8', hor: '#F4DF82', deep: '#125C9C', glow: '#EDE17E', glowA: .7, cloud: .2, cloudC: '#E6EBDC', sun: 1, stars: 0, wave: .3, one: [.5, .085, 1.15, 1], vol: 1 }
  };
  var ZERO = { glow: '#000000', glowA: 0, cloud: 0, cloudC: '#182233', sun: 0, moon: 0, fall: 0, shiver: 0, reach: 1.6, low: 0 };
  Object.keys(SCENES).forEach(function (k) {
    var s = SCENES[k];
    Object.keys(ZERO).forEach(function (z) { if (s[z] === undefined) s[z] = ZERO[z]; });
    s.bar = s.zen;
    ['zen', 'mid', 'hor', 'deep', 'glow', 'cloudC'].forEach(function (c) { s[c] = light(s[c]); });
  });
  var from = null, to = null, now = null;
  function mix(a, b, k) {
    var out = {};
    Object.keys(b).forEach(function (key) {
      var u = a[key], v = b[key];
      out[key] = typeof v === 'number' ? u + (v - u) * k : Array.isArray(v) ? v.map(function (x, i) { return u[i] + (x - u[i]) * k; }) : v;
    });
    return out;
  }
  function side() { return innerWidth > innerHeight * 1.25 && innerHeight < 560; }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (x * 6 - 15) + 10); }
  /* the browser's own bar follows the sky */
  var bar = document.querySelector('meta[name="theme-color"]'), day = bar && bar.content;
  function scene(name) { if (bar) bar.content = SCENES[name].bar; from = now || SCENES[name]; to = SCENES[name]; sceneAt = clock; figure = to.fig || null; figureAt = clock; }

  /* ---------- WebGL helpers ---------- */
  function program(gl, vs, fs) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (d) {
      var s = gl.createShader(d[0]); gl.shaderSource(s, d[1]); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) { var nm = gl.getActiveUniform(p, i).name; u[nm] = gl.getUniformLocation(p, nm); }
    return { p: p, u: u };
  }

  /* ---------- Sea and sky ---------- */
  var SEA = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'uniform vec2 uRes; uniform float uTime, uK, uGlowA, uWave, uCloud, uSunA, uMoonA;',
    'uniform vec3 uZen, uMid, uHor, uDeep, uGlow, uCloudC, uSun, uMoon;',
    'const float F = 1.25;',
    'const vec3 SUNC = vec3(1.0, .8, .4), MOONC = vec3(1.0, .96, .88), HALO = vec3(.3, .52, 1.0);',
    'float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }',
    'float noise(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }',
    'float fbm(vec2 p) { float a = .5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= .5; } return s; }',
    'vec3 sky(vec3 d) {',
    '  float h = clamp(d.y, 0.0, 1.0);',
    '  vec3 c = mix(uHor, uMid, smoothstep(0.0, .14, h));',
    '  c = mix(c, uZen, smoothstep(.1, .5, h));',
    '  float ax = d.x / max(.15, length(d.xz));',
    '  c += uGlow * uGlowA * exp(-h * 11.0) * exp(-ax * ax * 5.0);',
    '  float s = max(dot(d, uSun), 0.0), m = max(dot(d, uMoon), 0.0);',
    '  c += SUNC * uSunA * (pow(s, 30.0) * .16 + pow(s, 420.0) * .7);',
    '  c += HALO * uMoonA * (pow(m, 700.0) * .05 + pow(m, 60.0) * .014);',
    '  return c;',
    '}',
    'vec3 lamps(vec3 d) {',
    '  vec3 c = SUNC * uSunA * 2.4 * smoothstep(cos(.036), cos(.033), dot(d, uSun));',
    /* the moon is a thin crescent lying on its back: a smile */
    '  float r = .046, dm = dot(d, uMoon);',
    '  if (uMoonA > .002 && dm > cos(r * 1.1)) {',
    '    vec3 rt = normalize(cross(uMoon, vec3(0, 1, 0))), up = cross(rt, uMoon);',
    '    vec2 q = vec2(dot(d, rt), dot(d, up)) / r; q = mat2(.985, -.174, .174, .985) * q;',
    '    float a = smoothstep(1.0, .955, length(q)), b = smoothstep(1.0, 1.09, length(q - vec2(0.0, .36)));',
    '    c += MOONC * uMoonA * a * (b * (2.6 - .5 * noise(q * 4.0)) + .0016);',
    '  }',
    '  return c;',
    '}',
    'vec3 swell(vec2 p, float t, float fp) {',
    '  vec2 g = vec2(0.0); float L = 30.0;',
    '  for (int i = 0; i < 16; i++) {',
    '    float fi = float(i), k = 6.2831853 / L, w = sqrt(9.81 * k), an = (.25 + fi * .06) * sin(fi * 2.399 + .7);',
    '    vec2 dir = vec2(sin(an), cos(an));',
    '    g += dir * (.15 / (1.0 + fi * .2) * cos(dot(dir, p) * k - w * t + fi * 1.913) * smoothstep(2.0 * fp, 6.0 * fp, L));',
    '    L *= .71;',
    '  }',
    '  return normalize(vec3(-g.x * uWave * 2.4, 1.0, -g.y * uWave * 2.4));',
    '}',
    'void main() {',
    '  vec2 uv = (gl_FragCoord.xy - .5 * uRes) / uRes.y;',
    '  vec3 rd = normalize(vec3(uv.x, uv.y + uK, -F)), col;',
    '  if (rd.y > 0.0) {',
    '    col = sky(rd) + lamps(rd);',
    '    if (uCloud > .004) {',
    '      float f = fbm(rd.xz / (rd.y + .15) * vec2(1.1, 2.3) + vec2(uTime * .016, 0.0));',
    '      float m = smoothstep(.66 - uCloud * .4, .95 - uCloud * .22, f) * smoothstep(.0, .09, rd.y);',
    '      col = mix(col, uCloudC * (.5 + f) * mix(1.0, .6, smoothstep(.05, .4, rd.y)), m * min(1.0, uCloud * 1.5));',
    '    }',
    '  } else {',
    '    rd.y = min(rd.y, -.0008); float t = 2.6 / -rd.y; vec2 p = rd.xz * t;',
    '    vec3 n = swell(p, uTime, t / (F * uRes.y) / max(-rd.y, .015));',
    '    vec3 r = reflect(rd, n); r.y = abs(r.y) + .0005; r = normalize(r);',
    '    float fr = .02 + .98 * pow(1.0 - max(dot(n, -rd), 0.0), 5.0);',
    '    float s = max(dot(r, uSun), 0.0), m = max(dot(r, uMoon), 0.0);',
    '    vec3 re = sky(r) + SUNC * uSunA * (pow(s, 2600.0) * 60.0 + pow(s, 260.0) * 1.6) + MOONC * uMoonA * (pow(m, 2600.0) * 26.0 + pow(m, 320.0) * .5);',
    '    col = mix(uDeep, re, fr * .82);',
    '    col = mix(col, uHor + uGlow * uGlowA * .5 * exp(-uv.x * uv.x * 9.0), 1.0 - exp(-t * .0042));',
    '  }',
    '  col = pow(vec3(1.0) - exp(-col * 1.6), vec3(1.0 / 2.2));',
    '  col += (hash(gl_FragCoord.xy + fract(uTime * 7.0) * 61.0) - .5) / 170.0;',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');
  function makeSea(canvas) {
    var gl = null, pr, q = 1, slow = 0, count = 0, sum = 0;
    try {
      gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
      if (!gl) return null;
      pr = program(gl, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }', SEA);
    } catch (e) { if (window.console) console.warn(e); return null; }
    gl.useProgram(pr.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var at = gl.getAttribLocation(pr.p, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    function toward(x, y, asp) { var a = (x - .5) * asp, b = HORIZON - y, l = Math.sqrt(a * a + b * b + 1.5625); return [a / l, b / l, -1.25 / l]; }
    function fit() {
      var d = Math.min(window.devicePixelRatio || 1, 1.5) * q, w = Math.max(2, Math.round(innerWidth * d)), h = Math.max(2, Math.round(innerHeight * d));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
    }
    return {
      fit: fit,
      /* If a phone cannot keep up, draw the water a little coarser instead of letting it stutter. */
      pace: function (dt) { sum += dt; if (++count < 24) return; var avg = sum / count; count = sum = 0; if (avg > .021 && q > .4) { if (++slow > 1) { q *= .8; slow = 0; fit(); } } else slow = 0; },
      draw: function (s, t) {
        var asp = canvas.width / canvas.height, u = pr.u;
        gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform1f(u.uTime, t); gl.uniform1f(u.uK, HORIZON - .5);
        ['Zen', 'Mid', 'Hor', 'Deep', 'Glow', 'CloudC'].forEach(function (k) { gl.uniform3fv(u['u' + k], s[k.charAt(0).toLowerCase() + k.slice(1)]); });
        gl.uniform1f(u.uGlowA, s.glowA); gl.uniform1f(u.uWave, s.wave); gl.uniform1f(u.uCloud, s.cloud);
        gl.uniform1f(u.uSunA, Math.min(1, s.sun * 1.6)); gl.uniform1f(u.uMoonA, s.moon);
        gl.uniform3fv(u.uSun, toward(.5, HORIZON + .055 - .075 * s.sun, asp));
        gl.uniform3fv(u.uMoon, toward(side() ? .25 : .5, .3 - .06 * s.moon, asp));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
  }

  /* ---------- Three thousand stars ---------- */
  var SHAPES = {};
  function sample(count, w, h, paint) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d', { willReadFrequently: true }); paint(x, w, h);
    var d = x.getImageData(0, 0, w, h).data, pool = [], x0 = w, x1 = 0, y0 = h, y1 = 0, i, j;
    for (i = 0; i < w * h; i++) {
      var a = d[i * 4 + 3]; if (a < 40) continue;
      var px = i % w, py = (i / w) | 0; if (a > 150 || Math.random() < .16) pool.push(px, py);
      if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
    }
    var out = new Float32Array(count * 2), H = Math.max(1, y1 - y0), W = Math.max(1, x1 - x0), n = pool.length / 2;
    if (!n) return null;
    /* best of a few random picks keeps the stars evenly spread */
    var cell = Math.max(3, Math.sqrt(W * H / count)), grid = {};
    for (i = 0; i < count; i++) {
      var best = -1, bx = 0, by = 0;
      for (j = 0; j < 7; j++) {
        var k = (Math.random() * n | 0) * 2, qx = pool[k], qy = pool[k + 1], gx = qx / cell | 0, gy = qy / cell | 0, near = 1e9;
        for (var a1 = -1; a1 < 2; a1++) for (var b1 = -1; b1 < 2; b1++) { var g = grid[(gx + a1) + ',' + (gy + b1)]; if (g) for (var m = 0; m < g.length; m += 2) { var e = (g[m] - qx) * (g[m] - qx) + (g[m + 1] - qy) * (g[m + 1] - qy); if (e < near) near = e; } }
        if (near > best) { best = near; bx = qx; by = qy; }
      }
      var key = (bx / cell | 0) + ',' + (by / cell | 0); (grid[key] = grid[key] || []).push(bx, by);
      out[i * 2] = (bx - (x0 + x1) / 2) / H; out[i * 2 + 1] = (by - (y0 + y1) / 2) / H;
    }
    return { p: out, n: count, asp: W / H };
  }
  function outline(d, line) {
    return function (x) { var p = new Path2D(d); x.lineWidth = line; x.lineJoin = 'round'; x.strokeStyle = '#000'; x.fillStyle = 'rgba(0,0,0,.35)'; x.translate(20, 20); x.fill(p); x.stroke(p); };
  }
  function shapes() {
    SHAPES.tooth = sample(1000, 240, 280, outline('M20 70C14 30 50 8 78 20C92 26 108 26 122 20C150 8 186 30 180 70C176 104 164 120 158 150C152 184 148 226 130 226C114 226 118 176 100 176C82 176 86 226 70 226C52 226 48 184 42 150C36 120 24 104 20 70Z', 11));
    SHAPES.heart = sample(1200, 240, 240, outline('M100 188C16 128 4 74 34 40C60 14 92 26 100 58C108 26 140 14 166 40C196 74 184 128 100 188Z', 12));
    SHAPES.name = sample(1700, 900, 620, function (x, w, h) { x.font = '700 330px "Aref Ruqaa Prica", "Aref Ruqaa", Amiri, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl'; x.fillText(book.name, w / 2, h / 2); });
  }
  var STAR_VS = [
    'attribute vec4 a; attribute float b; uniform float uDpr, uHor, uTime, uMax; uniform mediump float uMirror; varying mediump float vB, vT;',
    'void main() {',
    '  vec2 p = a.xy; float s = a.z, k = a.w;',
    '  if (uMirror > .5) {',
    '    float d = uHor - p.y; p.y = uHor + d * .5 + .003; float z = (p.y - uHor) / (1.0 - uHor);',
    '    p.x += sin(p.y * 95.0 + uTime * 1.9 + b * 6.0) * .007 * (.25 + z * 1.7);',
    '    s *= 1.7; k *= d < 0.0 ? 0.0 : .3 * (1.0 - z * .75);',
    '  }',
    '  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);',
    '  gl_PointSize = min(uMax, s * uDpr); vB = k; vT = b;',
    '}'
  ].join('\n');
  var STAR_FS = [
    'precision mediump float; varying float vB, vT; uniform float uOne, uMirror;',
    'void main() {',
    '  vec2 q = gl_PointCoord * 2.0 - 1.0; if (uMirror > .5) q.x *= 1.7; float r = dot(q, q); vec3 c; float a;',
    '  if (uOne > .5) {',
    '    float x = abs(q.x), y = abs(q.y);',
    '    a = exp(-r * 620.0) * 1.7 + exp(-r * 46.0) * .34 + exp(-r * 8.0) * .085;',
    '    a += (exp(-x * 95.0) * exp(-y * 9.0) + exp(-y * 95.0) * exp(-x * 9.0)) * .42;',
    '    a *= smoothstep(1.0, .35, r); c = vec3(1.0, .95, .84);',
    '  } else { a = exp(-r * 5.0) - .0067; c = mix(vec3(.7, .83, 1.0), vec3(1.0, .93, .8), vT); }',
    '  gl_FragColor = vec4(c * max(a, 0.0) * vB, 0.0);',
    '}'
  ].join('\n');
  function makeStars(canvas) {
    var gl = null, pr, buf, one, tint;
    try {
      gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, depth: false, stencil: false });
      if (!gl) return null;
      pr = program(gl, STAR_VS, STAR_FS);
    } catch (e) { if (window.console) console.warn(e); return null; }
    gl.useProgram(pr.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);
    var A = gl.getAttribLocation(pr.p, 'a'), B = gl.getAttribLocation(pr.p, 'b');
    var max = (gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE) || [1, 64])[1], dpr = 1;
    var hx = new Float32Array(N), hy = new Float32Array(N), x = new Float32Array(N), y = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N);
    var lit = new Float32Array(N), rank = new Float32Array(N), mag = new Float32Array(N), r1 = new Float32Array(N), r2 = new Float32Array(N), data = new Float32Array(N * 4), tn = new Float32Array(N);
    for (var i = 0; i < N; i++) {
      var band = i % 5 > 2, u = Math.random();
      if (band) { var g = (Math.random() + Math.random() + Math.random() - 1.5) * .3; hx[i] = u * 1.1 - .05; hy[i] = HORIZON * (.86 - u * .78) + g * .5; }
      else { hx[i] = u; hy[i] = Math.pow(Math.random(), .9) * HORIZON; }
      if (hy[i] < 0 || hy[i] > HORIZON) hy[i] = Math.random() * HORIZON;
      x[i] = hx[i]; y[i] = hy[i]; rank[i] = band ? .34 + Math.random() * .66 : Math.random();
      mag[i] = .3 + .7 * Math.pow(Math.random(), 5); r1[i] = Math.random(); r2[i] = Math.random(); tn[i] = Math.pow(Math.random(), 1.6);
    }
    buf = gl.createBuffer(); tint = gl.createBuffer(); one = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, tint); gl.bufferData(gl.ARRAY_BUFFER, tn, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(A);
    function fit() { dpr = Math.min(window.devicePixelRatio || 1, 2); canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr); gl.viewport(0, 0, canvas.width, canvas.height); }
    function pass(mirror, single) {
      gl.uniform1f(pr.u.uMirror, mirror); gl.uniform1f(pr.u.uOne, single);
      if (single) { gl.bindBuffer(gl.ARRAY_BUFFER, one); gl.vertexAttribPointer(A, 4, gl.FLOAT, false, 0, 0); gl.disableVertexAttribArray(B); gl.vertexAttrib1f(B, .5); gl.drawArrays(gl.POINTS, 0, 1); return; }
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.vertexAttribPointer(A, 4, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, tint); gl.enableVertexAttribArray(B); gl.vertexAttribPointer(B, 1, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, N);
    }
    return {
      fit: fit, place: function () { for (var i = 0; i < N; i++) lit[i] = 0; },
      draw: function (s, t, dt, beat) {
        var W = innerWidth, H = innerHeight, wide = side(), sh = figure && SHAPES[figure], n = sh ? sh.n : 0;
        var cx = wide ? .25 : .5, cy = wide ? .36 : W > H ? .228 : .245, size = sh ? Math.min(H * (wide ? .5 : .3), W * (wide ? .4 : figure === 'name' ? .74 : .58) / sh.asp) : 0;
        if (figure === 'heart' && !calm) { var b = (t * 1.05) % 1; size *= 1 + .075 * Math.exp(-Math.pow((b - .1) / .07, 2)) + .05 * Math.exp(-Math.pow((b - .32) / .08, 2)); }
        else if (sh) size *= 1 + .022 * beat;
        var since = t - figureAt, px = Math.max(1, Math.min(1.45, Math.min(W, H) / 620)), ox = s.one[0] + (wide ? (.25 - s.one[0]) * s.low : 0), oy = s.one[1], asp = W / H, soft = 1 - Math.exp(-dt * 2.6), quiet = (1 - s.cloud * .45) * (.8 + .35 * beat);
        for (var i = 0; i < N; i++) {
          if (s.fall > .001) { hy[i] += s.fall * (.45 + r1[i]) * dt; if (hy[i] > HORIZON) { hy[i] -= HORIZON; y[i] = hy[i]; vy[i] = 0; lit[i] = 0; } }
          var tx = hx[i], ty = hy[i], inFig = i < n;
          if (inFig) { tx = cx + sh.p[i * 2] * size / W; ty = cy + sh.p[i * 2 + 1] * size / H; }
          if (calm) { x[i] = tx; y[i] = ty; }
          else {
            var k = since < r2[i] * .7 ? 1.2 : 5 + 8 * r1[i], c = 2 * Math.sqrt(k) * .96;
            vx[i] += ((tx - x[i]) * k - vx[i] * c) * dt; vy[i] += ((ty - y[i]) * k - vy[i] * c) * dt; x[i] += vx[i] * dt; y[i] += vy[i] * dt;
          }
          var dx = (x[i] - ox) * asp, dy = y[i] - oy, far = Math.sqrt(dx * dx + dy * dy);
          var on = inFig ? 1 : rank[i] < s.stars ? 1 : 0;
          if (s.moon > .05) { var mx = (x[i] - (wide ? .25 : .5)) * asp, my = y[i] - .3 + .06 * s.moon; if (mx * mx + my * my < .0036) on = 0; }
          if (s.reach < 1.55) on *= Math.max(0, Math.min(1, (s.reach - far * .8) * 5));
          lit[i] += (on - lit[i]) * (calm ? 1 : soft);
          var tw = .72 + .28 * Math.sin(t * (.6 + r1[i] * 2.1) + r2[i] * 40), edge = Math.max(0, Math.min(1, (HORIZON - y[i]) * 16)), j = i * 4;
          var m = inFig ? .6 + .4 * mag[i] : mag[i] * (n ? .55 : 1);
          data[j] = x[i]; data[j + 1] = y[i]; data[j + 2] = px * (inFig ? 3.1 + 2.6 * mag[i] : 2.4 + 4.4 * mag[i]); data[j + 3] = lit[i] * tw * m * edge * quiet * 1.35;
        }
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(pr.u.uDpr, dpr); gl.uniform1f(pr.u.uHor, HORIZON); gl.uniform1f(pr.u.uTime, t); gl.uniform1f(pr.u.uMax, max);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
        pass(0, 0); pass(1, 0);
        var sv = s.shiver * (calm ? 0 : 1), fl = 1 - sv * (.16 + .16 * Math.sin(t * 7.3) * Math.sin(t * 3.1)) + .06 * Math.sin(t * 1.4);
        gl.bindBuffer(gl.ARRAY_BUFFER, one);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([ox + sv * .0011 * Math.sin(t * 9.1), oy + sv * .0008 * Math.sin(t * 11.7), 190 * px * s.one[2], s.one[3] * fl]), gl.DYNAMIC_DRAW);
        pass(0, 1); pass(1, 1);
      }
    };
  }

  /* ---------- Music: the same song, louder and quieter with the story ---------- */
  function track() {
    if (!music) { music = new Audio(); music.src = 'muzika.mp3'; music.loop = true; music.preload = 'auto'; }
    return music;
  }
  function play() {
    if (!music || !soundOn || state !== 'open') return;
    if (music.paused) { var p = music.play(); if (p && p.catch) p.catch(function () {}); }
  }
  function loud() {
    if (!music || music.paused) return 0;
    var i = music.currentTime * 10, a = PULSE.charCodeAt(Math.floor(i) % PULSE.length) - 48, b = PULSE.charCodeAt(Math.floor(i + 1) % PULSE.length) - 48;
    return (a + (b - a) * (i % 1)) / 63;
  }
  var volume = 0, beat = 0;

  /* ---------- One frame ---------- */
  function frame(ms) {
    raf = requestAnimationFrame(frame);
    var raw = (ms - last) / 1000; last = ms; if (!(raw > 0)) return;
    var dt = Math.min(.05, raw); clock += dt;
    now = mix(from, to, ease((clock - sceneAt) / (calm ? .7 : to.t)));
    beat += (loud() - beat) * (1 - Math.exp(-dt * 5));
    if (sea) { sea.draw(now, calm ? 40 : 40 + clock * .85); if (raw < .2 && clock > 1.6) sea.pace(raw); }
    if (stars) stars.draw(now, clock, dt, beat);
    if (music) { volume += ((state === 'open' ? now.vol * .92 : 0) - volume) * (1 - Math.exp(-dt * (state === 'open' ? .9 : 4))); try { music.volume = Math.max(0, Math.min(1, volume)); } catch (e) { /* iOS keeps its own volume */ } }
  }

  /* ---------- Words ---------- */
  function line(d, i) {
    var p = document.createElement('p'), kind = d.k || '', ar = /\bar\b/.test(kind), count = 0;
    p.className = 'st-line ' + kind.split(' ').filter(Boolean).map(function (k) { return 'st-' + k; }).join(' ');
    p.lang = ar ? 'ar' : d.g || 'bs'; if (ar) p.dir = 'rtl';
    d.t.split('\n').forEach(function (part) {
      var row = document.createElement('span'); row.className = 'st-row'; p.appendChild(row); p.appendChild(document.createTextNode(' '));
      part.split(' ').forEach(function (w, n, all) {
        var s = document.createElement('span'); s.className = 'st-w'; s.style.setProperty('--k', count++); s.textContent = w; row.appendChild(s);
        if (n < all.length - 1) row.appendChild(document.createTextNode(' '));
      });
    });
    p.dataset.i = i; return p;
  }
  function reveal(i) {
    var d = book.chapters[chapter].l[i], node = el.words.lastChild && el.words.lastChild.children[i];
    if (!node || node.classList.contains('on')) return;
    node.classList.add('on'); shown++;
    if (d.e && SHAPES[d.e]) { figure = d.e; figureAt = clock; }
    if (shown >= book.chapters[chapter].l.length) timers.push(setTimeout(ready, chapter === book.chapters.length - 1 ? 2600 : 1500));
  }
  function ready() {
    if (chapter === book.chapters.length - 1) { el.end.hidden = false; requestAnimationFrame(function () { el.end.classList.add('on'); }); }
    else root.classList.add('can-go');
  }
  function go(i) {
    timers.forEach(clearTimeout); timers = []; heldBack = null; shown = 0;
    var old = el.words.lastChild;
    if (old) { old.classList.add('gone'); setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, 900); }
    chapter = i;
    var c = book.chapters[i], box = document.createElement('div');
    box.className = 'st-text' + (SCENES[c.s].low ? ' st-under' : '');
    c.l.forEach(function (d, n) { box.appendChild(line(d, n)); });
    el.words.appendChild(box);
    root.dataset.scene = c.s; root.classList.remove('can-go'); el.end.classList.remove('on'); el.end.hidden = true;
    el.dots.forEach(function (d, n) { d.classList.toggle('on', n <= i); });
    scene(c.s);
    c.l.forEach(function (d, n) {
      timers.push(setTimeout(function () { if (d.w && !released) { if (heldBack === null) heldBack = n; } else reveal(n); }, (calm ? d.d * .5 : d.d) + (i ? 500 : 0)));
    });
  }
  function next() {
    if (state !== 'open' || performance.now() < lock) return;
    play();
    var c = book.chapters[chapter];
    if (shown < c.l.length) { if (chapter === 0 && !released) return; timers.forEach(clearTimeout); timers = []; lock = performance.now() + 350; c.l.forEach(function (d, n) { reveal(n); }); return; }
    if (chapter < book.chapters.length - 1) { lock = performance.now() + 700; go(chapter + 1); }
  }
  function prev() { if (state === 'open' && chapter > 0 && performance.now() >= lock) { lock = performance.now() + 700; go(chapter - 1); } }

  /* ---------- The room it happens in ---------- */
  var CSS = '.story{position:fixed;inset:0;z-index:100;overflow:hidden;background:#01020A;color:#fff;opacity:0;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;font-family:"Aref Ruqaa Prica","Aref Ruqaa",Georgia,serif;cursor:default;transition:opacity .95s ease;}.story,.story:focus-visible{outline:none;border-radius:0;}.story [lang]{font-family:inherit;font-weight:400;letter-spacing:0;}.story[hidden]{display:none !important;}.story.in{opacity:1;}.story canvas{position:absolute;inset:0;width:100%;height:100%;}.story::after{content:"";position:absolute;inset:0;background:#FFF6EE;opacity:0;pointer-events:none;transition:opacity 1.15s ease;}.story.white::after{opacity:1;}.st-text{position:absolute;left:0;right:0;top:8%;height:60%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:.72em;padding-inline:max(26px,6vw);text-align:center;font-size:clamp(25px,min(7.1vw,4.5vh),46px);line-height:1.26;text-shadow:0 0 22px rgba(1,4,16,.55),0 1px 3px rgba(1,4,16,.4);transition:opacity .75s ease,transform .9s ease,filter .9s ease;}.st-text.st-under{top:41%;height:31%;}[data-scene="one"] .st-text,[data-scene="dawn"] .st-text,[data-scene="three"] .st-text{text-shadow:0 0 20px rgba(8,44,92,.6),0 0 5px rgba(8,44,92,.38),0 1px 2px rgba(8,44,92,.5);}[data-scene="one"] .st-ar,[data-scene="dawn"] .st-ar{color:#fff;}[data-scene="dawn"] .st-text{top:12%;height:49%;}[data-scene="sky"] .st-text{top:31%;height:41%;}.st-text.gone{opacity:0;transform:translateY(-14px);filter:blur(5px);}.st-line{margin:0;max-width:21em;text-wrap:balance;}.st-row{display:block;text-wrap:balance;}.st-w{display:inline-block;opacity:0;transform:translateY(.42em);filter:blur(7px);transition:opacity 1.25s ease,transform 1.5s cubic-bezier(.22,1,.36,1),filter 1.25s ease;transition-delay:calc(var(--k) * 88ms);}.st-line.on .st-w{opacity:1;transform:none;filter:none;}.st-ar{font-size:1.3em;line-height:1.5;color:#CFE2F8;}.st-tag{margin-top:.5em;font-size:.66em;color:#D5E3F4;}.st-tag + .st-say{margin-top:-.62em;}.st-say{font-size:1.24em;line-height:1.2;}.st-say.st-ar{font-size:1.8em;line-height:1.3;color:#fff;}.st-big{font-size:1.44em;line-height:1.14;}.st-low{font-size:.7em;}.st-ar.st-low{margin-top:-.35em;font-size:1.02em;color:#fff;}.st-foot{position:absolute;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom,0px));display:grid;justify-items:center;gap:14px;pointer-events:none;}.st-hint{margin:0;font:500 15px/1 Rubik,sans-serif;color:#fff;opacity:0;transition:opacity .9s ease;text-shadow:0 1px 8px rgba(1,4,16,.6);}.can-go .st-hint{opacity:.86;}.st-dots{display:flex;gap:9px;}.st-dots i{width:5px;height:5px;border-radius:50%;background:#fff;opacity:.24;transition:opacity 1.2s ease,box-shadow 1.2s ease;}.st-dots i.on{opacity:.95;box-shadow:0 0 9px 1px rgba(255,255,255,.65);}.st-end{position:absolute;left:0;right:0;bottom:calc(52px + env(safe-area-inset-bottom,0px));display:flex;flex-wrap:wrap;justify-content:center;gap:9px;padding-inline:12px;opacity:0;transition:opacity 1.4s ease;}.st-end[hidden]{display:none;}.st-end.on{opacity:1;}.st-btn{min-height:50px;padding:0 clamp(14px,4.2vw,22px);white-space:nowrap;border:0;border-radius:25px;background:#fff;color:#1C1F4A;font:500 clamp(14px,3.9vw,16px)/1.2 Rubik,sans-serif;cursor:pointer;}.st-ghost{background:rgba(9,28,62,.42);color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7);}.st-tools{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:calc(12px + env(safe-area-inset-right,0px));display:flex;gap:8px;transition:opacity .6s ease;}.st-round{display:grid;place-items:center;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:none;color:#fff;opacity:.72;cursor:pointer;transition:opacity .3s ease;}.st-round:hover{opacity:1;}.st-round svg{width:23px;height:23px;}.st-mute{opacity:0;}.off .st-mute{opacity:1;}.off .st-wav{opacity:0;}.story button:focus-visible{outline:3px solid #B7D2EE;outline-offset:3px;opacity:1;}.leaving .st-tools,.leaving .st-foot,.leaving .st-end{opacity:0;transition:opacity .4s ease;}.flat{background:linear-gradient(#03071C,#142647 72%,#02060F 72.2%);}.flat[data-scene="fear"],.flat[data-scene="held"]{background:#000206;}.flat[data-scene="three"],.flat[data-scene="one"],.flat[data-scene="dawn"]{background:linear-gradient(#123378,#3A70B4 45%,#FFD08A 72%,#123765 72.2%);}@media (min-aspect-ratio:5/4) and (max-height:559px){.st-text{top:4%;height:74%;font-size:clamp(19px,5.6vh,30px);gap:.5em;}.st-text.st-under{top:4%;height:72%;left:44%;right:4%;padding-inline:0;}.st-foot{bottom:10px;gap:9px;}.st-end{bottom:34px;}}@media (prefers-reduced-motion:reduce){.st-w{transform:none;filter:none;}}';
  function button(cls, label, svg) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; if (svg) { b.setAttribute('aria-label', label); b.innerHTML = svg; } else b.textContent = label; return b; }
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  function build() {
    if (root) return;
    book = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(WORDS), function (c) { return c.charCodeAt(0); })));
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    root = document.createElement('div'); root.className = 'story'; root.hidden = true; root.tabIndex = -1; root.lang = 'bs';
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Maryam');
    root.innerHTML = '<canvas class="st-sea" aria-hidden="true"></canvas><canvas class="st-stars" aria-hidden="true"></canvas><div class="st-words" aria-live="polite"></div>';
    el.words = root.querySelector('.st-words');
    var foot = document.createElement('div'); foot.className = 'st-foot'; foot.setAttribute('aria-hidden', 'true');
    foot.innerHTML = '<p class="st-hint"></p><div class="st-dots">' + book.chapters.map(function () { return '<i></i>'; }).join('') + '</div>';
    foot.querySelector('.st-hint').textContent = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches ? book.ui.click : book.ui.tap; root.appendChild(foot);
    el.dots = Array.prototype.slice.call(foot.querySelectorAll('i'));
    el.end = document.createElement('div'); el.end.className = 'st-end'; el.end.hidden = true;
    var back = button('st-btn', book.ui.back), again = button('st-btn st-ghost', book.ui.again);
    el.end.appendChild(back); el.end.appendChild(again); root.appendChild(el.end);
    var tools = document.createElement('div'); tools.className = 'st-tools';
    var snd = button('st-round', book.ui.off, ICON + '<path d="M11 5L6 9H2v6h4l5 4V5z"/><g class="st-wav"><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></g><path class="st-mute" d="M22 9l-6 6M16 9l6 6"/></svg>');
    var shut = button('st-round', book.ui.close, ICON + '<path d="M6 6l12 12M18 6L6 18"/></svg>');
    tools.appendChild(snd); tools.appendChild(shut); root.appendChild(tools);
    document.body.appendChild(root);

    snd.addEventListener('click', function (e) { e.stopPropagation(); soundOn = !soundOn; snd.classList.toggle('off', !soundOn); snd.setAttribute('aria-label', soundOn ? book.ui.off : book.ui.on); if (soundOn) play(); else if (music) music.pause(); });
    shut.addEventListener('click', function (e) { e.stopPropagation(); close(); });
    back.addEventListener('click', function (e) { e.stopPropagation(); close(); });
    again.addEventListener('click', function (e) { e.stopPropagation(); play(); go(0); });
    var sx = 0, sy = 0, swiped = false, down = false;
    root.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; swiped = false; down = true; });
    root.addEventListener('pointerup', function (e) { if (!down) return; down = false; var dx = e.clientX - sx, dy = e.clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) > 46) { swiped = true; if ((Math.abs(dx) > Math.abs(dy) ? dx : dy) < 0) next(); else prev(); } });
    root.addEventListener('click', function (e) { if (!swiped && !e.target.closest('button')) next(); swiped = false; });
    var turn = 0;
    root.addEventListener('wheel', function (e) { e.preventDefault(); if (performance.now() < lock) { turn = 0; return; } turn += e.deltaY; if (Math.abs(turn) > 60) { var f = turn > 0; turn = 0; if (f) next(); else prev(); lock = performance.now() + 1100; } }, { passive: false });
    root.addEventListener('touchmove', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false });
    root.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') { var f = Array.prototype.filter.call(root.querySelectorAll('button'), function (b) { return b.offsetParent; }); var i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); return; }
      if (e.repeat) { if (!e.target.closest('button')) e.preventDefault(); return; }
      if (['ArrowRight', 'ArrowDown', 'PageDown'].indexOf(e.key) > -1 || ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button'))) { e.preventDefault(); next(); }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].indexOf(e.key) > -1) { e.preventDefault(); prev(); }
    });
    sea = makeSea(root.querySelector('.st-sea')); stars = makeStars(root.querySelector('.st-stars'));
    if (!sea) root.classList.add('flat');
    window.addEventListener('resize', function () { if (state !== 'shut') { if (sea) sea.fit(); if (stars) stars.fit(); } });
    window.addEventListener('popstate', function () { if (state === 'open') { pushed = false; close(); } });
    document.addEventListener('visibilitychange', function () { if (state !== 'open' || !music) return; if (document.hidden) music.pause(); else play(); });
  }
  var fonts = null;
  function preload() {
    if (fonts) return fonts;
    build(); track();
    var add = function (file, weight, range) { var f = new FontFace('Aref Ruqaa Prica', 'url(fontovi/' + file + ') format("woff2")', { weight: weight, unicodeRange: range }); document.fonts.add(f); return f.load(); };
    fonts = Promise.all([
      add('aref-ruqaa-latin.woff2', '400', 'U+0000-00FF, U+2000-206F'),
      add('aref-ruqaa-latin-ext.woff2', '400', 'U+0100-024F'),
      add('aref-ruqaa-arabic.woff2', '400', 'U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFC'),
      add('aref-ruqaa-arabic-bold.woff2', '700', 'U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFC')
    ]).catch(function () {}).then(shapes);
    return fonts;
  }
  function rest(on) { Array.prototype.forEach.call(document.body.children, function (n) { if (n !== root && !/^(SCRIPT|STYLE)$/.test(n.tagName)) n.inert = on; }); }
  function open(o) {
    if (state !== 'shut') return;
    preload(); state = 'open'; released = !!o.released; onShut = o.onShut || null; onGone = o.onGone || null; origin = o.spot;
    soundOn = true; volume = 0;
    var start = Object.assign({}, SCENES.held), at = origin();
    start.one = [at.x / innerWidth, at.y / innerHeight, Math.max(1.6, at.r / 26), 1]; start.low = 0;
    now = start; from = start; clock = 0; root.hidden = false; root.classList.remove('leaving');
    if (sea) sea.fit(); if (stars) { stars.fit(); stars.place(); }
    /* so that the phone's Back button closes the story and not the page */
    try { history.pushState({ prica: 1 }, ''); pushed = true; } catch (e) { pushed = false; }
    rest(true); void root.offsetWidth; root.classList.add('in');
    try { root.focus({ preventScroll: true }); } catch (e) {}
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
    go(0);
    if (released) play();
  }
  /* The finger lifts: only now may a phone start the music. */
  function release() {
    if (state !== 'open' || released) return;
    released = true; play();
    if (heldBack !== null) { var i = heldBack, n = 0; heldBack = null; timers.forEach(clearTimeout); timers = []; for (; i < book.chapters[chapter].l.length; i++, n++) timers.push(setTimeout(reveal, 450 + n * 2300, i)); }
  }
  function close() {
    if (state !== 'open') return;
    state = 'closing'; if (pushed) { pushed = false; history.back(); }
    timers.forEach(clearTimeout); timers = []; lock = Infinity;
    var bright = /^(one|dawn|three)$/.test(root.dataset.scene), at = origin(), end = Object.assign({}, now);
    if (el.words.lastChild) el.words.lastChild.classList.add('gone');
    end.one = [at.x / innerWidth, at.y / innerHeight, 1.5, 1]; end.low = 0; end.t = 1.3; from = now; to = end; sceneAt = clock; figure = null;
    root.classList.add('leaving'); if (bright) root.classList.add('white');
    setTimeout(function () { root.classList.remove('in'); if (bar) bar.content = day; if (onShut) onShut(); }, calm ? 60 : 1150);
    setTimeout(function () {
      cancelAnimationFrame(raf); if (music) music.pause(); if (music) try { music.currentTime = 0; } catch (e) {}
      root.hidden = true; root.classList.remove('leaving', 'white', 'can-go'); el.words.textContent = ''; rest(false); lock = 0; now = null; state = 'shut'; if (onGone) onGone();
    }, calm ? 200 : 2100);
  }
  window.Prica = { preload: preload, open: open, release: release };
})();
