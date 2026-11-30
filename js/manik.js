/* Manik dan benang. Tiap film yang tamat jadi satu manik; titipan masih garis pensil. */
(function () {
  'use strict';
  const TENANG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const buat = (w, h) => { const k = document.createElement('canvas'); k.width = Math.max(1, Math.ceil(w)); k.height = Math.max(1, Math.ceil(h)); return k; };
  const gelap = (w, t) => Latar.campur(w, '#1c1420', t), terang = (w, t) => Latar.campur(w, '#ffffff', t);
  const bulat = (r, n, g, b) => { const p = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2 + .6; const q = r * (1 + .035 * Tinta.derau(Math.cos(a) * 1.4 + (b || 0), Math.sin(a) * 1.4, 3 + g)); p.push([Math.cos(a) * q, Math.sin(a) * q]); } return p; };

  // ---------- corak, digambar dalam lingkaran jari-jari 1 ----------
  const corak = {
    tartan(c, w) { c.fillStyle = gelap(w, .55); c.globalAlpha = .75; c.fillRect(-1, -.62, 2, .3); c.fillRect(-1, .2, 2, .3); c.fillRect(-.62, -1, .3, 2); c.fillRect(.2, -1, .3, 2); c.globalAlpha = .95; c.fillStyle = '#f3e7cf'; c.fillRect(-1, -.18, 2, .07); c.fillRect(-.17, -1, .07, 2); c.fillRect(-1, .72, 2, .06); c.fillRect(.72, -1, .06, 2); },
    empat(c, w) { c.fillStyle = '#fbf8ee'; [-.82, -.4, .02, .44].forEach(y => c.fillRect(-.46, y, .92, .34)); c.fillStyle = gelap(w, .7);[[-.2, -.66, .13], [.1, -.22, .13], [-.12, .2, .13], [.16, .62, .13]].forEach(q => { c.beginPath(); c.arc(q[0], q[1], q[2], 0, 7); c.fill(); }); },
    titik(c, w) { c.fillStyle = terang(w, .72);[[-.5, -.46], [.2, -.62], [.62, -.06], [-.06, .02], [-.66, .28], [.24, .6], [-.28, .7], [.74, .56], [-.82, -.14]].forEach(q => { c.beginPath(); c.arc(q[0], q[1], .16, 0, 7); c.fill(); }); },
    ombak(c, w) { c.strokeStyle = terang(w, .75); c.lineWidth = .13; c.lineCap = 'round'; [-.56, -.1, .36, .8].forEach((y, k) => { c.beginPath(); for (let x = -1; x <= 1.01; x += .1) c.lineTo(x, y + Math.sin(x * 5 + k) * .1); c.stroke(); }); },
    belang(c, w) { c.fillStyle = gelap(w, .6); for (let i = -3; i < 4; i++) { c.beginPath(); c.moveTo(i * .5 - .5, 1); c.lineTo(i * .5 - .26, 1); c.lineTo(i * .5 + .5, -1); c.lineTo(i * .5 + .26, -1); c.fill(); } },
    silang(c, w) { c.strokeStyle = gelap(w, .72); c.lineWidth = .14; c.lineCap = 'round'; c.lineJoin = 'round'; [-1, 1].forEach(s => { c.beginPath(); c.moveTo(s * .62, -.32); c.lineTo(s * .24, -.1); c.lineTo(s * .62, .12); c.stroke(); }); c.beginPath(); c.arc(0, .42, .14, 0, 7); c.stroke(); },
    surya(c, w) { c.fillStyle = '#fbf0cf'; c.beginPath(); c.arc(0, .34, .42, Math.PI, 0); c.fill(); c.strokeStyle = '#fbf0cf'; c.lineWidth = .1; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const a = Math.PI + (i + .5) * Math.PI / 5; c.beginPath(); c.moveTo(Math.cos(a) * .56, .34 + Math.sin(a) * .56); c.lineTo(Math.cos(a) * .86, .34 + Math.sin(a) * .86); c.stroke(); } c.fillStyle = gelap(w, .3); c.fillRect(-1, .34, 2, .1); c.fillRect(-1, .6, 2, .08); },
  };
  // manik film
  function gambarManik(c, warna, pola, r, penuh, g, b) {
    g = g || 0; c.save(); const L = bulat(r, 34, g, b);
    if (!penuh) {
      c.fillStyle = '#fffefb'; Tinta.jalur(c, L); c.fill(); c.save(); Tinta.jalur(c, L); c.clip();
      c.save(); c.globalAlpha = .5; c.fillStyle = '#e4e4e2'; c.fillRect(-r, -r, r * 2, r * 2); c.scale(r, r); (corak[pola] || corak.titik)(c, '#a2a2a6'); c.restore();
      c.strokeStyle = '#6b6b70'; c.globalAlpha = .5; c.lineWidth = Math.max(.7, r * .04); for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(r * (i * .17 + .1), r * 1.1); c.lineTo(r * (i * .17 + .52), r * .36); c.stroke(); }
      c.restore(); c.fillStyle = '#4a4a4f'; Tinta.goresan(c, L, Math.max(1.3, r * .085), 'rata', 1, g); c.globalAlpha = .4; Tinta.goresan(c, bulat(r * 1.05, 34, g + 5, b), Math.max(.8, r * .045), 'dua', 1, g);
      c.restore(); return;
    }
    c.fillStyle = warna; Tinta.jalur(c, L); c.fill(); c.save(); Tinta.jalur(c, L); c.clip();
    c.save(); c.scale(r, r); c.rotate(((b || 0) % 5 - 2) * .12); (corak[pola] || corak.titik)(c, warna); c.restore();
    c.globalCompositeOperation = 'multiply'; c.fillStyle = gelap(warna, .42); c.globalAlpha = .5; c.beginPath(); c.arc(0, 0, r * 1.2, 0, 7); c.arc(-r * .26, -r * .3, r * 1.02, 0, 7, true); c.fill();
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = .92; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-r * .42, -r * .5, r * .25, r * .13, -.7, 0, 7); c.fill(); c.beginPath(); c.arc(-r * .1, -r * .68, r * .06, 0, 7); c.fill();
    c.restore(); c.globalAlpha = 1; c.fillStyle = gelap(warna, .78); Tinta.goresan(c, L, Math.max(1.5, r * .1), 'rata', 1, g); c.restore();
  }
  // manik huruf: kubus putih, seperti di gelang persahabatan
  function gambarHuruf(c, h, r, g, b) {
    g = g || 0; const R = Tinta.Rng(b * 17 + 3), q = r * .94, k = r * .26;
    c.save(); c.rotate((R() - .5) * .09);
    const kotak = () => { c.beginPath(); const s = r * .24; c.moveTo(-q + s, -q); c.lineTo(q - s, -q); c.quadraticCurveTo(q, -q, q, -q + s); c.lineTo(q, q - s); c.quadraticCurveTo(q, q, q - s, q); c.lineTo(-q + s, q); c.quadraticCurveTo(-q, q, -q, q - s); c.lineTo(-q, -q + s); c.quadraticCurveTo(-q, -q, -q + s, -q); c.closePath(); };
    c.save(); c.translate(k * .5, k * .55); kotak(); c.fillStyle = '#b9ad96'; c.fill(); c.lineWidth = Math.max(1.4, r * .09); c.strokeStyle = '#2a2420'; c.lineJoin = 'round'; c.stroke(); c.restore();
    kotak(); c.fillStyle = '#fbf7ec'; c.fill(); c.lineWidth = Math.max(1.4, r * .09); c.strokeStyle = '#2a2420'; c.lineJoin = 'round'; c.stroke();
    c.save(); kotak(); c.clip(); c.fillStyle = '#e6dcc6'; c.beginPath(); c.moveTo(q, -q * .3); c.quadraticCurveTo(q * .7, q * .7, -q * .4, q); c.lineTo(q, q); c.fill(); c.restore();
    const S = Huruf.susun(h, 0, b + 41), s = r * 1.16 / 150; c.translate(-S.lebar * s / 2, -75 * s); c.scale(s, s); Huruf.tulis(c, S, { warna: '#26262a', tebal: 27, g, amp: 2 });
    c.restore();
  }
  // gambar kecil siap tempel; tiga pose supaya garisnya ikut hidup
  const stok = {};
  function sprite(m, r, d) {
    const kunci = [m.huruf || m.f.id, m.penuh, r, d].join('|'); if (stok[kunci]) return stok[kunci];
    const u = r * 2.7; return stok[kunci] = [0, 1, 2].map(g => { const k = buat(u * d, u * d), c = k.getContext('2d'); c.setTransform(d, 0, 0, d, u * d / 2, u * d / 2); if (m.huruf) gambarHuruf(c, m.huruf, r, g, m.no); else gambarManik(c, m.f.manik[0], m.f.manik[1], r, m.penuh, g, Isi.acakDari(m.f.id) % 97); k.u = u; return k; });
  }

  // ---------- benang: rantai titik, jatuh karena berat ----------
  function Tali(cv, o) {
    const c = cv.getContext('2d'); let W, H, d, T = [], isi = [], tampak = false, siap = false, pegang = null, lalu = null, akhir = 0, diam = 0, sorot = -1;
    const label = o.label;
    function susun(guncang) {
      W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return; d = Math.min(2, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; c.imageSmoothingQuality = 'high';
      isi = o.isi(); const r = o.r(W, isi.length), p = o.ujung(W, H), lama = T; T = [];
      const sela = r * (o.sela || .34), inti = isi.reduce(a => a + r * 2 + sela, 0);
      const jarak = p[1] ? Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) : 0, panjang = p[1] ? Math.max(inti + 60, jarak * (o.kendur || 1.16)) : inti + o.ekor(H);
      const tepi = p[1] ? (panjang - inti) / 2 : panjang - inti, nt = Math.max(2, Math.round(tepi / 22));
      const tambah = (l, m) => T.push({ l, m, r: m ? r : 0 });
      for (let i = 0; i <= nt; i++) tambah(i ? tepi / nt : 0, null);
      isi.forEach((m, i) => { T.push({ l: i ? r * 2 + sela : r, m, r }); });
      if (p[1]) for (let i = 0; i <= nt; i++) tambah(i ? tepi / nt : r, null);
      const n = T.length; T.forEach((q, i) => {
        const a = lama.find(x => x.m && q.m && x.m.kunci === q.m.kunci), u = i / (n - 1);
        if (a && !guncang) { q.x = a.x; q.y = a.y; } else if (p[1]) { q.x = p[0][0] + (p[1][0] - p[0][0]) * u; q.y = p[0][1] + (p[1][1] - p[0][1]) * u + Math.sin(u * Math.PI) * 30; } else { q.x = p[0][0] + i * 2; q.y = p[0][1] + i * 6; }
        q.px = q.x; q.py = q.y; q.berat = q.m ? 1 : .35;
      });
      T[0].kaku = p[0]; if (p[1]) T[n - 1].kaku = p[1]; diam = 0;
      if (TENANG || o.langsung) for (let i = 0; i < 900; i++) langkah(.5);
    }
    function langkah(k) {
      const n = T.length, gr = .62;
      for (const q of T) { if (q.kaku) { q.x = q.kaku[0]; q.y = q.kaku[1]; continue; } if (q === pegang) continue; const vx = (q.x - q.px) * .986, vy = (q.y - q.py) * .986; q.px = q.x; q.py = q.y; q.x += vx; q.y += vy + gr * (.55 + q.berat * .45) * k; }
      for (let it = 0; it < 26; it++) for (let i = 1; i < n; i++) {
        const a = T[i - 1], b = T[i], dx = b.x - a.x, dy = b.y - a.y, j = Math.hypot(dx, dy) || 1e-4, s = (j - b.l) / j; if (!b.l) { if (!a.kaku) { a.x = b.x; a.y = b.y; } else { b.x = a.x; b.y = a.y; } continue; }
        const ka = a.kaku || a === pegang ? 0 : 1 / a.berat, kb = b.kaku || b === pegang ? 0 : 1 / b.berat, kk = ka + kb; if (!kk) continue;
        a.x += dx * s * ka / kk; a.y += dy * s * ka / kk; b.x -= dx * s * kb / kk; b.y -= dy * s * kb / kk;
      }
    }
    function lukis(t) {
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); const g = TENANG ? 0 : Math.floor(t * 6) % 3;
      // benang dua warna dipilin
      const jalan = () => { c.beginPath(); c.moveTo(T[0].x, T[0].y); for (let i = 1; i < T.length - 1; i++) { const mx = (T[i].x + T[i + 1].x) / 2, my = (T[i].y + T[i + 1].y) / 2; c.quadraticCurveTo(T[i].x, T[i].y, mx, my); } const z = T[T.length - 1]; c.lineTo(z.x, z.y); };
      c.lineCap = 'round'; c.lineJoin = 'round'; const tb = o.tebal || 4; c.strokeStyle = '#7e1c10'; c.lineWidth = tb + 1.6; jalan(); c.stroke(); c.strokeStyle = '#cf3a24'; c.lineWidth = tb; jalan(); c.stroke(); c.strokeStyle = '#f08a70'; c.lineWidth = tb * .42; c.setLineDash([tb * 1.1, tb * 1.5]); jalan(); c.stroke(); c.setLineDash([]);
      const ikat = (q, s) => { c.save(); c.translate(q.x, q.y); c.fillStyle = '#7e1c10'; c.beginPath(); c.ellipse(0, 0, tb * 1.7, tb * 1.4, .4, 0, 7); c.fill(); c.fillStyle = '#cf3a24'; c.beginPath(); c.ellipse(-.4, -.4, tb * 1.25, tb, .4, 0, 7); c.fill(); for (const a of [-.35, .1, .5]) Tinta.goresan(c, [[0, 0], [s * tb * 2 + a * tb * 2, tb * 2.4], [s * tb * 3 + a * tb * 5, tb * 5.4]], tb * .6, 'keluar'); c.restore(); };
      if (o.ikat !== false) { ikat(T[0], 1); if (T[T.length - 1].kaku) ikat(T[T.length - 1], -1); }
      T.forEach((q, i) => {
        if (!q.m) return; const a = T[i - 1] || q, b = T[i + 1] || q, k = sprite(q.m, q.r, d)[(g + i) % 3];
        c.save(); c.translate(q.x, q.y); const s = q.m.baru ? 1 + .5 * Math.exp(-(t - q.m.baru) * 3) * Math.cos((t - q.m.baru) * 16) : 1; c.rotate(Math.atan2(b.y - a.y, b.x - a.x) - (o.tegak ? Math.PI / 2 : 0)); c.scale(s * (i === sorot ? 1.12 : 1), s * (i === sorot ? 1.12 : 1)); c.drawImage(k, -k.u / 2, -k.u / 2, k.u, k.u); c.restore();
      });
    }
    function jalan(ms) {
      if (!tampak) return; requestAnimationFrame(jalan); const t = ms / 1000; const dt = Math.min(34, ms - akhir || 16); akhir = ms;
      if (o.angin) { const w = Tinta.derau(t * .35, 2, 5); T.forEach(q => { if (!q.kaku && q !== pegang) q.x += Tinta.derau(q.x * .004 - t * .5, t * .3, 4) * .028 * (1 + w) * o.angin; }); }
      const n = dt > 22 ? 2 : 1; for (let i = 0; i < n; i++) langkah(1); lukis(t);
      if (label && sorot >= 0 && T[sorot]) taruh();
    }
    function taruh() { const q = T[sorot], x = Math.max(8, Math.min(W - label.offsetWidth - 8, q.x - label.offsetWidth / 2)); label.style.top = cv.offsetTop + 'px'; label.style.translate = Math.round(x) + 'px ' + Math.round(q.y + q.r + 8) + 'px'; }
    function kena(x, y) { let j = -1, m = 1e9; T.forEach((q, i) => { if (!q.m) return; const e = Math.hypot(q.x - x, q.y - y); if (e < q.r * 1.25 + 4 && e < m) { m = e; j = i; } }); return j; }
    function tunjuk(i) { if (i === sorot) return; sorot = i; if (!label) return; const q = T[i]; if (!q || !q.m.f) { label.hidden = true; cv.style.cursor = ''; return; } label.hidden = false; o.tulis(label, q.m); cv.style.cursor = 'pointer'; taruh(); }
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointermove', e => {
      const [x, y] = pos(e);
      if (pegang) { pegang.x = x; pegang.y = y; if (lalu) { pegang.geser = (pegang.geser || 0) + Math.hypot(x - lalu[0], y - lalu[1]); } pegang.px = x - (lalu ? (x - lalu[0]) * .8 : 0); pegang.py = y - (lalu ? (y - lalu[1]) * .8 : 0); lalu = [x, y]; return; }
      if (e.pointerType === 'mouse' && lalu) { const vx = Math.max(-30, Math.min(30, x - lalu[0])), vy = Math.max(-30, Math.min(30, y - lalu[1])); T.forEach(q => { if (q.kaku) return; const e2 = Math.hypot(q.x - x, q.y - y), z = Math.max(18, q.r * 1.5); if (e2 < z) { const k = (1 - e2 / z) * .34; q.x += vx * k; q.y += vy * k; } }); }
      lalu = [x, y]; if (e.pointerType === 'mouse') tunjuk(kena(x, y)); if (TENANG) lukis(0);
    });
    cv.addEventListener('pointerdown', e => { const [x, y] = pos(e), i = kena(x, y); lalu = [x, y]; if (i < 0) { if (e.pointerType !== 'mouse') tunjuk(-1); return; } if (!TENANG) { pegang = T[i]; pegang.geser = 0; pegang.mulai = performance.now(); pegang.ke = i; try { cv.setPointerCapture(e.pointerId); } catch (x2) { /* jari sudah lepas */ } } else if (o.pilih && T[i].m.f) o.pilih(T[i].m); });
    const lepas = e => { if (!pegang) return; const q = pegang, i = q.ke; pegang = null; if (e.type === 'pointerup' && q.geser < 8 && performance.now() - q.mulai < 600) { if (e.pointerType === 'mouse') { if (o.pilih && q.m.f) o.pilih(q.m); } else tunjuk(i); } };
    cv.addEventListener('pointerup', lepas); cv.addEventListener('pointercancel', lepas);
    cv.addEventListener('pointerleave', e => { if (e.relatedTarget === label) return; lalu = null; if (e.pointerType === 'mouse') tunjuk(-1); });
    let lebar = 0, antre; addEventListener('resize', () => { clearTimeout(antre); antre = setTimeout(() => { if (cv.clientWidth !== lebar) { lebar = cv.clientWidth; susun(true); lukis(0); } }, 150); });
    function mulai() { if (siap) return; siap = true; lebar = cv.clientWidth; susun(true); lukis(0); }
    new IntersectionObserver(e => { const b = e[e.length - 1].isIntersecting; if (b) mulai(); if (TENANG) return; if (b && !tampak) { tampak = true; akhir = 0; requestAnimationFrame(jalan); } tampak = b; }, { rootMargin: '60px' }).observe(cv);
    return { segar() { if (siap) { susun(false); lukis(performance.now() / 1000); } }, dorong(k) { T.forEach(q => { if (!q.kaku) q.px = q.x - k * (.4 + Math.random() * .6); }); } };
  }

  // ---------- logo kecil di kepala halaman ----------
  (function () {
    const cv = document.getElementById('logo'); if (!cv) return; const h = [...DATA.nama.toUpperCase()], r = 12.5, d = Math.min(2, devicePixelRatio || 1), W = h.length * 28 + 42, H = 50; cv.width = W * d; cv.height = H * d; cv.style.width = W + 'px'; cv.style.height = H + 'px'; const c = cv.getContext('2d');
    function gambar(t) {
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); const p = []; for (let i = 0; i <= h.length + 1; i++) { const x = 6 + (W - 12) * i / (h.length + 1), u = i / (h.length + 1); p.push([x, 20 + Math.sin(u * Math.PI) * 7 + (t ? Math.sin(t * 5 + i * .9) * 2.4 * Math.sin(u * Math.PI) : 0)]); }
      c.strokeStyle = '#cf3a24'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke();
      h.forEach((x, i) => { const k = sprite({ huruf: x, no: i, penuh: true }, r, d)[0], q = p[i + 1]; c.save(); c.translate(q[0], q[1]); c.rotate((p[i + 2][1] - p[i][1]) * .03); c.drawImage(k, -k.u / 2, -k.u / 2, k.u, k.u); c.restore(); });
    }
    gambar(0); let raf = 0, t0 = 0; if (TENANG) return;
    cv.parentElement.addEventListener('pointerenter', () => { cancelAnimationFrame(raf); t0 = 0; const f = ms => { if (!t0) t0 = ms; const u = (ms - t0) / 1000; gambar(u < 1.4 ? u + .01 : 0); if (u < 1.4) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); });
  })();

  window.Manik = { gambarManik, gambarHuruf, Tali, sprite };
})();
