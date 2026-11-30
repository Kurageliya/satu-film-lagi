/* Latar: dilukis dengan kuas berbulu di kanvas, dan versi pensilnya. Ruang dunia sama dengan tokoh. */
(function () {
  'use strict';
  const { derau, Rng, lentur, goresan } = Tinta;

  // satu sapuan kuas: banyak bulu tipis sejajar
  function sapuan(c, L, lebar, warna, o) {
    o = o || {}; const R = o.R || Math.random, n = o.bulu || 14;
    c.strokeStyle = warna; c.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const d = (i / (n - 1) - .5) * lebar + (R() - .5) * lebar * .12;
      const a = Math.floor(R() * L.length * .14), b = L.length - Math.floor(R() * L.length * .2);
      c.globalAlpha = (o.alpha || .5) * (.3 + .7 * R()); c.lineWidth = lebar / n * (.8 + R() * 1.6);
      c.beginPath();
      for (let j = a; j < b; j++) {
        const p = L[Math.max(0, j - 1)], q = L[Math.min(L.length - 1, j + 1)]; let dx = q[0] - p[0], dy = q[1] - p[1]; const m = Math.hypot(dx, dy) || 1;
        const x = L[j][0] - dy / m * d, y = L[j][1] + dx / m * d;
        j === a ? c.moveTo(x, y) : c.lineTo(x, y);
      }
      c.stroke();
    }
    c.globalAlpha = 1;
  }
  function campur(a, b, t) {
    const h = s => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)], A = h(a), B = h(b);
    return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')';
  }
  const X0 = -1900, X1 = 1900;
  const ridge = [
    x => 905 - 150 * Math.exp(-Math.pow((x + 520) / 430, 2)) - 90 * Math.exp(-Math.pow((x - 900) / 520, 2)) - 46 * derau(x * .0042, 3, 2) - 14 * derau(x * .017, 5, 3),
    x => 1010 - 80 * Math.exp(-Math.pow((x + 1150) / 420, 2)) - 64 * Math.exp(-Math.pow((x - 300) / 620, 2)) - 30 * derau(x * .006, 9, 4) - 10 * derau(x * .025, 5, 6),
    x => 1104 - 22 * derau(x * .009, 1, 8) - 12 * derau(x * .045, 4, 9),
  ];
  const balokY = x => 1296 + x * .006 + 5 * derau(x * .006, 2, 1);
  const tiang = [-760, 1010];

  // daun pakis di kanan
  const pakis = (function () {
    const R = Rng(44), f = [];
    for (let i = 0; i < 46; i++) {
      const bx = 840 + R() * 300, by = 1380, tx = 690 + R() * 600, ty = 660 + R() * 520, mx = (bx + tx) / 2 + (R() - .5) * 90, my = (by + ty) / 2 - 60 * R();
      const L = []; for (let j = 0; j <= 22; j++) { const t = j / 22; L.push([(1 - t) * (1 - t) * bx + 2 * t * (1 - t) * mx + t * t * tx, (1 - t) * (1 - t) * by + 2 * t * (1 - t) * my + t * t * ty + t * t * 40]); }
      f.push({ L, s: R() });
    }
    return f;
  })();

  function siang(c, o) {
    const R = Rng(12), y0 = o.y0, y1 = o.y1, xa = o.x0 - 60, xb = o.x1 + 60;
    // langit berkabut
    const lg = c.createLinearGradient(0, y0, 0, 1180);
    lg.addColorStop(0, '#a9b9c1'); lg.addColorStop(.45, '#c5cfd0'); lg.addColorStop(.8, '#dcdfd8'); lg.addColorStop(1, '#d5dcd8');
    c.fillStyle = lg; c.fillRect(xa, y0 - 50, xb - xa, y1 - y0 + 100);
    for (let i = 0; i < 190; i++) {
      const y = y0 - 40 + R() * (1180 - y0), x = xa + R() * (xb - xa), p = 220 + R() * 620, t = (y - y0) / (1180 - y0), L = [];
      for (let j = 0; j <= 16; j++) L.push([x + p * j / 16, y + 22 * derau((x + p * j / 16) * .003, y * .01, 4) - j * 1.4]);
      const gelap = R() < .42;
      sapuan(c, L, 46 + R() * 110, gelap ? campur('#93a7b3', '#bccacb', t) : campur('#cfd8da', '#f1efe6', t), { alpha: .1 + R() * .12, R, bulu: 12 });
    }
    // gunung
    const wg = [['#a3b4ba', '#b9c6c8'], ['#8fa4a6', '#a6b7b4'], ['#718a84', '#8da49a']];
    ridge.forEach((f, k) => {
      const dasar = [1120, 1150, 1180][k];
      const gr = c.createLinearGradient(0, dasar - [300, 190, 110][k], 0, dasar);
      gr.addColorStop(0, wg[k][0]); gr.addColorStop(.55, wg[k][0]); gr.addColorStop(1, 'rgba(213,220,216,0)');
      c.fillStyle = gr; c.beginPath(); c.moveTo(xa, dasar + 10);
      for (let x = xa; x <= xb; x += 9) c.lineTo(x, f(x) - (k === 2 ? Math.abs(derau(x * .09, 2, 3)) * 18 : 0));
      c.lineTo(xb, dasar + 10); c.fill();
      for (let i = 0; i < 130; i++) {
        const x = xa + R() * (xb - xa), y = f(x) + 8 + R() * 60, L = [], a = (R() - .5) * .6 + (f(x + 8) - f(x)) * .06;
        for (let j = 0; j <= 8; j++) L.push([x + j * 8, y + j * (5 + a * 10)]);
        sapuan(c, L, 12 + R() * 22, R() < .5 ? wg[k][1] : campur(wg[k][0].length ? wg[k][0] : '#888888', '#5f7a7c', .35), { alpha: .16, R, bulu: 7 });
      }
    });
    // pohon jauh
    for (let i = 0; i < 260; i++) { const x = xa + R() * (xb - xa), y = ridge[2](x) + 6; const h = 14 + R() * 34; sapuan(c, [[x, y + 30], [x + R() * 4, y + 12], [x + (R() - .5) * 6, y - h]], 8 + R() * 9, campur('#6d877f', '#8aa39a', R()), { alpha: .42, R, bulu: 5 }); }
    // danau
    const da = c.createLinearGradient(0, 1130, 0, 1260); da.addColorStop(0, 'rgba(200,212,211,.9)'); da.addColorStop(1, '#9fb7b8'); c.fillStyle = da; c.fillRect(xa, 1140, xb - xa, 130);
    for (let i = 0; i < 150; i++) { const x = xa + R() * (xb - xa), y = 1142 + R() * 110, p = 60 + R() * 260, L = []; for (let j = 0; j <= 8; j++) L.push([x + p * j / 8, y + derau(x * .01 + j * .3, y, 2) * 1.6]); sapuan(c, L, 3 + R() * 8, R() < .5 ? '#d8e1df' : '#86a3a6', { alpha: .3, R, bulu: 4 }); }
    // rumput seberang balok
    c.fillStyle = '#82965a'; c.beginPath(); c.moveTo(xa, y1 + 60); for (let x = xa; x <= xb; x += 12) c.lineTo(x, 1226 + 16 * derau(x * .012, 4, 7)); c.lineTo(xb, y1 + 60); c.fill();
    for (let i = 0; i < 1500; i++) { const x = xa + R() * (xb - xa), y = 1232 + R() * 120, h = 18 + R() * 44; sapuan(c, [[x, y], [x + (R() - .4) * 8, y - h * .5], [x + (R() - .35) * 20, y - h]], 5 + R() * 5, ['#8ea264', '#a2b276', '#748b50', '#b5c08a', '#667d49'][R() * 5 | 0], { alpha: .6, R, bulu: 3 }); }
    // pakis: daun halus berlapis
    pakis.forEach((f, k) => {
      const w = ['#5b7750', '#6f8b5c', '#86a06c', '#4e6847'][k % 4]; c.lineCap = 'round'; c.strokeStyle = '#55684a'; c.lineWidth = 1.8; c.globalAlpha = .6; c.beginPath(); f.L.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
      for (let j = 3; j < f.L.length; j++) for (let s = -1; s <= 1; s += 2) for (let m = 0; m < 5; m++) {
        const q = f.L[j - 1], p = f.L[j], u = R(), x = q[0] + (p[0] - q[0]) * u, y = q[1] + (p[1] - q[1]) * u, a = Math.atan2(p[1] - q[1], p[0] - q[0]) + s * (.25 + R() * .95), l = (44 - j * 1.1) * (.35 + R() * .8);
        c.globalAlpha = .28 + R() * .4; c.strokeStyle = R() < .22 ? '#a9ba86' : w; c.lineWidth = 1.1 + R() * 1.9; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * .55, y + Math.sin(a) * l * .55, x + Math.cos(a - s * .35) * l, y + Math.sin(a - s * .35) * l + 3); c.stroke();
      }
    });
    c.globalAlpha = 1;
    tanah(c, o, R, ['#6f8746', '#526b33', '#394f27', '#899f58']);
    balok(c, o, R, ['#b39a7c', '#8d7152', '#5d4732', '#3d2e21']);
  }
  function tanah(c, o, R, w) {
    const xa = o.x0 - 60, xb = o.x1 + 60, g = c.createLinearGradient(0, 1330, 0, o.y1); g.addColorStop(0, w[0]); g.addColorStop(.5, w[1]); g.addColorStop(1, w[2]);
    c.fillStyle = g; c.fillRect(xa, 1338, xb - xa, o.y1 - 1338 + 60);
    for (let i = 0; i < 1100; i++) { const x = xa + R() * (xb - xa), y = 1350 + R() * (o.y1 - 1330), h = 26 + R() * 54; sapuan(c, [[x, y], [x + (R() - .4) * 10, y - h * .5], [x + (R() - .35) * 26, y - h]], 6 + R() * 6, w[R() * 4 | 0], { alpha: .55, R, bulu: 3 }); }
  }
  function balok(c, o, R, w) {
    const xa = o.x0 - 60, xb = o.x1 + 60;
    tiang.forEach(x => {
      c.fillStyle = w[1]; c.beginPath(); c.moveTo(x - 44, 1236); c.quadraticCurveTo(x, 1222, x + 42, 1238); c.lineTo(x + 46, o.y1 + 60); c.lineTo(x - 48, o.y1 + 60); c.fill();
      for (let i = 0; i < 60; i++) { const u = x - 42 + R() * 84, y = 1240 + R() * 160; sapuan(c, [[u, y], [u + R() * 3, y + 60], [u - R() * 3, y + 130]], 4 + R() * 9, w[R() < .4 ? 0 : R() < .6 ? 2 : 3], { alpha: .35, R, bulu: 4 }); }
      Tinta.bagian(c, { garis: [[3.4, [x - 46, 1420, x - 45, 1300, x - 44, 1238, x, 1226, x + 42, 1239, x + 45, 1320, x + 46, 1430], 'rata', '#241a12'], [1.8, [x - 20, 1250, x - 18, 1320, x - 24, 1390], 'dua', '#3b2c1e'], [1.6, [x + 14, 1260, x + 18, 1330], 'dua', '#3b2c1e']] }, { tebal: 1 });
    });
    const at = [], bw = [];
    for (let x = xa; x <= xb; x += 14) { const y = balokY(x); at.push([x, y - 52 + 3 * derau(x * .02, 1, 4)]); bw.push([x, y + 50 + 3 * derau(x * .02, 6, 4)]); }
    const g = c.createLinearGradient(0, 1244, 0, 1350); g.addColorStop(0, w[0]); g.addColorStop(.34, w[1]); g.addColorStop(.78, w[2]); g.addColorStop(1, w[3]);
    c.fillStyle = g; c.beginPath(); at.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); bw.slice().reverse().forEach(p => c.lineTo(p[0], p[1])); c.fill();
    c.save(); c.clip();
    for (let i = 0; i < 420; i++) { const x = xa + R() * (xb - xa), v = R(), y = balokY(x) - 50 + v * 100, p = 80 + R() * 260, L = []; for (let j = 0; j <= 8; j++) L.push([x + p * j / 8, y + derau((x + p * j / 8) * .01, y * .05, 3) * 3]); sapuan(c, L, 4 + R() * 10, v < .35 ? (R() < .6 ? '#c9b393' : w[1]) : v > .7 ? w[3] : (R() < .5 ? w[1] : w[2]), { alpha: .34, R, bulu: 4 }); }
    c.restore();
    Tinta.bagian(c, { garis: [] }, {});
    c.fillStyle = '#241a12'; goresan(c, at, 3.4, 'rata'); goresan(c, bw, 3.8, 'rata');
    c.fillStyle = '#3b2c1e';
    for (let i = 0; i < 44; i++) { const x = xa + R() * (xb - xa), y = balokY(x) - 36 + R() * 74, p = 60 + R() * 240, L = []; for (let j = 0; j <= 10; j++) L.push([x + p * j / 10, y + derau((x + p * j / 10) * .012, y * .05, 6) * 4]); goresan(c, L, 1.8, 'dua'); }
    [[-330, 1292], [60, 1306], [1240, 1300], [-1180, 1300]].forEach(k => { for (let r = 0; r < 3; r++) { const L = []; for (let a = 0; a <= 20; a++) L.push([k[0] + Math.cos(a / 20 * 6.2) * (20 - r * 6), k[1] + Math.sin(a / 20 * 6.2) * (11 - r * 3.4)]); goresan(c, L, 1.8, 'dua'); } });
  }

  // latar dalam bentuk pensil; `maju` 0..1 untuk digambar bertahap
  function pensil(c, o) {
    const R = Rng(5), xa = o.x0 - 900, xb = o.x1 + 900, m = o.maju == null ? 1 : o.maju;
    const tahap = (a, b) => Math.max(0, Math.min(1, (m - a) / (b - a)));
    c.fillStyle = '#4a4a4e';
    ridge.forEach((f, k) => { const L = []; for (let x = xa; x <= xb; x += 10) L.push([x, f(x)]); c.globalAlpha = .6 - k * .05; goresan(c, L, 2.2, 'rata', tahap(k * .1, .35 + k * .1), k); c.globalAlpha = .25; goresan(c, L.map(p => [p[0], p[1] + 5 + derau(p[0] * .01, 1, 3) * 6]), 1.5, 'rata', tahap(k * .1, .4 + k * .1), k); });
    c.globalAlpha = .45; for (let i = 0; i < 26; i++) { const x = xa + R() * (xb - xa), y = 1150 + R() * 80, L = []; for (let j = 0; j <= 8; j++) L.push([x + j * 30, y + derau(x + j, y, 2) * 2]); goresan(c, L, 1.5, 'dua', tahap(.35, .5)); }
    const at = [], bw = []; for (let x = xa; x <= xb; x += 14) { const y = balokY(x); at.push([x, y - 52]); bw.push([x, y + 50]); }
    c.globalAlpha = .85; goresan(c, at, 2.4, 'rata', tahap(.2, .6)); goresan(c, bw, 2.6, 'rata', tahap(.25, .65));
    c.globalAlpha = .3; goresan(c, at.map(p => [p[0], p[1] + 6]), 1.4, 'rata', tahap(.25, .7));
    if (m > .5) { c.globalAlpha = .4; for (let i = 0; i < 50; i++) { const x = xa + R() * (xb - xa), y = balokY(x) - 36 + R() * 74, L = []; for (let j = 0; j <= 8; j++) L.push([x + j * 20, y + derau((x + j * 20) * .012, y * .05, 6) * 4]); goresan(c, L, 1.3, 'dua', tahap(.5, .75)); } }
    tiang.forEach(x => { c.globalAlpha = .8; goresan(c, lentur([x - 46, 1460, x - 45, 1300, x - 44, 1238, x, 1226, x + 42, 1239, x + 45, 1320, x + 46, 1470], false), 2.2, 'rata', tahap(.4, .7)); });
    c.globalAlpha = .55; pakis.forEach((f, k) => { if (k % 2) return; goresan(c, f.L, 1.6, 'keluar', tahap(.45, .8)); });
    c.globalAlpha = .34; pakis.forEach((f, k) => { if (k % 2 || m < .7) return; for (let j = 5; j < f.L.length; j += 2) for (let s = -1; s <= 1; s += 2) { const p = f.L[j], q = f.L[j - 1], a = Math.atan2(p[1] - q[1], p[0] - q[0]) + s * .75, l = 30 - j * .8; goresan(c, [[p[0], p[1]], [p[0] + Math.cos(a) * l * .5, p[1] + Math.sin(a) * l * .5], [p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l + 2]], 1.4, 'keluar', tahap(.7, .95)); } });
    c.globalAlpha = .6; const n = Math.round(260 * tahap(.4, 1));
    for (let i = 0; i < 260; i++) { const x = xa + R() * (xb - xa), y = 1380 + R() * 150, h = 60 + R() * 130, d = (R() - .4) * 60; if (i > n) continue; goresan(c, [[x, y], [x + d * .2, y - h * .4], [x + d * .55, y - h * .75], [x + d, y - h]], 1.8, 'keluar'); }
    c.globalAlpha = 1;
  }

  // rumput depan yang bergerak
  function Rumput(o) {
    const R = Rng(o.benih || 91), b = [], n = o.n || 900;
    for (let i = 0; i < n; i++) {
      const x = o.x0 + R() * (o.x1 - o.x0), d = R();
      b.push({ x, y: o.y + d * (o.dalam || 150), h: (o.tinggi || 120) * (.45 + R() * .85) * (.75 + d * .5), w: 5 + R() * 6, m: (R() - .42) * 52, k: R() * 6.28, c: Math.min(o.warna.length - 1, Math.floor(R() * o.warna.length)), d });
    }
    b.sort((p, q) => p.d - q.d);
    const lapis = []; const L = 4; for (let i = 0; i < L; i++) lapis.push(o.warna.map(() => []));
    b.forEach(q => lapis[Math.min(L - 1, Math.floor(q.d * L))][q.c].push(q));
    return function (c, t, kuat) {
      lapis.forEach(ws => ws.forEach((arr, k) => {
        c.fillStyle = o.warna[k]; c.beginPath();
        for (let i = 0; i < arr.length; i++) {
          const q = arr[i], embus = derau(q.x * .0016 - t * .55, t * .12, 3);
          const s = (Math.sin(t * 2.1 + q.k + q.x * .004) * .22 + embus * 1.25 + .22) * q.h * .34 * (kuat == null ? 1 : kuat) + q.m;
          const tx = q.x + s, ty = q.y - q.h + Math.abs(s) * .16, mx = q.x + s * .24, my = q.y - q.h * .56;
          c.moveTo(q.x - q.w * .5, q.y); c.quadraticCurveTo(mx - q.w * .42, my, tx, ty); c.quadraticCurveTo(mx + q.w * .42, my, q.x + q.w * .5, q.y);
        }
        c.fill();
      }));
    };
  }
  // gumpalan kabut lembut
  function kabut(warna) {
    const k = document.createElement('canvas'); k.width = 512; k.height = 160; const c = k.getContext('2d'), R = Rng(3);
    for (let i = 0; i < 150; i++) { const r = 20 + R() * 46, x = 70 + R() * 372, y = 80 + (R() - .5) * 2 * (74 - r), g = c.createRadialGradient(x, y, 0, x, y, r);[[0, '.05'], [.4, '.034'], [.7, '.012'], [1, '0']].forEach(q => g.addColorStop(q[0], warna.replace('A', q[1]))); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
    return k;
  }
  window.Latar = { siang, pensil, Rumput, kabut, sapuan, tanah, balok, balokY, ridge, campur };
})();
