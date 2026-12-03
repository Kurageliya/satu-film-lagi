/* Potongan yang dipakai beberapa bagian: bingkai gambar, muka kecil, judul, lubang pasak. */
(function () {
  'use strict';
  const { el } = Isi, hurufSiap = document.fonts ? Promise.all(['600 30px Klee', '900 30px Zen'].map(f => document.fonts.load(f))).catch(() => { }) : Promise.resolve();
  let nomor = 0;
  // sketsa di bawah, cat di atas yang dicoret masuk
  function gambar(f, nama, alt, malas) {
    const b = el('span', 'bingkai'), id = 'cat' + (++nomor), R = Tinta.Rng(nomor * 91), p = [], n = 9;
    for (let i = 0; i <= n; i++) { const t = i / n, bawah = i % 2; p.push([Math.round(-120 + t * 1010 + (bawah ? -90 : 90) + (R() - .5) * 40), bawah ? 560 + R() * 40 : -70 - R() * 40]); }
    let d = 'M' + p[0]; for (let i = 1; i < p.length; i++) { const a = p[i - 1], c = p[i]; d += 'Q' + Math.round((a[0] + c[0]) / 2 + (R() - .5) * 60) + ' ' + Math.round((a[1] + c[1]) / 2) + ' ' + c[0] + ' ' + c[1]; }
    const im = el('img'); im.alt = alt || ''; im.width = 880; im.height = 495; if (malas) im.loading = 'lazy'; b.append(im);
    b.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 880 495" aria-hidden="true"><mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="880" height="495"><path class="coret" pathLength="1" d="' + d + '"/></mask><image width="880" height="495" mask="url(#' + id + ')"/></svg>');
    const warna = b.querySelector('image');
    if (f.gambar) { im.src = 'img/cut/' + (nama || f.gambar) + '-sketsa.jpg'; warna.setAttribute('href', 'img/cut/' + (nama || f.gambar) + '.jpg'); }
    else hurufSiap.then(() => { im.src = Strip.kosong(f, true).toDataURL(); warna.setAttribute('href', Strip.kosong(f, false).toDataURL()); });
    return b;
  }
  function muka(cv, nama, o) {
    o = o || {}; const c = cv.getContext('2d'), w = cv.width, s = w / 316; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, cv.height); c.setTransform(s, 0, 0, s, -306 * s, -326 * s);
    const op = { mode: o.mode || 'warna', g: o.g || 0, amp: o.amp == null ? 1 : o.amp, tebal: o.tebal || .95 };
    Tokoh.badan.forEach(b => Tinta.bagian(c, b, op)); Tokoh.kepala(c, nama, op);
  }
  function pasak() { const p = el('div', 'pasak'); p.setAttribute('aria-hidden', 'true'); p.innerHTML = '<i></i><b></b><i></i>'; return p; }
  // judul bagian: huruf tebal biasa, seperti papan referensinya
  function judul(id, teks) { const h = el('h2', 'judul', teks); h.id = id; h.pasang = () => { }; return h; }
  // stiker bergerigi seperti cap rasa di kemasan
  function stiker(teks, kecil, warna) { const s = el('div', 'stiker'), n = 22, p = []; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 41 : 50; p.push((50 + Math.cos(a) * r).toFixed(1) + ',' + (50 + Math.sin(a) * r).toFixed(1)); } s.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="' + p.join(' ') + '" fill="' + (warna || '#e8432e') + '" stroke="#141414" stroke-width="3.2" stroke-linejoin="round"/></svg>'; if (warna === '#ffc72c') s.style.color = '#141414'; const t = el('span'); if (kecil) t.append(el('small', '', kecil)); t.append(document.createTextNode(teks)); s.append(t); return s; }
  const asli = t => { const s = el('span', 'asli', t); s.lang = 'ja'; return s; };
  const tautan = (kls, teks, url, label) => { const a = el('a', kls, teks); a.href = url; a.target = '_blank'; a.rel = 'noopener'; if (label) a.setAttribute('aria-label', label); return a; };
  // cat masuk saat terlihat
  const ob = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('masuk'); ob.unobserve(e.target); } }), { threshold: .4 });
  window.Bingkai = { gambar, muka, pasak, judul, stiker, asli, tautan, amati: e => ob.observe(e), hurufSiap };
})();
