/* The hidden story.
   WORDS is base64 of a UTF-8 JSON text, so the words stay out of search results and link previews of this public page.
   Read it:  JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(WORDS), c => c.charCodeAt(0))))
   zvijezde.bin holds the pictures of one chapter, locked, so that nobody meets them by browsing this public project.
   PULSE is the loudness of muzika.mp3, ten values a second, so the stars can breathe with the song. */
(function () {
  'use strict';
  var WORDS = 'eyJuYW1lIjoi2YXYsdmK2YUiLCJ1aSI6eyJ0YXAiOiJEb2Rpcm5pIHphIGRhbGplIiwiY2xpY2siOiJLbGlrbmkgemEgZGFsamUiLCJzdGFyIjoiRG9kaXJuaSB6dmlqZXpkdSIsInN0YXJDbGljayI6IktsaWtuaSB6dmlqZXpkdSIsInBob3RvIjoiWnZpamV6ZGEiLCJwaWMiOiJTbGlrYSIsImFnYWluIjoiUHJvxI1pdGFqIHBvbm92byIsImJhY2siOiJOYXphZCBuYSBzdHJhbmljdSIsImNsb3NlIjoiWmF0dm9yaSIsIm9uIjoiVWtsanXEjWkgbXV6aWt1Iiwib2ZmIjoiSXNrbGp1xI1pIG11emlrdSJ9LCJjaGFwdGVycyI6W3sicyI6ImhlbGQiLCJsIjpbeyJ0IjoiTmlzaSBwdXN0aWxhLiIsImQiOjEzMDB9LHsidCI6IlNhZCBtb8W+ZcWhIHB1c3RpdGkuIiwiZCI6MzMwMH0seyJ0IjoiSmEgdGViZSBuaWthZCBuZcSHdSBwdXN0aXRpLiIsImQiOjU2MDAsInciOjF9LHsidCI6ItmE2YYg2KPYqtix2YPZg9mQINij2KjYr9mL2KciLCJkIjo3OTAwLCJ3IjoxLCJrIjoiYXIifV19LHsicyI6InRvb3RoIiwibCI6W3sidCI6Ik92YW1vIHRlIGplIGRvdmVvIHVtbmphay4iLCJkIjo5MDB9LHsidCI6IlVtbmphY2kgZG/EkXUga2Fzbm8uIFphYm9sZS5cbkkgZHLFvmUgc2UgxI12csWhxIdlIG9kIHN2aWggb3N0YWxpaC4iLCJkIjozNzAwfSx7InQiOiLZitij2KrZiiDZhdiq2KPYrtix2YvYp9iMINmI2YrYqNmC2Ykg2KXZhNmJINin2YTYo9io2K8iLCJkIjo3NjAwLCJrIjoiYXIifV19LHsicyI6InJhaW4iLCJsIjpbeyJ0IjoiT3Byb3N0aSB6YSBzdmUgb25vIHZyaWplbWVcbmthZCBtb2plIHNyY2UgbmlqZSB6bmFsb1xua2FrbyBkYSB0ZSB2b2xpLiIsImQiOjkwMH0seyJ0Ijoi2LPYp9mF2K3ZitmG2Yog2LnZhNmJINmD2YQg2YjZgtiq2Y0g2YTZhSDYo9i52LHZgSDZgdmK2Ycg2YPZitmBINij2K3YqNmD2ZAiLCJkIjo1MjAwLCJrIjoiYXIifV19LHsicyI6IndvcmRzIiwibCI6W3sidCI6IlphIHJpamXEjWkga29qZSBzdSBwb2dyZcWhbm8genZ1xI1hbGUsXG5pIHphIG9uZSBrb2plIHN1IG9zdGFsZSB1IG1lbmkuIiwiZCI6ODAwfSx7InQiOiJaYXNsdcW+dWplxaEgbGplcMWhZSByaWplxI1pLlxuRXZvIGloLiIsImQiOjU0MDB9LHsidCI6Itiq2LPYqtit2YLZitmGINij2KzZhdmEINin2YTZg9mE2KfZhSIsImQiOjgwMDAsImsiOiJhciJ9XX0seyJzIjoibW9vbiIsImwiOlt7InQiOiJLYWQgc2UgdGkgbmFzbWlqZcWhLFxuaSBtamVzZWMgc2UgdWdsZWRhIG5hIHRlYmUuIiwiZCI6MTIwMH0seyJ0IjoiVGkgc2kgcmF6bG9nIHN2YWtvZyBtb2cgb3NtaWplaGEuIiwiZCI6NTAwMH0seyJ0Ijoi2KPZhtiq2ZAg2LPYqNioINin2KjYqtiz2KfZhdiq2YoiLCJkIjo3OTAwLCJrIjoiYXIifV19LHsicyI6InNreSIsImwiOlt7InQiOiJLb2xpa28gdGUgdm9saW0/IiwiZCI6MTAwMH0seyJ0IjoiTmEgb3ZvIG5lYm8gamUgc3RhbG8gdHJpIGhpbGphZGUgenZpamV6ZGFcbmtvamUgc2FtIHBvamVkaW5hxI1ubyBzdGF2aW8uIiwiZCI6MzMwMH0seyJ0IjoiTW9qYSBsanViYXYgbmlqZSBzdGFsYS4iLCJkIjo3NzAwfSx7InQiOiLYo9it2KjZg9mQINio2LnYr9ivINmG2KzZiNmFINin2YTYs9mF2KfYodiMINmI2KPZg9ir2LEiLCJkIjoxMDAwMCwiayI6ImFyIn1dfSx7InMiOiJvdXJzIiwicCI6OCwibCI6W119LHsicyI6ImhvbWUiLCJsIjpbeyJ0IjoiS2FkIHNpIHRpIHR1LFxuc3ZlIHNlIHUgbWVuaSBzbWlyaS4iLCJkIjoxMjAwfSx7InQiOiJNb2ogZG9tIG5pamUgbWplc3RvLlxuTW9qIGRvbSBzaSB0aS4iLCJkIjo0NjAwfSx7InQiOiLYo9mG2KrZkCDYqNmK2KrZiiDZiNij2YXYp9mG2YoiLCJkIjo3OTAwLCJrIjoiYXIifV19LHsicyI6Im5hbWUiLCJsIjpbeyJ0IjoiWm5hxaEgbGkgxaF0YSBzaSB0aSBtb20gc3JjdT8iLCJkIjoxMzAwfSx7InQiOiJTdmFraSBuamVnb3Ygb3RrdWNhai4iLCJkIjo0MDAwfSx7InQiOiJBIHN2YWtpIGl6Z292YXJhIHR2b2plIGltZS4iLCJkIjo2NTAwLCJlIjoibmFtZSJ9LHsidCI6ItmD2YQg2YbYqNi22KnZjSDZgdmKINmC2YTYqNmKINiq2YbYt9mCINio2KfYs9mF2YPZkCIsImQiOjk5MDAsImsiOiJhciJ9XX0seyJzIjoiZmVhciIsImwiOlt7InQiOiJOZWtpIHNlIGJvamUgbXJha2EuIiwiZCI6OTAwfSx7InQiOiJNb2ogbmFqdmXEh2kgc3RyYWggaWthZFxudXZpamVrIMSHZSBiaXRpIGRhIGl6Z3ViaW0gdGViZS4iLCJkIjo1MjAwfSx7InQiOiLYo9mD2KjYsSDYrtmI2YHZjSDZgdmKINit2YrYp9iq2YrYjCDYp9mE2YrZiNmFINmI2K/Yp9im2YXZi9in2Iwg2YfZiCDYo9mGINij2K7Ys9ix2YPZkCIsImQiOjk0MDAsImsiOiJhciJ9XX0seyJzIjoibGVhcm4iLCJsIjpbeyJ0IjoiWmF0byBwb2t1xaFhdmFtLiBJIHXEjWltLiIsImQiOjEzMDB9LHsidCI6IlXEjWltIHRlIG5hcGFtZXQ6XG5rYWQgxaF1dGnFoSwga2FkIHNlIHNtaWplxaEsIGthZCBzaSB1bW9ybmEuIiwiZCI6NDQwMH0seyJ0Ijoi2KPYqti52YTZhSDZg9mEINmK2YjZhdmNINmD2YrZgSDYo9it2KjZg9mQINij2YPYq9ixIiwiZCI6OTAwMCwiayI6ImFyIn1dfSx7InMiOiJ0aHJlZSIsImwiOlt7InQiOiJOYSBlbmdsZXNrb20gdHJlYmFqdSB0cmkgcmlqZcSNaS4iLCJkIjo5MDAsImsiOiJ0YWcifSx7InQiOiJJIGxvdmUgeW91LiIsImQiOjIzMDAsImsiOiJzYXkiLCJnIjoiZW4ifSx7InQiOiJOYSBib3NhbnNrb20gZHZpamUuIiwiZCI6NDUwMCwiayI6InRhZyJ9LHsidCI6IlZvbGltIHRlLiIsImQiOjU3MDAsImsiOiJzYXkifSx7InQiOiJOYSBhcmFwc2tvbSBzYW1vIGplZG5hLiIsImQiOjc5MDAsImsiOiJ0YWcifSx7InQiOiLYo9it2KjZg9mQIiwiZCI6OTMwMCwiayI6InNheSBhciJ9XX0seyJzIjoib25lIiwibCI6W3sidCI6IlN2YWtvZyBqdXRyYSBzZSB1Z2FzZSBzdmUgenZpamV6ZGUuIiwiZCI6MTIwMH0seyJ0IjoiU2FtbyBqZWRuYSBvc3RhbmUuIiwiZCI6NTAwMH0seyJ0Ijoi2KPZhtiq2ZAg2YbYrNmF2KrZiiDYp9mE2YjYrdmK2K/YqSIsImQiOjc2MDAsImsiOiJhciJ9XX0seyJzIjoiZGF3biIsImwiOlt7InQiOiJNb2phIGplZG5hIGkgamVkaW5hLiIsImQiOjE1MDB9LHsidCI6IlZvbGltIHRlLCBNYXJ5YW0uIiwiZCI6NDAwMCwiayI6ImJpZyJ9LHsidCI6Itij2K3YqNmD2ZAg2YrYpyDZhdix2YrZhSIsImQiOjY0MDAsImsiOiJhciJ9LHsidCI6Ik1vamEgYnVkdcSHYSDFvmVuYSwgbW9qYSBsanViYXYgemF1dmlqZWsuIiwiZCI6OTAwMCwiayI6ImxvdyJ9LHsidCI6Itiy2YjYrNiq2Yog2KfZhNmF2LPYqtmC2KjZhNmK2KnYjCDZiNit2KjZitio2KrZiiDYr9in2KbZhdmL2Kcg2YjYo9io2K/Zi9inIiwiZCI6MTEyMDAsImsiOiJhciBsb3cifV19XX0=';
  var PULSE = '498<IQK?Sj_M@;644226?LUJB>=99:@STUNLOURHY[J45Wc`XUVX]PTNMQUK<BTZ]__`cbbecYPT;:UVXZ]QEEGIJHGHOB5=CBZ^_^YZOMSQTVRGIJLLGD9332222BI>>ITUVRZZ`KILJJHLHDJVQEHFFEWZWUISRKNUTTYR6;Yf]_g]ABAIPJFGKNFMQRNWLKHGEEGEAAED@CBA>8757>J>4FJCH]aYEJJGLKN<:JOLDBHNRRUTOFJIGEJ>4B?PMGBEHIGE69KIIGHKNKADCGLLLMMOQF>?=78MSOOMGZioonkf_MJNVenooooio]Z[`bZhhoooonnkc[WXSN765?@??CB=<;;98654443210';
  var N = 3000, HORIZON = .73;
  var calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var book = null, root = null, el = {}, sea = null, stars = null, music = null, soundOn = true;
  var state = 'shut', chapter = 0, shown = 0, lines = [], timers = [], heldBack = null, raf = 0, last = 0, clock = 0, sceneAt = 0;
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
    ours:  { t: 3.6, zen: '#030817', mid: '#081838', hor: '#1A355A', deep: '#030916', stars: .42, wave: .16, one: [.5, .065, .7, .8], vol: .95 },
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
    'attribute vec4 a; attribute float b; attribute vec3 c; uniform float uDpr, uHor, uTime, uMax, uGain; uniform mediump float uMirror; varying mediump float vB; varying mediump vec3 vC;',
    'void main() {',
    '  vec2 p = a.xy; float s = a.z, k = a.w;',
    '  if (uMirror > .5) {',
    '    float d = uHor - p.y; p.y = uHor + d * .5 + .003; float z = (p.y - uHor) / (1.0 - uHor);',
    '    p.x += sin(p.y * 95.0 + uTime * 1.9 + b * 6.0) * .007 * (.25 + z * 1.7);',
    '    s *= 1.7; k *= d < 0.0 ? 0.0 : .3 * (1.0 - z * .75);',
    '  }',
    '  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);',
    '  gl_PointSize = min(uMax, s * uDpr); vB = k * uGain; vC = c;',
    '}'
  ].join('\n');
  var STAR_FS = [
    'precision mediump float; varying float vB; varying vec3 vC; uniform float uOne, uMirror;',
    'void main() {',
    '  vec2 q = gl_PointCoord * 2.0 - 1.0; if (uMirror > .5) q.x *= 1.7; float r = dot(q, q); vec3 c; float a;',
    '  if (uOne > .5) {',
    '    float x = abs(q.x), y = abs(q.y);',
    '    a = exp(-r * 620.0) * 1.7 + exp(-r * 46.0) * .34 + exp(-r * 8.0) * .085;',
    '    a += (exp(-x * 95.0) * exp(-y * 9.0) + exp(-y * 95.0) * exp(-x * 9.0)) * .42;',
    '    a *= smoothstep(1.0, .35, r); c = vec3(1.0, .95, .84);',
    '  } else { a = exp(-r * 5.0) - .0067; c = vC; }',
    '  gl_FragColor = vec4(c * max(a, 0.0) * vB, 0.0);',
    '}'
  ].join('\n');
  function makeStars(canvas) {
    var gl = null, pr, buf, one, tint, hue;
    try {
      gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, depth: false, stencil: false });
      if (!gl) return null;
      pr = program(gl, STAR_VS, STAR_FS);
    } catch (e) { if (window.console) console.warn(e); return null; }
    gl.useProgram(pr.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);
    var A = gl.getAttribLocation(pr.p, 'a'), B = gl.getAttribLocation(pr.p, 'b'), C = gl.getAttribLocation(pr.p, 'c');
    var max = (gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE) || [1, 64])[1], dpr = 1;
    var hx = new Float32Array(N), hy = new Float32Array(N), x = new Float32Array(N), y = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N);
    var lit = new Float32Array(N), rank = new Float32Array(N), mag = new Float32Array(N), r1 = new Float32Array(N), r2 = new Float32Array(N), data = new Float32Array(N * 4), tn = new Float32Array(N), own = new Float32Array(N * 3), col = new Float32Array(N * 3), wet = 0, gain = 1;
    for (var i = 0; i < N; i++) {
      var band = i % 5 > 2, u = Math.random();
      if (band) { var g = (Math.random() + Math.random() + Math.random() - 1.5) * .3; hx[i] = u * 1.1 - .05; hy[i] = HORIZON * (.86 - u * .78) + g * .5; }
      else { hx[i] = u; hy[i] = Math.pow(Math.random(), .9) * HORIZON; }
      if (hy[i] < 0 || hy[i] > HORIZON) hy[i] = Math.random() * HORIZON;
      x[i] = hx[i]; y[i] = hy[i]; rank[i] = band ? .34 + Math.random() * .66 : Math.random();
      mag[i] = .3 + .7 * Math.pow(Math.random(), 5); r1[i] = Math.random(); r2[i] = Math.random(); tn[i] = Math.pow(Math.random(), 1.6);
      [[.7, 1], [.83, .93], [1, .8]].forEach(function (p, q) { col[i * 3 + q] = own[i * 3 + q] = p[0] + (p[1] - p[0]) * tn[i]; });
    }
    buf = gl.createBuffer(); tint = gl.createBuffer(); one = gl.createBuffer(); hue = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, hue); gl.bufferData(gl.ARRAY_BUFFER, col, gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, tint); gl.bufferData(gl.ARRAY_BUFFER, tn, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(A);
    function fit() { dpr = Math.min(window.devicePixelRatio || 1, 2); canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr); gl.viewport(0, 0, canvas.width, canvas.height); }
    function pass(mirror, single) {
      gl.uniform1f(pr.u.uMirror, mirror); gl.uniform1f(pr.u.uOne, single); gl.uniform1f(pr.u.uGain, single ? 1 : mirror ? Math.max(gain, .75) : gain);
      if (single) { gl.bindBuffer(gl.ARRAY_BUFFER, one); gl.vertexAttribPointer(A, 4, gl.FLOAT, false, 0, 0); gl.disableVertexAttribArray(B); gl.vertexAttrib1f(B, .5); gl.disableVertexAttribArray(C); gl.vertexAttrib3f(C, 1, 1, 1); gl.drawArrays(gl.POINTS, 0, 1); return; }
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.vertexAttribPointer(A, 4, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, tint); gl.enableVertexAttribArray(B); gl.vertexAttribPointer(B, 1, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, hue); gl.enableVertexAttribArray(C); gl.vertexAttribPointer(C, 3, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, N);
    }
    return {
      fit: fit, place: function () { for (var i = 0; i < N; i++) lit[i] = 0; },
      draw: function (s, t, dt, beat) {
        var W = innerWidth, H = innerHeight, wide = side(), sh = figure && SHAPES[figure], n = sh ? sh.n : 0;
        var cx = wide ? .25 : .5, cy = wide ? .36 : W > H ? .228 : .245, size = sh ? Math.min(H * (wide ? .5 : .3), W * (wide ? .4 : figure === 'name' ? .74 : .58) / sh.asp) : 0;
        if (figure === 'heart' && !calm) { var b = (t * 1.05) % 1; size *= 1 + .075 * Math.exp(-Math.pow((b - .1) / .07, 2)) + .05 * Math.exp(-Math.pow((b - .32) / .08, 2)); }
        else if (sh && !sh.c) size *= 1 + .022 * beat;
        var pic = sh && sh.c ? ours.box(sh.k) : null, dot = 0;
        if (pic) { cx = pic.x / W; cy = pic.y / H; size = pic.h; dot = pic.h * sh.step; wet = 4; }
        gain += ((pic && ours.clear ? 0 : 1) - gain) * (1 - Math.exp(-dt * (pic ? 1.9 : 9)));
        var since = t - figureAt, px = Math.max(1, Math.min(1.45, Math.min(W, H) / 620)), ox = s.one[0] + (wide ? (.25 - s.one[0]) * s.low : 0), oy = s.one[1], asp = W / H, soft = 1 - Math.exp(-dt * 2.6), quiet = (1 - s.cloud * .45) * (.8 + .35 * beat);
        for (var i = 0; i < N; i++) {
          if (s.fall > .001) { hy[i] += s.fall * (.45 + r1[i]) * dt; if (hy[i] > HORIZON) { hy[i] -= HORIZON; y[i] = hy[i]; vy[i] = 0; lit[i] = 0; } }
          var tx = hx[i], ty = hy[i], inFig = i < n;
          if (inFig) { tx = cx + sh.p[i * 2] * size / W; ty = cy + sh.p[i * 2 + 1] * size / H; }
          if (calm) { x[i] = tx; y[i] = ty; }
          else {
            var k = since < r2[i] * (pic ? .55 : .7) ? 1.2 : (pic ? 9 : 5) + 8 * r1[i], c = 2 * Math.sqrt(k) * .96;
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
          if (pic && inFig) { var near = Math.max(0, 1 - Math.sqrt((tx - x[i]) * (tx - x[i]) * asp * asp + (ty - y[i]) * (ty - y[i])) * 7), lum = sh.l[i]; data[j + 2] += (dot * (1.55 + .75 * lum) - data[j + 2]) * near; data[j + 3] += (lit[i] * (.04 + .92 * lum) * (.86 + .14 * tw) - data[j + 3]) * near; }
          if (wet > 0) for (var q = 0; q < 3; q++) { var h = i * 3 + q; col[h] += ((pic && inFig ? sh.c[h] : own[h]) - col[h]) * Math.min(1, dt * 3.2); }
        }
        if (wet > 0) { wet -= dt; gl.bindBuffer(gl.ARRAY_BUFFER, hue); gl.bufferSubData(gl.ARRAY_BUFFER, 0, col); }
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
    var d = lines[i], node = el.words.lastChild && el.words.lastChild.children[i];
    if (!node || node.classList.contains('on')) return;
    node.classList.add('on'); shown++;
    if (d.e && SHAPES[d.e]) { figure = d.e; figureAt = clock; }
    if (shown >= lines.length) timers.push(setTimeout(ready, chapter === book.chapters.length - 1 ? 2600 : 1500));
  }
  function ready() {
    if (chapter === book.chapters.length - 1) { el.end.hidden = false; requestAnimationFrame(function () { el.end.classList.add('on'); }); return; }
    el.hint.textContent = ours.waiting() ? (el.mouse ? book.ui.starClick : book.ui.star) : (el.mouse ? book.ui.click : book.ui.tap);
    root.classList.add('can-go');
  }
  function hush() {
    timers.forEach(clearTimeout); timers = []; heldBack = null; shown = 0; lines = []; root.classList.remove('can-go');
    var old = el.words.lastChild;
    if (old) { old.classList.add('gone'); setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, 900); }
  }
  function say(list, wait) {
    hush();
    var box = document.createElement('div');
    box.className = 'st-text' + (SCENES[book.chapters[chapter].s].low ? ' st-under' : '');
    lines = list; list.forEach(function (d, n) { box.appendChild(line(d, n)); });
    el.words.appendChild(box);
    list.forEach(function (d, n) {
      timers.push(setTimeout(function () { if (d.w && !released) { if (heldBack === null) heldBack = n; } else reveal(n); }, (calm ? d.d * .5 : d.d) + wait));
    });
    return box;
  }
  function go(i) {
    var c = book.chapters[i];
    if (c.p && ours.broken) { go(i + (i < chapter ? -1 : 1)); return; }
    chapter = i;
    root.dataset.scene = c.s; el.end.classList.remove('on'); el.end.hidden = true;
    el.dots.forEach(function (d, n) { d.classList.toggle('on', n <= i); });
    scene(c.s);
    if (c.p) ours.enter(c); else ours.leave();
    say(c.l, i ? 500 : 0);
    if (!c.l.length) timers.push(setTimeout(ready, 2300));
  }
  function next() {
    if (state !== 'open' || performance.now() < lock) return;
    play();
    if (shown < lines.length) {
      if (chapter === 0 && !released) return;
      timers.forEach(clearTimeout); timers = []; lock = performance.now() + 350; lines.forEach(function (d, n) { reveal(n); }); return;
    }
    if (book.chapters[chapter].p && ours.step()) return;
    if (chapter < book.chapters.length - 1) { lock = performance.now() + 700; go(chapter + 1); }
  }
  function prev() {
    if (state !== 'open' || performance.now() < lock) return;
    if (ours.open > -1) { ours.shut(); return; }
    if (chapter > 0) { lock = performance.now() + 700; go(chapter - 1); }
  }

  /* ---------- Eight stars that can be touched. The other stars gather into a picture, and the eight end up as a heart. ---------- */
  var ours = (function () {
    var KEY = 'hXO/LoYrlXchOE365p7uRu/kf/FjNjC5Mhondtc8Xzk=', pics = [], seen = [], nodes = [], heart = null, wire = null, photo = null, img = null, loading = null, on = false;
    var me = { open: -1, whole: false, broken: false, clear: false };
    /* points on a heart, starting low on the left and closing at the tip */
    var AT = [[-.62, .36], [-1, -.21], [-.62, -.68], [0, -.33], [.62, -.68], [1, -.21], [.62, .36], [0, 1]];

    me.load = function () {
      if (loading) return loading;
      loading = fetch('zvijezde.bin').then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(function (b) {
        var raw = Uint8Array.from(atob(KEY), function (c) { return c.charCodeAt(0); });
        return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12)); });
      }).then(function (b) {
        var n = new DataView(b).getUint32(0), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), at = 4 + n;
        return Promise.all(head.map(function (h, k) {
          var url = URL.createObjectURL(new Blob([new Uint8Array(b, at, h.len)], { type: 'image/webp' })), im = new Image(); at += h.len; im.src = url;
          return im.decode().then(function () { h.url = url; h.im = im; pics[k] = h; SHAPES['p' + k] = mosaic(im, h.w, h.h, k); });
        }));
      }).then(function () { if (heart) dress(); }, function (e) { if (window.console) console.warn(e); me.broken = true; });
      return loading;
    };
    /* every star gets one small tile of the picture: its place, its colour and how bright it is */
    function mosaic(im, w, h, k) {
      var asp = w / h, cols = Math.round(Math.sqrt((N - 60) * asp)), rows = Math.floor((N - 60) / cols), n = cols * rows, c = document.createElement('canvas'), i, j;
      c.width = cols * 4; c.height = rows * 4; var x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
      var d = x.getImageData(0, 0, c.width, c.height).data, order = [], p = new Float32Array(N * 2), rgb = new Float32Array(N * 3), l = new Float32Array(N);
      for (i = 0; i < n; i++) order.push(i);
      for (i = n - 1; i > 0; i--) { j = Math.random() * (i + 1) | 0; var t = order[i]; order[i] = order[j]; order[j] = t; }
      for (i = 0; i < n; i++) {
        var cell = order[i], cx = cell % cols, cy = cell / cols | 0, s = [0, 0, 0];
        for (var a = 0; a < 4; a++) for (var b = 0; b < 4; b++) { var o = ((cy * 4 + b) * c.width + cx * 4 + a) * 4; s[0] += d[o]; s[1] += d[o + 1]; s[2] += d[o + 2]; }
        var top = Math.max(s[0], s[1], s[2], 160);
        for (j = 0; j < 3; j++) rgb[i * 3 + j] = Math.pow(s[j] / top, 1.3);
        l[i] = Math.pow(top / 4080, 1.35);
        p[i * 2] = ((cx + .5 + (Math.random() - .5) * .3) / cols - .5) * asp; p[i * 2 + 1] = (cy + .5 + (Math.random() - .5) * .3) / rows - .5;
      }
      return { p: p, c: rgb, l: l, n: n, asp: asp, k: k, step: 1 / rows };
    }
    me.box = function (k) {
      var W = innerWidth, H = innerHeight, wide = side(), a = pics[k].w / pics[k].h, h = Math.min(H * (wide ? .64 : .56), Math.min(W * (wide ? .8 : .88), 680) / a);
      return { x: W * .5, y: H * (wide ? .38 : .4), w: h * a, h: h };
    };
    function put(n, x, y, w, h) { n.style.left = x + 'px'; n.style.top = y + 'px'; if (w) { n.style.width = w + 'px'; n.style.height = h + 'px'; } }
    function spot(k) {
      var W = innerWidth, H = innerHeight, r = side() ? Math.min(W * .2, H * .31) : Math.min(W * .345, H * .225);
      return { x: W * .5 + AT[k][0] * r, y: H * .37 + AT[k][1] * r * .98 };
    }
    me.fit = function () {
      if (!on) return;
      wire.setAttribute('viewBox', '0 0 ' + innerWidth + ' ' + innerHeight);
      wire.firstChild.setAttribute('d', 'M' + AT.map(function (a, k) { var p = spot(k); put(nodes[k], p.x, p.y); return p.x.toFixed(1) + ' ' + p.y.toFixed(1); }).join('L') + 'Z');
      if (me.open > -1) { var b = me.box(me.open); put(photo, b.x - b.w / 2, b.y - b.h / 2, b.w, b.h); }
    };
    function dress() {
      nodes.forEach(function (n, k) {
        var h = pics[k], m = n.querySelector('.st-medal'); if (!h || m.style.backgroundImage) return;
        var wide = 1 / h.fd, tall = wide * h.h / h.w; /* the picture's size, counted in medallions */
        var at = function (c, size) { return Math.max(0, Math.min(100, (c - .5) / (size - 1) * 100)) + '%'; };
        m.style.backgroundImage = 'url(' + h.url + ')'; m.style.backgroundSize = wide * 100 + '% ' + tall * 100 + '%';
        m.style.backgroundPosition = at(h.fx * wide, wide) + ' ' + at(h.fy * wide, tall);
      });
    }
    function make() {
      photo = document.createElement('div'); photo.className = 'st-photo'; img = new Image(); img.draggable = false; photo.appendChild(img);
      root.insertBefore(photo, root.querySelector('.st-stars'));
      heart = document.createElement('div'); heart.className = 'st-heart';
      heart.innerHTML = '<svg class="st-wire" aria-hidden="true"><path pathLength="1"/></svg>'; wire = heart.firstChild;
      AT.forEach(function (_, k) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'st-ours'; b.style.setProperty('--n', k); b.setAttribute('aria-label', book.ui.photo + ' ' + (k + 1));
        b.innerHTML = '<span class="st-spark"></span><span class="st-medal"></span>';
        b.addEventListener('click', function () { if (state === 'open' && performance.now() >= lock && me.open < 0) { play(); show(k); } });
        heart.appendChild(b); nodes.push(b);
      });
      root.insertBefore(heart, el.words); dress();
    }
    function show(k) {
      if (me.broken) return;
      if (!pics[k]) { nodes[k].classList.add('wait'); lock = performance.now() + 400; me.load().then(function () { nodes[k].classList.remove('wait'); if (on && me.open < 0 && pics[k]) show(k); }); return; }
      me.open = k; me.clear = false; lock = performance.now() + 600;
      photo.getAnimations && photo.getAnimations().forEach(function (a) { a.cancel(); });
      photo.classList.remove('clear'); img.src = pics[k].url; img.alt = book.ui.pic + ' ' + (k + 1);
      root.classList.add('with-photo'); try { root.focus({ preventScroll: true }); } catch (e) {}
      figure = 'p' + k; figureAt = clock;
      hush(); me.fit(); timers.push(setTimeout(me.hurry, calm || !stars ? 80 : 2150));
    }
    /* the stars have become the picture: now the picture itself comes through */
    me.hurry = function () { if (me.open > -1 && !me.clear) { me.clear = true; void photo.offsetWidth; photo.classList.add('clear'); timers.push(setTimeout(ready, calm ? 700 : 1900)); } };
    me.shut = function () {
      var k = me.open, b = me.box(k), p = spot(k), m = nodes[k].offsetWidth * .8; me.open = -1; me.clear = false; seen[k] = true;
      lock = performance.now() + 900; figure = null; figureAt = clock; hush();
      if (photo.animate && !calm) photo.animate([{ visibility: 'visible', opacity: 1, transform: 'none', borderRadius: '16px' }, { opacity: 1, offset: .7 }, { visibility: 'visible', opacity: 0, borderRadius: '50%', transform: 'translate(' + (p.x - b.x) + 'px,' + (p.y - b.y) + 'px) scale(' + (m / Math.min(b.w, b.h)) + ')' }], { duration: 950, easing: 'cubic-bezier(.55,0,.25,1)' });
      photo.classList.remove('clear'); root.classList.remove('with-photo');
      timers.push(setTimeout(function () { nodes[k].classList.add('seen'); }, calm ? 0 : 560));
      if (left() < 0 && !me.whole) timers.push(setTimeout(finish, 1200));
      else timers.push(setTimeout(ready, 1150));
    };
    function left() { for (var k = 0; k < AT.length; k++) if (!seen[k]) return k; return -1; }
    function finish() { if (me.whole) return; me.whole = true; nodes.forEach(function (n) { n.classList.add('seen'); }); heart.classList.add('whole'); hush(); timers.push(setTimeout(ready, calm ? 400 : 3000)); }
    me.waiting = function () { return on && me.open < 0 && !me.whole; };
    /* a tap anywhere: close the photo, open the next star, or finish the heart. False when there is nothing left to do here. */
    me.step = function () {
      if (me.broken) return false;
      if (me.open > -1) { if (me.clear) me.shut(); else { me.hurry(); lock = performance.now() + 500; } return true; }
      if (me.whole) return false;
      if (left() < 0) finish(); else show(left());
      return true;
    };
    me.enter = function () { me.load(); if (!heart) make(); on = true; nodes.forEach(function (n, k) { n.classList.toggle('seen', !!seen[k]); }); heart.classList.toggle('whole', me.whole); me.fit(); void heart.offsetWidth; heart.classList.add('on'); };
    me.leave = function () { if (!on) return; on = false; me.open = -1; me.clear = false; photo.classList.remove('clear'); root.classList.remove('with-photo'); heart.classList.remove('on'); };
    me.forget = function () { seen = []; me.whole = false; };
    return me;
  })();

  /* ---------- The room it happens in ---------- */
  var CSS = '.story{position:fixed;inset:0;z-index:100;overflow:hidden;background:#01020A;color:#fff;opacity:0;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;font-family:"Aref Ruqaa Prica","Aref Ruqaa",Georgia,serif;cursor:default;transition:opacity .95s ease;}.story,.story:focus-visible{outline:none;border-radius:0;}.story [lang]{font-family:inherit;font-weight:400;letter-spacing:0;}.story[hidden]{display:none !important;}.story.in{opacity:1;}.story canvas{position:absolute;inset:0;width:100%;height:100%;}.st-sea,.st-stars,.st-words,.st-wire{pointer-events:none;}.story::after{content:"";position:absolute;inset:0;background:#FFF6EE;opacity:0;pointer-events:none;transition:opacity 1.15s ease;}.story.white::after{opacity:1;}.st-text{position:absolute;left:0;right:0;top:8%;height:60%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:.72em;padding-inline:max(26px,6vw);text-align:center;font-size:clamp(25px,min(7.1vw,4.5vh),46px);line-height:1.26;text-shadow:0 0 22px rgba(1,4,16,.55),0 1px 3px rgba(1,4,16,.4);transition:opacity .75s ease,transform .9s ease,filter .9s ease;}.st-text.st-under{top:41%;height:31%;}[data-scene="one"] .st-text,[data-scene="dawn"] .st-text,[data-scene="three"] .st-text{text-shadow:0 0 20px rgba(8,44,92,.6),0 0 5px rgba(8,44,92,.38),0 1px 2px rgba(8,44,92,.5);}[data-scene="one"] .st-ar,[data-scene="dawn"] .st-ar{color:#fff;}[data-scene="dawn"] .st-text{top:12%;height:49%;}[data-scene="sky"] .st-text{top:31%;height:41%;}.st-text.gone{opacity:0;transform:translateY(-14px);filter:blur(5px);}.st-line{margin:0;max-width:21em;text-wrap:balance;}.st-row{display:block;text-wrap:balance;}.st-w{display:inline-block;opacity:0;transform:translateY(.42em);filter:blur(7px);transition:opacity 1.25s ease,transform 1.5s cubic-bezier(.22,1,.36,1),filter 1.25s ease;transition-delay:calc(var(--k) * 88ms);}.st-line.on .st-w{opacity:1;transform:none;filter:none;}.st-ar{font-size:1.3em;line-height:1.5;color:#CFE2F8;}.st-tag{margin-top:.5em;font-size:.66em;color:#D5E3F4;}.st-tag + .st-say{margin-top:-.62em;}.st-say{font-size:1.24em;line-height:1.2;}.st-say.st-ar{font-size:1.8em;line-height:1.3;color:#fff;}.st-big{font-size:1.44em;line-height:1.14;}.st-low{font-size:.7em;}.st-ar.st-low{margin-top:-.35em;font-size:1.02em;color:#fff;}.st-photo{position:absolute;overflow:hidden;border-radius:16px;background:#0B1530;opacity:0;visibility:hidden;pointer-events:none;box-shadow:0 0 0 1px rgba(255,238,204,.3),0 0 70px rgba(255,224,164,.26);}.st-photo img{display:block;width:100%;height:100%;object-fit:cover;}.st-photo.clear{opacity:1;visibility:visible;transition:opacity 1.5s ease;}.st-photo.clear img{animation:st-develop 1.9s ease both;}@keyframes st-develop{from{filter:brightness(1.7) blur(7px);transform:scale(1.03);}to{filter:none;transform:none;}}.st-heart{position:absolute;inset:0;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .8s ease,visibility 0s .8s;}.st-heart.on{opacity:1;visibility:visible;transition-delay:0s;}.with-photo .st-heart{opacity:0;visibility:hidden;transition:opacity .55s ease,visibility 0s .55s;}.st-wire{position:absolute;inset:0;width:100%;height:100%;}.st-wire path{fill:none;stroke:#FFE7B8;stroke-width:1.3;opacity:0;stroke-dasharray:1;stroke-dashoffset:1;}.st-heart.whole{transform:scale(1.05);transform-origin:50% 37%;transition:opacity .8s ease,visibility 0s,transform 2.6s .2s cubic-bezier(.45,0,.2,1);}.whole .st-wire path{opacity:.62;stroke-dashoffset:0;transition:stroke-dashoffset 2.4s .25s cubic-bezier(.6,0,.3,1),opacity .3s;}.st-ours{position:absolute;display:grid;place-items:center;width:clamp(54px,min(20vw,11.5vh),128px);aspect-ratio:1;margin:0;padding:0;border:0;border-radius:50%;background:none;translate:-50% -50%;cursor:pointer;pointer-events:auto;}.st-ours>span{grid-area:1 / 1;border-radius:50%;}.st-spark{position:relative;width:100%;height:100%;opacity:0;transform:scale(.2);background:radial-gradient(closest-side,#fff 0 5%,rgba(255,236,196,.75) 9%,rgba(255,222,160,.22) 28%,rgba(255,222,160,0) 70%);transition:opacity .9s ease,transform 1.1s cubic-bezier(.22,1,.36,1);}.st-spark::before,.st-spark::after{content:"";position:absolute;left:50%;top:50%;width:92%;height:2px;border-radius:2px;background:linear-gradient(90deg,rgba(255,240,210,0),#FFF4DC,rgba(255,240,210,0));translate:-50% -50%;}.st-spark::after{rotate:90deg;}.on .st-spark{opacity:1;transform:none;transition-delay:calc(var(--n) * 190ms + 700ms);}.st-medal{width:90%;aspect-ratio:1;opacity:0;transform:scale(.5);background:#13244A center / cover no-repeat;box-shadow:0 0 0 2px rgba(255,236,200,.85),0 0 26px rgba(255,220,150,.5);transition:opacity .5s ease,transform .9s cubic-bezier(.22,1,.36,1);}.seen .st-medal{opacity:1;transform:none;}.on .seen .st-spark{opacity:0;transition-delay:0s;}.wait .st-spark{animation:st-call .8s ease-in-out infinite alternate;}@media (prefers-reduced-motion:no-preference){.can-go .st-heart:not(.whole) .st-ours:not(.seen) .st-spark{animation:st-call 1.5s calc(var(--n) * 190ms) ease-in-out infinite alternate;}@keyframes st-call{from{transform:scale(.86);}to{transform:scale(1.16);}}.st-heart.whole .st-ours{animation:st-pulse 2.1s ease-in-out infinite;}@keyframes st-pulse{0%,46%,100%{scale:1;}12%{scale:1.09;}24%{scale:1;}34%{scale:1.05;}}}.st-foot{position:absolute;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom,0px));display:grid;justify-items:center;gap:14px;pointer-events:none;}.st-hint{margin:0;font:500 15px/1 Rubik,sans-serif;color:#fff;opacity:0;transition:opacity .9s ease;text-shadow:0 1px 8px rgba(1,4,16,.6);}.can-go .st-hint{opacity:.86;}.st-dots{display:flex;gap:9px;}.st-dots i{width:5px;height:5px;border-radius:50%;background:#fff;opacity:.24;transition:opacity 1.2s ease,box-shadow 1.2s ease;}.st-dots i.on{opacity:.95;box-shadow:0 0 9px 1px rgba(255,255,255,.65);}.st-end{position:absolute;left:0;right:0;bottom:calc(52px + env(safe-area-inset-bottom,0px));display:flex;flex-wrap:wrap;justify-content:center;gap:9px;padding-inline:12px;opacity:0;transition:opacity 1.4s ease;}.st-end[hidden]{display:none;}.st-end.on{opacity:1;}.st-btn{min-height:50px;padding:0 clamp(14px,4.2vw,22px);white-space:nowrap;border:0;border-radius:25px;background:#fff;color:#1C1F4A;font:500 clamp(14px,3.9vw,16px)/1.2 Rubik,sans-serif;cursor:pointer;}.st-ghost{background:rgba(9,28,62,.42);color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7);}.st-tools{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:calc(12px + env(safe-area-inset-right,0px));display:flex;gap:8px;transition:opacity .6s ease;}.st-round{display:grid;place-items:center;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:none;color:#fff;opacity:.72;cursor:pointer;transition:opacity .3s ease;}.st-round:hover{opacity:1;}.st-round svg{width:23px;height:23px;}.st-mute{opacity:0;}.off .st-mute{opacity:1;}.off .st-wav{opacity:0;}.story button:focus-visible{outline:3px solid #B7D2EE;outline-offset:3px;opacity:1;}.leaving .st-tools,.leaving .st-foot,.leaving .st-end,.leaving .st-heart,.leaving .st-photo{opacity:0;transition:opacity .4s ease;}.flat{background:linear-gradient(#03071C,#142647 72%,#02060F 72.2%);}.flat[data-scene="fear"],.flat[data-scene="held"]{background:#000206;}.flat[data-scene="three"],.flat[data-scene="one"],.flat[data-scene="dawn"]{background:linear-gradient(#123378,#3A70B4 45%,#FFD08A 72%,#123765 72.2%);}@media (min-aspect-ratio:5/4) and (max-height:559px){.st-text{top:4%;height:74%;font-size:clamp(19px,5.6vh,30px);gap:.5em;}.st-text.st-under{top:4%;height:72%;left:44%;right:4%;padding-inline:0;}.st-foot{bottom:10px;gap:9px;}.st-end{bottom:34px;}}@media (prefers-reduced-motion:reduce){.st-w{transform:none;filter:none;}}';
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
    el.hint = foot.querySelector('.st-hint'); el.mouse = !!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches); root.appendChild(foot);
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
    again.addEventListener('click', function (e) { e.stopPropagation(); play(); ours.forget(); go(0); });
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
      if (e.key === 'Tab') { var f = Array.prototype.filter.call(root.querySelectorAll('button'), function (b) { return b.offsetParent && getComputedStyle(b).visibility !== 'hidden'; }); var i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); return; }
      if (e.repeat) { if (!e.target.closest('button')) e.preventDefault(); return; }
      if (['ArrowRight', 'ArrowDown', 'PageDown'].indexOf(e.key) > -1 || ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button'))) { e.preventDefault(); next(); }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].indexOf(e.key) > -1) { e.preventDefault(); prev(); }
    });
    sea = makeSea(root.querySelector('.st-sea')); stars = makeStars(root.querySelector('.st-stars'));
    if (!sea) root.classList.add('flat');
    window.addEventListener('resize', function () { if (state !== 'shut') { if (sea) sea.fit(); if (stars) stars.fit(); ours.fit(); } });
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
    soundOn = true; volume = 0; ours.forget();
    var start = Object.assign({}, SCENES.held), at = origin();
    start.one = [at.x / innerWidth, at.y / innerHeight, Math.max(1.6, at.r / 26), 1]; start.low = 0;
    now = start; from = start; clock = 0; root.hidden = false; root.classList.remove('leaving');
    if (sea) sea.fit(); if (stars) { stars.fit(); stars.place(); }
    /* so that the phone's Back button closes the story and not the page */
    try { history.pushState({ prica: 1 }, ''); pushed = true; } catch (e) { pushed = false; }
    rest(true); void root.offsetWidth; root.classList.add('in');
    try { root.focus({ preventScroll: true }); } catch (e) {}
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
    go(0); setTimeout(ours.load, 1500);
    if (released) play();
  }
  /* The finger lifts: only now may a phone start the music. */
  function release() {
    if (state !== 'open' || released) return;
    released = true; lock = Math.max(lock, performance.now() + 600); /* lifting the finger is not yet a tap */
    play();
    if (heldBack !== null) { var i = heldBack, n = 0; heldBack = null; timers.forEach(clearTimeout); timers = []; for (; i < lines.length; i++, n++) timers.push(setTimeout(reveal, 450 + n * 2300, i)); }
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
      root.hidden = true; ours.leave(); root.classList.remove('leaving', 'white', 'can-go'); el.words.textContent = ''; rest(false); lock = 0; now = null; state = 'shut'; if (onGone) onGone();
    }, calm ? 200 : 2100);
  }
  window.Prica = { preload: preload, open: open, release: release };
})();
