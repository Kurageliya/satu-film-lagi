/* Penutup: kamera pindah ke belakang dia. Layar tancap, dan dia menoleh. */
(function () {
  'use strict';
  const sek = document.getElementById('layar'), TENANG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (t, k, isi) => { const e = document.createElement(t); if (k) e.className = k; if (isi != null) e.textContent = isi; return e; };
  const buat = (w, h) => { const k = el('canvas'); k.width = Math.max(1, Math.ceil(w)); k.height = Math.max(1, Math.ceil(h)); return k; };
  const jepit = (v, a, b) => Math.max(a, Math.min(b, v));

  const cv = el('canvas', 'adegan'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Dari belakang: dia duduk di pagar kayu malam-malam, menonton layar tancap di lapangan.');
  const blok = el('div', 'blok');
  const h = el('h2', 'judul-kuas'); h.id = 'j-layar'; h.append(el('span', 'tak-tampak', 'Bingung nonton apa?')); const cj = el('canvas'); cj.dataset.judul = 'BINGUNG|NONTON|APA?'; cj.dataset.warna = '#efe9da'; cj.dataset.tebal = 25; cj.setAttribute('aria-hidden', 'true'); h.append(cj);
  const btn = el('button', 'tombol', 'Pilihkan satu'); btn.type = 'button';
  const hasil = el('p', 'hasil'); hasil.setAttribute('aria-live', 'polite');
  blok.append(h, btn, hasil); sek.append(cv, blok);
  const kaki = el('footer', 'kaki-situs'); kaki.append(el('p', '', 'Gambar adegan milik pembuat filmnya masing-masing. Tokohnya digambar sendiri.'), (() => { const a = el('a', '', 'Kembali ke atas'); a.href = '#atas'; return a; })()); sek.append(kaki);
  Huruf.pasang(cj);

  const c = cv.getContext('2d');
  let W, H, d, S, OX, OY, latar, penonton, tokoh, layarK, sempit, siap = false, tampak = false, tik = -1, tokohT = -1;
  const L = { x: 0, y: 0, w: 0, h: 0 };
  const rumput = Latar.Rumput({ x0: -1700, x1: 2600, y: 1392, dalam: 190, tinggi: 170, n: innerWidth < 760 ? 560 : 1150, benih: 23, warna: ['#10180f', '#162114', '#1d2b19', '#0c120c'] });
  // keadaan
  let fase = 'kredit', mulaiFase = 0, film = null, gbr = {}, noleh = 0, nolehTuju = 0, kedip = 0, terang = 1, t0 = 0, terakhir = null;
  const muat = f => { if (!f.gambar) return Strip.kosong(f, false); if (gbr[f.id]) return gbr[f.id]; const i = new Image(); i.src = 'img/cut/' + f.gambar + '.jpg'; return gbr[f.id] = i; };

  function ukur() {
    W = sek.clientWidth; sempit = W < 760; H = cv.parentElement.clientHeight; d = Math.min(sempit ? 2 : 1.4, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d;
    if (sempit) { S = W / 980; OX = -75; OY = 1500 - H / S; L.w = 760; L.x = 110; }
    else { S = Math.min(H / 1400, W / 2700); OX = 415 - W / S * .365; OY = 1470 - H / S; L.w = Math.min(1400, W / S * .45); L.x = OX + W / S * .955 - L.w; L.y = Math.max(OY + 100, 1085 - L.w * 9 / 16); }
    L.h = L.w * 9 / 16; if (sempit) L.y = 300 - L.h;
  }
  const keDunia = k => k.setTransform(S * d, 0, 0, S * d, -OX * S * d, -OY * S * d);

  function siapkan() {
    const R = Tinta.Rng(19); latar = buat(cv.width, cv.height); const l = latar.getContext('2d'); keDunia(l);
    const xa = OX - 40, xb = OX + W / S + 40, yb = OY + H / S, o = { x0: xa, x1: xb, y0: OY, y1: yb };
    const g = l.createLinearGradient(0, OY, 0, 1180); g.addColorStop(0, '#12181a'); g.addColorStop(.6, '#1f2a2a'); g.addColorStop(1, '#3a4740'); l.fillStyle = g; l.fillRect(xa, OY - 20, xb - xa, yb - OY + 40);
    for (let i = 0; i < 170; i++) { const y = OY + R() * (1180 - OY), x = xa + R() * (xb - xa), p = 200 + R() * 600, t = jepit((y - OY) / (1180 - OY), 0, 1), M = []; for (let j = 0; j <= 14; j++) M.push([x + p * j / 14, y + 18 * Tinta.derau((x + p * j / 14) * .003, y * .01, 4)]); Latar.sapuan(l, M, 40 + R() * 100, R() < .5 ? Latar.campur('#0d1214', '#2c3833', t) : Latar.campur('#1b2527', '#4a574c', t), { alpha: .12 + R() * .12, R, bulu: 11 }); }
    ['#1c2727', '#172020', '#111817'].forEach((w, k) => { const f = Latar.ridge[k]; l.fillStyle = w; l.beginPath(); l.moveTo(xa, 1300); for (let x = xa; x <= xb; x += 9) l.lineTo(x, f(x + 400) + k * 14); l.lineTo(xb, 1300); l.fill(); });
    // lapangan
    const gr = l.createLinearGradient(0, 1140, 0, yb); gr.addColorStop(0, '#202b1d'); gr.addColorStop(1, '#0c110b'); l.fillStyle = gr; l.fillRect(xa, 1148, xb - xa, yb);
    for (let i = 0; i < 2400; i++) { const x = xa + R() * (xb - xa), y = 1158 + R() * 120, hh = 10 + R() * 30, dekat = Math.max(0, 1 - Math.abs(x - (L.x + L.w / 2)) / (L.w * .75)); const w = R() < dekat * .7 ? ['#5c6b45', '#73805a', '#4a5a38'][R() * 3 | 0] : ['#1b2617', '#243019', '#131b10'][R() * 3 | 0]; Latar.sapuan(l, [[x, y], [x + (R() - .4) * 4, y - hh * .3], [x + (R() - .4) * 9, y - hh * .62]], 2.4 + R() * 1.8, w, { alpha: .55, R, bulu: 2 }); }
    // tiang bambu dan tali
    const b = (x, y0, y1) => { l.fillStyle = '#4b4632'; l.beginPath(); l.moveTo(x - 9, y1); l.lineTo(x - 7, y0); l.lineTo(x + 7, y0); l.lineTo(x + 10, y1); l.fill(); l.fillStyle = '#6e6746'; l.fillRect(x - 5, y0, 4, y1 - y0); l.fillStyle = '#1a170e'; for (let y = y0 + 60; y < y1; y += 92) Tinta.goresan(l, [[x - 10, y], [x, y + 4], [x + 10, y]], 4, 'dua'); Tinta.goresan(l, [[x - 9, y1], [x - 8, (y0 + y1) / 2], [x - 7, y0]], 2.6, 'rata'); Tinta.goresan(l, [[x + 10, y1], [x + 9, (y0 + y1) / 2], [x + 7, y0]], 2.6, 'rata'); };
    l.fillStyle = '#2d2c22'; Tinta.goresan(l, Tinta.lentur([L.x - 26, L.y - 50, L.x - 130, 900, L.x - 210, 1230], false), 3, 'rata'); Tinta.goresan(l, Tinta.lentur([L.x + L.w + 26, L.y - 50, L.x + L.w + 150, 880, L.x + L.w + 230, 1230], false), 3, 'rata');
    b(L.x - 30, L.y - 70, 1226); b(L.x + L.w + 30, L.y - 74, 1230);
    l.save(); l.translate(0, 0); l.fillStyle = '#4b4632'; l.beginPath(); l.moveTo(L.x - 60, L.y - 34); l.quadraticCurveTo(L.x + L.w / 2, L.y - 26, L.x + L.w + 64, L.y - 38); l.lineTo(L.x + L.w + 64, L.y - 24); l.quadraticCurveTo(L.x + L.w / 2, L.y - 12, L.x - 60, L.y - 20); l.fill(); l.restore();
    // ikatan tali layar
    l.fillStyle = '#b9b296'; for (let i = 0; i <= 9; i++) { const x = L.x + L.w * i / 9; Tinta.goresan(l, [[x, L.y + 4], [x + 3, L.y - 14], [x - 2, L.y - 34]], 3, 'rata'); }
    for (let i = 0; i <= 4; i++) { const y = L.y + 20 + (L.h - 40) * i / 4; Tinta.goresan(l, [[L.x + 2, y], [L.x - 14, y - 3], [L.x - 28, y + 2]], 3, 'rata'); Tinta.goresan(l, [[L.x + L.w - 2, y], [L.x + L.w + 14, y - 3], [L.x + L.w + 28, y + 2]], 3, 'rata'); }
    penonton = buat(cv.width, cv.height); { const l = penonton.getContext('2d'); keDunia(l); l.fillStyle = '#070b08'; for (let i = 0; i < (sempit ? 5 : 9); i++) { const x = L.x + 40 + (L.w - 80) * ((i + .5) / (sempit ? 5 : 9)) + (R() - .5) * 60, y = 1244 + R() * 14, s = .62 + R() * .4; l.beginPath(); l.ellipse(x, y - 46 * s, 15 * s, 18 * s, 0, 0, 7); l.fill(); l.beginPath(); l.moveTo(x - 34 * s, y + 20); l.quadraticCurveTo(x - 32 * s, y - 26 * s, x, y - 30 * s); l.quadraticCurveTo(x + 32 * s, y - 26 * s, x + 34 * s, y + 20); l.fill(); } }
    Latar.balok(l, o, R, ['#5a4f3d', '#3a3124', '#221c14', '#120e0a']);
    // gelap makin ke bawah
    const gp = l.createLinearGradient(0, 1240, 0, yb); gp.addColorStop(0, 'rgba(8,11,9,.1)'); gp.addColorStop(1, 'rgba(8,11,9,.72)'); l.fillStyle = gp; l.fillRect(xa, 1230, xb - xa, yb);
    tokoh = buat(cv.width, cv.height); layarK = buat(880, 495); tokohT = -1;
  }

  // ---------- isi layar ----------
  function kreditTeks() {
    const s = [['b', DATA.judul.join(' ')], ['', '']], T = Isi.titipan, sudah = Isi.manik().filter(m => m.penuh).reverse(), belum = T.filter(f => !Isi.sudah(f.id));
    s.push(['k', 'sudah ditonton']); sudah.forEach(m => s.push(['', m.f.judul])); s.push(['', '']);
    if (belum.length) { s.push(['k', 'titipan yang menunggu']); belum.forEach(f => s.push(['', f.judul])); s.push(['', '']); }
    const orang = [...new Set(T.map(f => f.dari).filter(Boolean))]; if (orang.length) { s.push(['k', 'yang menitip']); orang.forEach(o => s.push(['', o])); s.push(['', '']); }
    s.push(['k', 'terima kasih'], ['', 'sudah nunggu sampai kredit habis'], ['', ''], ['', ''], ['b', 'satu lagi?']);
    return s;
  }
  let KR = kreditTeks(); document.addEventListener('isi-berubah', () => { KR = kreditTeks(); });
  function isiLayar(t, g) {
    const k = layarK.getContext('2d'), w = 880, hh = 495, u = t - mulaiFase; k.setTransform(1, 0, 0, 1, 0, 0);
    if (fase === 'kredit') {
      k.fillStyle = '#d6cfb8'; k.fillRect(0, 0, w, hh); k.textAlign = 'center'; const total = KR.length * 50 + hh, y0 = hh + 20 - ((u * 46) % (total + 60));
      KR.forEach((q, i) => { const y = y0 + i * 50; if (y < -40 || y > hh + 40) return; k.font = q[0] === 'b' ? '900 42px Zen' : q[0] === 'k' ? '600 25px Klee' : '500 30px Zen'; k.fillStyle = q[0] === 'k' ? '#a8331f' : '#24221d'; k.fillText(q[1], w / 2, y); });
      terang += (.9 - terang) * .2;
    } else if (fase === 'hitung') { // film leader
      const n = 3 - Math.floor(u / .62), f = (u % .62) / .62; k.fillStyle = '#d9d2bd'; k.fillRect(0, 0, w, hh);
      k.save(); k.translate(w / 2 + (g - 1) * 1.4, hh / 2 + (g % 2)); k.fillStyle = '#b9b19a'; k.beginPath(); k.moveTo(0, 0); k.arc(0, 0, 700, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); k.fill();
      k.strokeStyle = '#2b2925'; k.lineWidth = 4; [150, 176].forEach(r => { k.beginPath(); k.arc(0, 0, r, 0, 7); k.stroke(); }); k.beginPath(); k.moveTo(-600, 0); k.lineTo(600, 0); k.moveTo(0, -400); k.lineTo(0, 400); k.stroke();
      const A = -Math.PI / 2 + f * Math.PI * 2; k.lineWidth = 6; k.beginPath(); k.moveTo(0, 0); k.lineTo(Math.cos(A) * 700, Math.sin(A) * 700); k.stroke();
      k.fillStyle = '#26231f'; k.font = '900 230px Zen'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(Math.max(1, n), 0, 8); k.restore(); k.textBaseline = 'alphabetic';
      terang = 1.05 - (f < .12 ? .3 : 0); if (u > 1.86) { fase = 'film'; mulaiFase = t; nolehTuju = 2; sebut(); }
    } else {
      const im = muat(film); k.fillStyle = '#111'; k.fillRect(0, 0, w, hh); if (im.getContext || im.complete && im.naturalWidth) { const z = 1.03 + Math.min(.05, u * .004); k.drawImage(im, w / 2 - w * z / 2 + (g - 1) * .6, hh / 2 - hh * z / 2, w * z, hh * z); }
      k.fillStyle = 'rgba(0,0,0,.62)'; k.fillRect(0, hh - 92, w, 92); k.fillStyle = '#fff'; k.textAlign = 'left'; k.font = '900 38px Zen'; k.fillText(film.judul, 30, hh - 40, w - 190); k.textAlign = 'right'; k.font = '500 26px Zen'; k.fillText(Isi.lama(film), w - 30, hh - 41);
      terang += (.95 - terang) * .3;
    }
    // debu film
    const R = Tinta.Rng(Math.floor(t * 10)); k.fillStyle = 'rgba(20,18,14,.5)'; for (let i = 0; i < 7; i++) k.fillRect(R() * w, R() * hh, 1 + R() * 3, 1 + R() * 3); if (R() < .3) { k.fillStyle = 'rgba(240,235,220,.16)'; k.fillRect(R() * w, 0, 1.2, hh); }
  }
  function warnaCahaya() { if (fase === 'film') return film.cahaya; if (fase === 'hitung') return '#e6dcc0'; return '#d8d0b4'; }

  function gambar(ms) {
    if (!tampak) return; requestAnimationFrame(gambar); const t = ms / 1000, n = Math.floor(t * 12); if (n === tik) return; tik = n; const g = Math.floor(n / 2) % 3;
    if (!t0) { t0 = t; mulaiFase = t; }
    if (n % 2 === 0 && noleh !== nolehTuju) noleh += Math.sign(nolehTuju - noleh);
    isiLayar(t, g);
    const flick = terang * (.94 + .06 * Tinta.derau(t * 7, 2, 5)), w = warnaCahaya();
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(latar, 0, 0); keDunia(c);
    // kain layar: sedikit melambai di tepi bawah
    const irisan = 60; c.globalAlpha = 1;
    for (let i = 0; i < irisan; i++) { const a = i / irisan, dy = Math.sin(t * 1.3 + a * 5) * 3.2, dh = Math.sin(t * 1.7 + a * 7) * 4; c.drawImage(layarK, a * 880, 0, 880 / irisan, 495, L.x + a * L.w, L.y + dy * .4, L.w / irisan + 1, L.h + dy + dh); }
    c.fillStyle = '#0a0c0d'; Tinta.goresan(c, [[L.x, L.y], [L.x + L.w / 2, L.y + 1], [L.x + L.w, L.y]], 3, 'rata');
    // cahaya layar jatuh di lapangan, bertingkat seperti cel
    c.save(); c.beginPath(); c.rect(OX, 1150, W / S, 92); c.clip(); c.globalCompositeOperation = 'lighter'; c.fillStyle = w; c.globalAlpha = .075 * flick;
    for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(L.x - 40 + i * 60, 1150); c.lineTo(L.x + L.w + 40 - i * 60, 1150); c.lineTo(L.x + L.w + 190 - i * 110, 1250); c.lineTo(L.x - 190 + i * 110, 1250); c.fill(); }
    c.restore();
    c.save(); c.beginPath(); c.rect(OX, OY, W / S, 1244 - OY); c.clip(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(penonton, 0, 0); c.restore();
    c.globalCompositeOperation = 'lighter'; c.fillStyle = w; c.globalAlpha = .2 * flick; const LB = []; for (let x = L.x - 260; x <= L.x + L.w + 260; x += 26) LB.push([x, Latar.balokY(x) - 46 + Tinta.derau(x * .02, 3, 2) * 4]); Tinta.goresan(c, LB, 13, 'dua'); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    // dia
    const tt = Math.floor(n / 2);
    if (tt !== tokohT) {
      tokohT = tt; const k = tokoh.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, tokoh.width, tokoh.height); keDunia(k);
      const o = { mode: 'warna', g, amp: 1, tebal: .85, kedip: fase === 'film' && Math.sin(t * 1.7) > .55 }, nap = Math.sin(t * 1.5) * 1.6;
      k.save(); k.translate(0, nap * .5); Belakang.badan.forEach(b => Tinta.bagian(k, b, o)); Tinta.bagian(k, Belakang.leher, o); k.restore();
      k.save(); k.translate(415, 606 + nap); k.rotate((noleh ? .05 : -.03) + Math.sin(t * .8) * .012); k.scale(1.09, 1.09); k.translate(-415, -606); Belakang.kepala(k, noleh, o); k.restore();
      k.save(); k.translate(0, nap * .5); Tinta.bagian(k, Belakang.kerah, o); k.restore();
      k.globalCompositeOperation = 'source-atop'; const a = k.createLinearGradient(380, 560, 720, 500); a.addColorStop(0, w + '00'); a.addColorStop(.55, w + '22'); a.addColorStop(1, w + '88'); k.globalAlpha = .55 * flick; k.fillStyle = a; k.fillRect(0, 300, 900, 1200); k.globalAlpha = 1;
      const bw = k.createLinearGradient(0, 1000, 0, 1400); bw.addColorStop(0, 'rgba(6,9,10,0)'); bw.addColorStop(1, 'rgba(6,9,10,.7)'); k.fillStyle = bw; k.fillRect(0, 1000, 900, 500); k.globalCompositeOperation = 'source-over';
    }
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(tokoh, 0, 0); keDunia(c); rumput(c, t, .7);
    if (TENANG && fase !== 'hitung') tampak = false;
  }
  function sebut() { hasil.textContent = ''; const a = el('a', '', 'Lihat di daftar'); a.href = '#f-' + film.id; const m = Isi.totalMenit(film), ket = [[film.sutradara, film.tahun].filter(Boolean).join(', '), m ? (film.episode ? film.episode + ' episode, total ' : '') + Isi.jamMenit(m) : '', film.dari ? 'Titipan ' + film.dari : ''].filter(Boolean).join('. '); hasil.append(el('b', '', film.judul), el('span', '', ' ' + ket + '. '), a); btn.textContent = 'Jangan yang itu'; }
  btn.addEventListener('click', () => {
    const a = Isi.titipan.filter(f => !Isi.sudah(f.id) && f !== terakhir), pilihan = a.length ? a : Object.values(Isi.film); film = terakhir = pilihan[Math.floor(Math.random() * pilihan.length)]; muat(film); hasil.textContent = '';
    nolehTuju = 0; fase = 'hitung'; mulaiFase = performance.now() / 1000; if (TENANG) { fase = 'film'; noleh = nolehTuju = 2; sebut(); } if (!tampak) { tampak = true; requestAnimationFrame(gambar); }
  });
  // sorot dia: menoleh sebentar
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(), x = OX + (e.clientX - r.left) / S, y = OY + (e.clientY - r.top) / S, kena = x > 120 && x < 720 && y > 340 && y < 1340; if (fase !== 'hitung') nolehTuju = kena || fase === 'film' ? 2 : 0; });
  cv.addEventListener('pointerleave', () => { if (fase === 'kredit') nolehTuju = 0; });

  let antre, lebar; addEventListener('resize', () => { if (innerWidth === lebar) return; clearTimeout(antre); antre = setTimeout(() => { lebar = innerWidth; ukur(); siapkan(); }, 200); });
  // dilukis hanya kalau sudah dekat
  new IntersectionObserver((e, ob) => { if (!e.some(x => x.isIntersecting)) return; ob.disconnect(); lebar = innerWidth; ukur(); siapkan(); siap = true;
    new IntersectionObserver(x => { const b = x[x.length - 1].isIntersecting; if (b && !tampak) { tampak = true; requestAnimationFrame(gambar); } tampak = b; }).observe(cv); }, { rootMargin: '700px' }).observe(sek);
})();
