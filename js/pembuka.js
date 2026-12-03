/* Pembuka: kertas genga kosong, digambar pensil, lalu dicat.
   Di luar bingkai kamera tetap pensil. Kursor = meja lampu, menerawang ke garis di bawah cat. */
(function () {
  'use strict';
  const KERTAS = '#fbfaf6', TENANG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.getElementById('pembuka'); if (!cv) return;
  const c = cv.getContext('2d');
  const buat = (w, h) => { const k = document.createElement('canvas'); k.width = Math.max(1, Math.ceil(w)); k.height = Math.max(1, Math.ceil(h)); return k; };
  const jepit = (v, a, b) => Math.max(a, Math.min(b, v));
  const J = DATA.judul.map((t, i) => Huruf.susun(t, 19, 5 + i * 13));
  const rumput = Latar.Rumput({ x0: -1500, x1: 1500, y: 1432, dalam: 150, tinggi: 122, n: innerWidth < 760 ? 620 : 1250, warna: ['#4f6c33', '#627f3c', '#7a954a', '#9aae65', '#3f5729', '#879f53'] });
  const halimun = Latar.kabut('rgba(236,238,232,A)');

  let W, H, D, F, S, OX, OY, sempit, lukisan, garisLatar, tokohWarna, tokohGaris, sementara, topeng, sapu = 0, siap = false;
  const ptr = { x: 0, y: 0, ada: false, r: 0 };
  let mulai = 0, tampak = true, tikTerakhir = -1, tikTokoh = -1, kedipSampai = 0, kedipLagi = 2, lx = 0, ly = 0;

  function ukur() {
    const kotak = cv.parentElement.getBoundingClientRect();
    W = kotak.width; H = kotak.height; D = Math.min(W < 760 ? 2 : 1.5, devicePixelRatio || 1); sempit = W < 760;
    cv.width = W * D; cv.height = H * D;
    F = { x: 0, y: 0, w: W, h: H }; // gambar memenuhi kartu, sudutnya dibulatkan CSS
    const tinggi = sempit ? 1300 : 1200; S = F.h / tinggi;
    OY = sempit ? 150 : 262; OX = 430 - (sempit ? .5 : .6) * F.w / S;
  }
  const dunia = () => ({ x0: OX, x1: OX + F.w / S, y0: OY, y1: OY + F.h / S });
  // pasang matriks dunia pada kanvas; asal = pojok kertas (bukan bingkai)
  function keDunia(k) { const s = S * D; k.setTransform(s, 0, 0, s, (F.x - OX * S) * D, (F.y - OY * S) * D); }

  function siapkan() {
    lukisan = buat(F.w * D, F.h * D); const l = lukisan.getContext('2d'); l.setTransform(S * D, 0, 0, S * D, -OX * S * D, -OY * S * D); Latar.siang(l, dunia());
    // serat kertas lukisan
    l.setTransform(1, 0, 0, 1, 0, 0); l.globalCompositeOperation = 'overlay'; l.globalAlpha = .5; l.fillStyle = l.createPattern(serat(), 'repeat'); l.fillRect(0, 0, lukisan.width, lukisan.height);
    garisLatar = buat(cv.width, cv.height); const g = garisLatar.getContext('2d'); keDunia(g); Latar.pensil(g, dunia()); const q = dunia(); g.save(); g.beginPath(); g.rect(q.x0, q.y0, q.x1 - q.x0, q.y1 - q.y0); g.clip(); catatan(g); g.restore();
    tokohWarna = buat(cv.width, cv.height); tokohGaris = buat(cv.width, cv.height); sementara = buat(cv.width, cv.height);
    topeng = buat(cv.width / 3, cv.height / 3); sapu = 0; tikTokoh = -1;
  }
  let seratK;
  function serat() {
    if (seratK) return seratK; seratK = buat(256, 256); const k = seratK.getContext('2d'), d = k.createImageData(256, 256), R = Tinta.Rng(8);
    for (let i = 0; i < 65536; i++) { const x = i & 255, y = i >> 8, v = 128 + (R() - .5) * 34 + Tinta.derau(x * .12, y * .12, 5) * 13 + Tinta.derau(x * .5, y * .08, 7) * 12; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
    k.putImageData(d, 0, 0); return seratK;
  }
  function tulisPensil(g, t, x, y, uk, warna, putar) { g.save(); g.translate(x, y); g.rotate(putar || 0); g.font = '600 ' + uk + 'px Klee'; g.fillStyle = warna; g.globalAlpha = .9; t.split('\n').forEach((b, i) => g.fillText(b, 0, i * uk * 1.18)); g.restore(); }
  function panah(g, p, warna) { g.fillStyle = warna; g.globalAlpha = .85; const L = Tinta.lentur(p, false); Tinta.goresan(g, L, 3, 'rata'); const a = L[L.length - 1], b = L[L.length - 7] || L[0], r = Math.atan2(a[1] - b[1], a[0] - b[0]);[-.5, .5].forEach(s => Tinta.goresan(g, [[a[0], a[1]], [a[0] - Math.cos(r + s) * 12, a[1] - Math.sin(r + s) * 12], [a[0] - Math.cos(r + s) * 24, a[1] - Math.sin(r + s) * 24]], 3, 'keluar')); g.globalAlpha = 1; }
  // catatan sutradara animasi, cuma kelihatan di lapisan pensil
  function catatan(g) {
    const M = '#d8432c', B = '#4f8fc4';
    if (sempit) { tulisPensil(g, 'senyum dikit,\njangan cemberut', -210, 520, 38, M, -.05); panah(g, [50, 566, 200, 600, 400, 594], M); } else { tulisPensil(g, 'senyum dikit,\njangan cemberut', 690, 500, 38, M, -.05); panah(g, [700, 552, 620, 590, 520, 600], M); }
    if (!sempit) tulisPensil(g, 'angin dari kiri', 700, 1000, 32, B, .03); if (!sempit) panah(g, [702, 1020, 800, 1030, 900, 1018], B);
    tulisPensil(g, 'kabut tebal\nsampai danau', sempit ? -170 : -1010, sempit ? 1010 : 1150, 34, B, -.04);
    tulisPensil(g, 'botolnya jangan ilang', -60, 1440, 32, M, -.03); panah(g, [150, 1412, 210, 1392, 262, 1368], M);
    if (!sempit) { tulisPensil(g, 'gelangnya jangan lupa', 640, 1196, 32, M, -.02); panah(g, [640, 1206, 590, 1230, 552, 1262], M); }
    // tangga jarak gerak kepala
    g.fillStyle = '#3b3b3e'; g.globalAlpha = .8; Tinta.goresan(g, [[92, 470], [92, 560], [92, 660]], 2.4, 'rata');[470, 500, 516, 528, 556, 600, 660].forEach((y, i) => Tinta.goresan(g, [[i % 6 ? 80 : 70, y], [92, y], [i % 6 ? 104 : 114, y]], 2.4, 'rata')); g.globalAlpha = 1;
    tulisPensil(g, '1', 120, 478, 26, '#3b3b3e', 0); tulisPensil(g, '7', 120, 668, 26, '#3b3b3e', 0);
  }

  // gelang di pergelangan kanan: manik putih, diselingi manik film yang sudah tamat
  const bundar = (x, y, r) => { const p = []; for (let i = 0; i < 9; i++) p.push(x + Math.cos(i / 9 * 6.2832) * r, y + Math.sin(i / 9 * 6.2832) * r); return p; };
  function gelang(k, o) {
    const film = Isi.manik().filter(m => m.penuh).map(m => m.f.manik[0]), L = Tinta.lentur([472, 1241, 492, 1255, 512, 1270, 530, 1284, 541, 1295], false), n = 7;
    for (let i = 0; i < n; i++) { const q = L[Math.round(i / (n - 1) * (L.length - 1))], p = bundar(q[0], q[1], 9.4), w = i % 2 ? film[(i - 1) / 2] || '#f6f0e2' : '#f6f0e2'; Tinta.bagian(k, { isi: [w, p], bayang: [['#00000030', bundar(q[0] + 3.4, q[1] + 3.6, 8)]], garis: [[2.4, [...p, p[0], p[1]], 'rata', '#2a1a14']] }, o); }
  }
  function gambarTokoh(k, mode, t, g, datar) {
    k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, k.canvas.width, k.canvas.height); keDunia(k);
    const napas = Math.sin(t * 1.5) * 1.5, o = { mode, g, amp: mode === 'genga' ? 2.2 : .9, kertas: KERTAS, datar, tebal: sempit ? .84 : .72 };
    k.save(); k.translate(0, napas * .55); Tokoh.badan.forEach(b => Tinta.bagian(k, b, o)); k.restore();
    Tokoh.tangan.forEach(b => Tinta.bagian(k, b, o)); gelang(k, o);
    k.save(); k.translate(Tokoh.poros[0], Tokoh.poros[1] + napas); k.rotate(Math.sin(t * .8) * .011); k.translate(-Tokoh.poros[0], -Tokoh.poros[1]);
    Tokoh.kepala(k, 'senyum', { ...o, kedip: t < kedipSampai, angin: Tinta.derau(t * .9, 1, 4) * 1.3 + .7, lx, ly }); k.restore();
    if (mode === 'warna' && !datar) { // cahaya langit dari kiri atas, teduh dari kanan bawah
      k.globalCompositeOperation = 'source-atop'; const a = k.createLinearGradient(150, 420, 700, 1300); a.addColorStop(0, 'rgba(255,244,222,.09)'); a.addColorStop(.45, 'rgba(255,246,226,0)'); a.addColorStop(.6, 'rgba(38,54,96,0)'); a.addColorStop(1, 'rgba(38,54,96,.2)'); k.fillStyle = a; k.fillRect(0, 250, 900, 1500); k.globalCompositeOperation = 'source-over';
    }
  }
  function warnaPenuh(k, t) {
    k.save(); k.setTransform(D, 0, 0, D, 0, 0); k.beginPath(); k.rect(F.x, F.y, F.w, F.h); k.clip();
    k.drawImage(lukisan, F.x, F.y, F.w, F.h);
    const hw = F.w * .9, hh = F.h * .34;
    [[.16, .52, .011, .95], [.6, .6, -.008, .8], [.35, .68, .014, .7]].forEach((q, i) => { const p = (((q[0] + t * q[2]) % 1.6) + 1.6) % 1.6 - .5; k.globalAlpha = q[3]; k.drawImage(halimun, F.x + p * F.w - hw * .2, F.y + q[1] * F.h - hh / 2, hw, hh); });
    k.globalAlpha = 1; k.setTransform(1, 0, 0, 1, 0, 0);
    k.drawImage(tokohWarna, 0, 0);
    keDunia(k); rumput(k, t);
    k.setTransform(D, 0, 0, D, 0, 0); k.globalAlpha = .55; const p9 = ((t * .009) % 1.5) - .4; k.drawImage(halimun, F.x + p9 * F.w, F.y + F.h * .62, F.w * .8, F.h * .3); k.globalAlpha = 1;
    k.restore();
  }
  function bingkai(k, T) {
    const p = jepit(T / .5, 0, 1); k.setTransform(D, 0, 0, D, 0, 0); k.strokeStyle = '#3b3b3e'; k.lineWidth = 1.2;
    k.strokeRect(F.x, F.y, F.w * p, F.h);
    if (p < 1) return; k.strokeStyle = '#d8432c'; k.globalAlpha = .75; k.lineWidth = 1;
    const u = 13;[[F.x, F.y, -1, -1], [F.x + F.w, F.y, 1, -1], [F.x, F.y + F.h, -1, 1], [F.x + F.w, F.y + F.h, 1, 1]].forEach(q => { k.beginPath(); k.moveTo(q[0] + q[2] * 5, q[1]); k.lineTo(q[0] + q[2] * (5 + u), q[1]); k.moveTo(q[0], q[1] + q[3] * 5); k.lineTo(q[0], q[1] + q[3] * (5 + u)); k.stroke(); });
    const mx = F.x + F.w / 2, my = F.y + F.h / 2; k.beginPath(); k.moveTo(mx, F.y - 18); k.lineTo(mx, F.y - 5); k.moveTo(mx, F.y + F.h + 5); k.lineTo(mx, F.y + F.h + 18); k.moveTo(F.x - 16, my); k.lineTo(F.x - 5, my); k.moveTo(F.x + F.w + 5, my); k.lineTo(F.x + F.w + 16, my); k.stroke(); k.globalAlpha = 1;
  }
  let judulK = null;
  function judul(k, maju, g) { // digambar di kanvas sendiri supaya goresan keringnya tidak melubangi lukisan
    if (maju <= 0) return;
    const th = sempit ? F.w * .142 : Math.min(F.h * .188, F.w * .09), s = th / 150, x = F.x + (sempit ? 20 : F.w * .055), y = F.y + (sempit ? 22 : F.h * .1);
    if (!judulK || judulK.s !== s * D) { judulK = buat((Math.max(...J.map(q => q.lebar)) + 60) * s * D, 600 * s * D); judulK.s = s * D; judulK.beku = []; }
    const beres = maju >= 1; let q = judulK;
    if (beres && judulK.beku[g]) q = judulK.beku[g];
    else {
      if (beres) q = judulK.beku[g] = buat(judulK.width, judulK.height);
      const a = q.getContext('2d'); a.setTransform(1, 0, 0, 1, 0, 0); a.clearRect(0, 0, q.width, q.height);
      J.forEach((b, i) => { a.setTransform(s * D, 0, 0, s * D, (24 + [0, 10, 2][i]) * s * D, (22 + i * 178) * s * D); Huruf.tulis(a, b, { warna: '#c8341f', tebal: 27, g, amp: 1.5, kering: true, maju: jepit(maju * 3 - i, 0, 1) }); });
    }
    k.setTransform(1, 0, 0, 1, 0, 0); k.drawImage(q, (x - 24 * s) * D, (y - 22 * s) * D);
  }
  function lampu(k, t, g) { // bentuk terawang, tepi goyang
    if (ptr.r < 2) return; k.save(); k.setTransform(D, 0, 0, D, 0, 0); k.beginPath();
    for (let i = 0; i <= 48; i++) { const a = i / 48 * 6.2832, r = ptr.r * (1 + .07 * Tinta.derau(Math.cos(a) * 2 + g * 4, Math.sin(a) * 2, 6)); const x = ptr.x + Math.cos(a) * r, y = ptr.y + Math.sin(a) * r; i ? k.lineTo(x, y) : k.moveTo(x, y); }
    k.clip(); k.fillStyle = KERTAS; k.fillRect(0, 0, W, H); k.setTransform(1, 0, 0, 1, 0, 0); k.drawImage(garisLatar, 0, 0); k.drawImage(tokohGaris, 0, 0); k.restore();
  }
  function sapukan(p) { // topeng cat yang menyapu dari kiri ke kanan
    const k = topeng.getContext('2d'), n = 44, q = topeng.width / W; k.setTransform(q, 0, 0, q, 0, 0);
    const R = Tinta.Rng(77 + sapu);
    while (sapu < p * n) {
      const i = sapu++, kol = i / n, x = F.x - 60 + kol * (F.w + 60), y0 = F.y - 40, L = [], balik = i % 2;
      for (let j = 0; j <= 14; j++) { const v = balik ? 1 - j / 14 : j / 14; L.push([x + v * 90 + Tinta.derau(j * .4, i, 3) * 34, y0 + v * (F.h + 80)]); }
      Latar.sapuan(k, L, F.w / n * 3.4, '#fff', { alpha: 1.6, bulu: 16, R });
    }
    if (p >= 1) { k.globalAlpha = 1; k.fillStyle = '#fff'; k.fillRect(0, 0, W, H); }
  }

  function bingkaiGambar(ms) {
    if (tampak) requestAnimationFrame(bingkaiGambar); else { siap = false; return; }
    const now = ms / 1000; if (!mulai) mulai = now; const T = TENANG ? 99 : now - mulai, t = now;
    const tik = Math.floor(now * 12.5); if (tik === tikTerakhir) return; tikTerakhir = tik;
    const tt = Math.floor(tik / 2), g = Math.floor(tik / 2) % 3;
    // mata mengikuti kursor
    if (ptr.ada) { const wx = OX + (ptr.x - F.x) / S, wy = OY + (ptr.y - F.y) / S; lx += (jepit((wx - 470) / 160, -4, 4) - lx) * .35; ly += (jepit((wy - 510) / 180, -2, 2) - ly) * .35; } else { lx *= .8; ly *= .8; }
    if (t > kedipLagi) { kedipSampai = t + .17; kedipLagi = t + 2.4 + Math.random() * 3; }
    const p1 = jepit(T / 1.9, 0, 1), p2 = jepit((T - 1.8) / 1.35, 0, 1), p3 = jepit((T - 2.7) / 1.1, 0, 1);
    ptr.r += ((ptr.ada && p2 >= 1 ? (sempit ? 84 : 132) : 0) - ptr.r) * .4;
    const perluGaris = p2 < 1 || tikTokoh < 0 || ptr.r > 2 || tt % 8 === 0;
    if (tt !== tikTokoh) { tikTokoh = tt; if (p2 > 0) gambarTokoh(tokohWarna.getContext('2d'), 'warna', t, g, T < 2.7 && !TENANG); if (perluGaris) gambarTokoh(tokohGaris.getContext('2d'), 'genga', t, g); }

    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
    if (p1 < 1) { // masih digambar
      keDunia(c); Latar.pensil(c, { ...dunia(), maju: p1 });
      c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.setTransform(D, 0, 0, D, 0, 0);
      // tokoh muncul dari atas ke bawah mengikuti tangan
      const h = jepit((p1 - .12) / .8, 0, 1) * F.h * 1.1; c.beginPath(); c.moveTo(F.x, F.y); c.lineTo(F.x + F.w, F.y);
      for (let i = 10; i >= 0; i--) c.lineTo(F.x + F.w * i / 10, F.y + h + Tinta.derau(i * 1.7, tik * .7, 2) * 26); c.closePath(); c.clip();
      c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(tokohGaris, 0, 0); c.restore();
    } else { c.globalAlpha = .82; c.drawImage(garisLatar, 0, 0); c.globalAlpha = 1; c.drawImage(tokohGaris, 0, 0); }
    if (p2 > 0) {
      if (p2 < 1) { sapukan(p2); const k = sementara.getContext('2d'); k.globalCompositeOperation = 'source-over'; k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, sementara.width, sementara.height); warnaPenuh(k, t); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'destination-in'; k.drawImage(topeng, 0, 0, sementara.width, sementara.height); c.drawImage(sementara, 0, 0); }
      else warnaPenuh(c, t);
    }

    lampu(c, t, g);

    c.setTransform(1, 0, 0, 1, 0, 0);
    if (p3 > 0) document.documentElement.classList.add('sudah-dicat');
    if (TENANG) tampak = false;
  }
  function mulaiGambar() { if (siap) return; siap = true; tikTerakhir = -1; requestAnimationFrame(bingkaiGambar); }

  const induk = cv.parentElement;
  induk.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.ada = ptr.x > F.x && ptr.x < F.x + F.w && ptr.y > F.y && ptr.y < F.y + F.h; });
  induk.addEventListener('pointerleave', () => { ptr.ada = false; });
  induk.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; const r = cv.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.ada = true; clearTimeout(ptr.j); ptr.j = setTimeout(() => { ptr.ada = false; }, 1800); });

  let antre, lebarLama;
  addEventListener('resize', () => { if (innerWidth === lebarLama) return; clearTimeout(antre); antre = setTimeout(() => { lebarLama = innerWidth; ukur(); siapkan(); if (mulai) mulai = -99; tampak = true; mulaiGambar(); }, 160); });
  (document.fonts ? document.fonts.load('600 30px Klee') : Promise.resolve()).catch(() => { }).then(() => {
    lebarLama = innerWidth; ukur(); siapkan(); mulaiGambar();
    if (!TENANG) new IntersectionObserver(e => { tampak = e[e.length - 1].intersectionRatio > .12; if (tampak) mulaiGambar(); }, { threshold: [0, .12, .2] }).observe(cv);
  });
})();
// cap "SATU FILM LAGI" di kartu kuning
(function () { const cv = document.getElementById('cap'); if (cv) (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => Huruf.cap(cv, ['SATU FILM', 'LAGI'])); })();
