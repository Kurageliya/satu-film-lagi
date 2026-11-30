/* Baru tamat + daftar tonton (lembar storyboard). Semua isi dari data.js. */
(function () {
  'use strict';
  const D = window.DATA, TENANG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (t, k, isi) => { const e = document.createElement(t); if (k) e.className = k; if (isi != null) e.textContent = isi; return e; };
  const cari = id => D.film.find(f => f.id === id);
  const SEBUT = { senyum: 'senyum', ketawa: 'ketawa', mewek: 'mewek', bengong: 'bengong', mikir: 'mikir', merinding: 'merinding' };
  const lama = f => f.episode ? f.episode + ' eps' : f.menit + ' mnt';
  const totalMenit = f => f.menit * (f.episode || 1);
  const jamMenit = m => { const j = Math.floor(m / 60), s = m % 60; return (j ? j + ' jam ' : '') + (s ? s + ' menit' : ''); };
  const asli = t => { const s = el('span', 'asli', t); s.lang = 'ja'; return s; };

  // ---------- centang ----------
  // data.js = keadaan awal. Yang dicentang di halaman disimpan di browser, hanya yang beda dari data.js.
  const KUNCI = 'satu-film-lagi', awal = {}; let beda = {};
  try { beda = JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch (e) { beda = {}; }
  D.film.forEach(f => { awal[f.id] = f.status; if (beda[f.id] === awal[f.id]) delete beda[f.id]; else if (beda[f.id] === 'sudah' || beda[f.id] === 'antre') f.status = beda[f.id]; });
  function catat(f, status) {
    f.status = status; if (status === awal[f.id]) delete beda[f.id]; else beda[f.id] = status;
    try { localStorage.setItem(KUNCI, JSON.stringify(beda)); } catch (e) { /* mode privat: centang tetap jalan sampai halaman ditutup */ }
    document.dispatchEvent(new CustomEvent('film-berubah'));
  }
  const SVG_CENTANG = '<svg viewBox="0 0 44 44" aria-hidden="true"><path class="lingkar" pathLength="1" d="M23 5C12 4 5 12 5 22c0 10 8 17 18 17 9 0 16-7 16-17C39 12 33 6 24 5c-3 0-6 0-9 2"/><path class="contreng" pathLength="1" d="M12 23c4 2 6 5 8 9 4-10 9-17 17-25"/></svg>';

  document.getElementById('nama-isian').textContent = D.nama || '';
  if (!D.nama) document.getElementById('nama-isian').parentElement.remove();
  document.getElementById('kalimat').textContent = D.kalimat;

  // ---------- bingkai gambar: sketsa + cat yang dicoret masuk ----------
  let nomor = 0;
  function bingkai(nama, alt, malas) {
    const b = el('span', 'bingkai'), id = 'cat' + (++nomor);
    const R = Tinta.Rng(nomor * 91), p = []; // coretan zigzag miring
    const n = 9; for (let i = 0; i <= n; i++) { const t = i / n, bawah = i % 2; p.push([Math.round(-120 + t * 1010 + (bawah ? -90 : 90) + (R() - .5) * 40), bawah ? 560 + R() * 40 : -70 - R() * 40]); }
    let d = 'M' + p[0]; for (let i = 1; i < p.length; i++) { const a = p[i - 1], c = p[i]; d += 'Q' + Math.round((a[0] + c[0]) / 2 + (R() - .5) * 60) + ' ' + Math.round((a[1] + c[1]) / 2) + ' ' + c[0] + ' ' + c[1]; }
    const im = el('img'); im.src = 'img/cut/' + nama + '-sketsa.jpg'; im.alt = alt; im.width = 880; im.height = 495; if (malas) im.loading = 'lazy';
    b.append(im);
    b.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 880 495" aria-hidden="true"><mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="880" height="495"><path class="coret" pathLength="1" d="' + d + '"/></mask><image href="img/cut/' + nama + '.jpg" width="880" height="495" mask="url(#' + id + ')"/></svg>');
    return b;
  }

  // ---------- muka kecil ----------
  function muka(cv, nama, o) {
    o = o || {}; const c = cv.getContext('2d'), w = cv.width, s = w / 300; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, cv.height); c.setTransform(s, 0, 0, s, -312 * s, -330 * s);
    const op = { mode: o.mode || 'warna', g: o.g || 0, amp: o.amp == null ? 1 : o.amp, tebal: o.tebal || 1.1, kertas: o.kertas, lx: o.lx, ly: o.ly, kedip: o.kedip };
    Tokoh.badan.forEach(b => Tinta.bagian(c, b, op)); Tokoh.kepala(c, nama, op);
  }

  // ---------- BARU TAMAT ----------
  (function () {
    const f = cari(D.baru), s = document.getElementById('baru'); if (!f) { s.remove(); return; }
    const kiri = el('div', 'tumpuk'); D.baruGambar.forEach((g, i) => kiri.append(bingkai(g, i ? '' : 'Adegan dari ' + f.judul, true)));
    const kanan = el('div', 'ket');
    const h = el('h2', 'judul-kuas'); h.id = 'j-baru'; h.append(el('span', 'tak-tampak', 'Baru tamat')); const cv = el('canvas'); cv.dataset.judul = 'BARU|TAMAT'; cv.dataset.warna = '#26262a'; cv.dataset.tebal = 25; cv.setAttribute('aria-hidden', 'true'); h.append(cv);
    const j = el('h3', 'nama-film', f.judul); if (f.asli) j.append(asli(f.asli));
    const dl = el('dl', 'data'); [['Sutradara', f.sutradara], ['Studio', f.studio], ['Rilis', f.tahun], ['Durasi', jamMenit(totalMenit(f))]].forEach(q => { const d = el('div'); d.append(el('dt', '', q[0]), el('dd', '', q[1])); dl.append(d); });
    const isi = el('p', 'isi', D.baruIsi);
    const reaksi = el('div', 'reaksi'), k = el('canvas'); k.width = k.height = 300; k.setAttribute('aria-hidden', 'true');
    const tx = el('p'); tx.append(el('b', '', 'Muka pas kredit jalan: ' + SEBUT[f.muka] + '.'), el('span', 'merah', D.baruCatatan)); reaksi.append(k, tx);
    kanan.append(h, j, dl, isi, reaksi);
    if (f.trailer) { const t = el('a', 'tombol', 'Tonton trailernya'); t.href = 'https://www.youtube.com/watch?v=' + f.trailer; t.target = '_blank'; t.rel = 'noopener'; kanan.append(t); }
    const dalam = el('div', 'dalam'); dalam.append(kiri, kanan); s.append(pasak(), dalam);
    if (D.kutipan) { const q = el('figure', 'kutipan'); const b = el('blockquote'); D.kutipan.split(' ').forEach((w, i) => { const sp = el('span', '', w); sp.style.setProperty('--i', i); b.append(sp, ' '); }); q.append(b, el('figcaption', '', D.kutipanDari)); s.after(q); }
    let g = 0, jalan = false; const gb = () => muka(k, f.muka, { g: g++ % 3 }); gb();
    if (!TENANG) new IntersectionObserver(e => { clearInterval(jalan); if (e[0].isIntersecting) jalan = setInterval(gb, 170); }).observe(k);
  })();
  function pasak() { const p = el('div', 'pasak'); p.setAttribute('aria-hidden', 'true'); p.innerHTML = '<i></i><b></b><i></i>'; return p; }

  // ---------- DAFTAR TONTON ----------
  const sek = document.getElementById('papan');
  const atas = el('div', 'atas-papan');
  const h = el('h2', 'judul-kuas'); h.id = 'j-papan'; h.append(el('span', 'tak-tampak', 'Daftar tonton')); const cvj = el('canvas'); cvj.dataset.judul = 'DAFTAR|TONTON'; cvj.dataset.warna = '#c8341f'; cvj.dataset.tebal = 25; cvj.setAttribute('aria-hidden', 'true'); h.append(cvj);
  const ket = el('div', 'ket-papan'); ket.append(el('p', '', 'Yang sudah ditonton dicat, yang belum masih sketsa. Habis nonton, klik lingkaran di bawah nomornya. Mukanya masih tebakan sampai benar-benar ditonton.'));
  const saring = el('div', 'saring'); saring.setAttribute('role', 'group'); saring.setAttribute('aria-label', 'Saring menurut muka');
  let aktif = null; const tombol = {};
  Tokoh.namaRaut.forEach(r => {
    const n = D.film.filter(f => f.muka === r).length; if (!n) return;
    const b = el('button', 'muka'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); const k = el('canvas'); k.width = k.height = 200; k.setAttribute('aria-hidden', 'true'); muka(k, r, {});
    const tl = el('span', '', SEBUT[r] + ' '); tl.append(el('small', '', n)); b.append(k, tl); b.onclick = () => pilih(aktif === r ? null : r); b.onmouseenter = () => panel && panel.ganti(r, null, b); tombol[r] = b; saring.append(b);
  });
  ket.append(saring); atas.append(h, ket);

  const tata = el('div', 'tata'), lembar = el('div', 'ekonte');
  const kep = el('div', 'kep-ekonte'); ['cut', 'gambar', 'isi', 'staf', 'waktu'].forEach(t => kep.append(el('span', '', t))); lembar.append(kep);
  const ol = el('ol');
  D.film.forEach((f, i) => {
    const li = el('li', 'cut ' + f.status); li.dataset.muka = f.muka; li.dataset.id = f.id; li.id = 'f-' + f.id;
    const no = el('button', 'no'); no.type = 'button'; no.append(el('span', '', String(i + 1).padStart(2, '0'))); no.insertAdjacentHTML('beforeend', SVG_CENTANG); no.setAttribute('aria-label', f.judul + ' sudah ditonton');
    const b = bingkai(f.gambar, 'Adegan ' + f.judul, i > 2);
    const isi = el('div', 'kol-isi'), hj = el('h3', '', f.judul); if (f.asli && f.asli.toLowerCase() !== f.judul.toLowerCase()) hj.append(asli(f.asli)); isi.append(hj, el('p', '', f.isi));
    const kaki = el('p', 'kaki'), cap = el('span', 'cap'); kaki.append(cap);
    if (f.trailer) { const t = el('a', '', 'trailer'); t.href = 'https://www.youtube.com/watch?v=' + f.trailer; t.target = '_blank'; t.rel = 'noopener'; t.setAttribute('aria-label', 'Trailer ' + f.judul); kaki.append(t); }
    isi.append(kaki);
    const st = el('p', 'kol-staf'); st.append(el('span', '', f.sutradara), el('span', 'st', f.studio), el('span', 'st', f.tahun));
    const w = el('p', 'kol-waktu'); w.append(el('span', '', lama(f)));
    const mk = el('img', 'kol-muka'); mk.alt = ''; mk.dataset.r = f.muka;
    li.append(no, b, isi, st, w, mk); ol.append(li);
    const pasangStatus = () => {
      li.classList.remove('sudah', 'sedang', 'antre'); li.classList.add(f.status);
      no.setAttribute('aria-pressed', f.status === 'sudah');
      cap.textContent = f.status === 'sudah' ? 'sudah' : f.status === 'sedang' ? 'sedang jalan' : 'antre';
    };
    pasangStatus();
    no.addEventListener('click', () => {
      const jadi = f.status === 'sudah' ? (awal[f.id] === 'sudah' ? 'antre' : awal[f.id]) : 'sudah';
      catat(f, jadi); li.classList.remove('intip', 'masuk'); li.classList.add('ulang'); pasangStatus();
      void li.offsetWidth; // mulai lagi dari sketsa, lalu dicat di depan mata
      li.classList.remove('ulang'); li.classList.add('masuk');
      if (panel) panel.ganti(f.muka, f, b, true);
    });
    // mengintip warna, hanya untuk yang masih antre
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && f.status === 'antre') li.classList.add('intip'); });
    li.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') li.classList.remove('intip'); });
    b.addEventListener('click', () => { if (f.status === 'antre' && matchMedia('(hover:none)').matches) li.classList.toggle('intip'); });
    li.addEventListener('pointerenter', () => panel && panel.ganti(f.muka, f, b));
    li.addEventListener('focusin', () => panel && panel.ganti(f.muka, f, b));
  });
  lembar.append(ol);
  const kakiL = el('p', 'kaki-ekonte'); lembar.append(kakiL);
  function hitung() {
    const belum = D.film.filter(f => f.status !== 'sudah'), n = Object.keys(beda).length;
    kakiL.textContent = '';
    kakiL.append(el('span', '', (D.film.length - belum.length) + ' dicat, ' + belum.length + ' masih sketsa'));
    if (n) kakiL.append(el('span', 'simpan', 'centangnya tersimpan di browser ini'));
    kakiL.append(el('span', '', belum.length ? 'sisa ' + jamMenit(belum.reduce((a, f) => a + totalMenit(f), 0)) + ' kalau tidak tidur' : 'habis. cari film lagi.'));
  }
  hitung(); document.addEventListener('film-berubah', hitung);

  const sisi = el('aside', 'sisi'); sisi.setAttribute('aria-hidden', 'true'); const kp = el('div', 'genga'); const cvm = el('canvas'); const capt = el('p', 'kata'); kp.append(pasak(), cvm, capt); sisi.append(kp);
  tata.append(lembar, sisi); sek.append(atas, tata);

  function pilih(r) {
    aktif = r; Object.entries(tombol).forEach(([k, b]) => b.setAttribute('aria-pressed', k === r));
    [...ol.children].forEach(li => { li.hidden = !!r && li.dataset.muka !== r; });
    if (r && panel) panel.ganti(r, null, tombol[r]);
  }
  // muka untuk layar kecil: sekali gambar, dipakai ulang
  const simpan = {}; document.querySelectorAll('.kol-muka').forEach(im => { const r = im.dataset.r; if (!simpan[r]) { const k = el('canvas'); k.width = k.height = 180; muka(k, r, {}); simpan[r] = k.toDataURL(); } im.src = simpan[r]; });

  // cat masuk saat terlihat
  const ob = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('masuk'); ob.unobserve(e.target); } }), { threshold: .45 });
  document.querySelectorAll('.cut,.tumpuk .bingkai,.kutipan').forEach(e => ob.observe(e));
  document.querySelectorAll('canvas[data-judul]').forEach(c => Huruf.pasang(c));

  // ---------- panel: dia ikut nonton ----------
  let panel = null;
  if (matchMedia('(min-width:1080px)').matches) panel = (function () {
    const d = Math.min(2, devicePixelRatio || 1), LW = 340, LH = 420; cvm.width = LW * d; cvm.height = LH * d; cvm.style.width = LW + 'px'; cvm.style.height = LH + 'px';
    const c = cvm.getContext('2d'), k = el('canvas'); k.width = cvm.width; k.height = cvm.height; const kc = k.getContext('2d'), k2 = el('canvas'); k2.width = k.width; k2.height = k.height; const c2 = k2.getContext('2d');
    let f = cari(D.baru) || D.film[0], r = f.muka, sasaran = null, tampak = false, tik = -1, kedip = 0, lagi = 3, lx = -3, ly = 0, ganti = 0;
    const S = LW / 560;
    function kata() { capt.innerHTML = ''; const a = el('b', '', SEBUT[r]); capt.append(a, f ? el('span', '', (f.status === 'sudah' ? 'waktu nonton ' : 'tebakan buat ') + f.judul) : el('span', '', D.film.filter(q => q.muka === r).length + ' judul bikin muka begini')); }
    function gambar(ms) {
      if (!tampak) return; requestAnimationFrame(gambar); const t = ms / 1000, n = Math.floor(t * 10); if (n === tik) return; tik = n; const g = n % 3;
      if (t > lagi) { kedip = t + .15; lagi = t + 2 + Math.random() * 3; }
      let tx = -3, ty = 0; if (sasaran) { const a = sasaran.getBoundingClientRect(), b = cvm.getBoundingClientRect(); ty = Math.max(-2.4, Math.min(2.4, ((a.top + a.height / 2) - (b.top + b.height * .42)) / 130)); tx = a.left > b.left ? 0 : -3.4; }
      lx += (tx - lx) * .4; ly += (ty - ly) * .4;
      const sk = ganti > 0 ? ganti-- : 0; // dua gambar perantara: genga dulu, lalu warna
      kc.setTransform(1, 0, 0, 1, 0, 0); kc.globalCompositeOperation = 'source-over'; kc.clearRect(0, 0, k.width, k.height); kc.setTransform(S * d, 0, 0, S * d, -165 * S * d, -318 * S * d);
      const o = { mode: sk ? 'genga' : 'warna', g, amp: sk ? 2.4 : 1, tebal: .95, kertas: '#fbfaf6', lx, ly, kedip: t < kedip && !sk };
      Tokoh.badan.forEach(b => Tinta.bagian(kc, b, o));
      const gerak = r === 'merinding' ? [(g - 1) * 1.6, 0] : r === 'ketawa' ? [0, Math.abs(Math.sin(t * 9)) * -4] : r === 'mewek' ? [0, Math.max(0, Math.sin(t * 6)) * 2.4] : [0, Math.sin(t * 1.5) * 1.6];
      kc.save(); kc.translate(446 + gerak[0], 632 + gerak[1]); kc.rotate(Math.sin(t * .8) * .012); kc.translate(-446, -632); Tokoh.kepala(kc, r, { ...o, angin: Math.sin(t) * .3 }); kc.restore();
      if (!sk && f) { // cahaya film jatuh dari kiri: tepi bayangan tegas seperti cel
        const kuat = .8 + .2 * Tinta.derau(t * 5, 1, 3); c2.setTransform(1, 0, 0, 1, 0, 0); c2.globalCompositeOperation = 'source-over'; c2.clearRect(0, 0, k2.width, k2.height); c2.drawImage(k, 0, 0);
        kc.save(); kc.setTransform(S * d, 0, 0, S * d, -165 * S * d, -318 * S * d); kc.fillStyle = f.cahaya;
        kc.globalCompositeOperation = 'multiply'; kc.globalAlpha = .55; kc.fillRect(100, 300, 700, 900);
        kc.globalCompositeOperation = 'screen'; kc.globalAlpha = .26 * kuat; kc.fillRect(100, 300, 700, 900);
        const B = Tinta.lentur([478,330, 466,390, 474,440, 462,486, 470,520, 476,556, 466,574, 472,600, 452,642, 440,690, 420,730, 396,800, 372,900, 350,1010, 340,1100], false), w2 = B.map(q => [q[0] + Tinta.derau(q[1] * .02, g, 3) * 3, q[1]]);
        kc.globalCompositeOperation = 'multiply'; kc.globalAlpha = .8; kc.fillStyle = '#4b5568'; kc.beginPath(); kc.moveTo(800, 300); w2.forEach(q => kc.lineTo(q[0], q[1])); kc.lineTo(800, 1110); kc.fill();
        kc.restore(); kc.setTransform(1, 0, 0, 1, 0, 0); kc.globalAlpha = 1; kc.globalCompositeOperation = 'destination-in'; kc.drawImage(k2, 0, 0); kc.globalCompositeOperation = 'source-over';
      }
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cvm.width, cvm.height); c.drawImage(k, 0, 0);
    }
    kata();
    new IntersectionObserver(e => { const b = e[0].isIntersecting; if (b && !tampak) { tampak = true; requestAnimationFrame(gambar); } tampak = b; }).observe(cvm);
    if (TENANG) { tampak = true; }
    return { ganti(nr, nf, s, paksa) { sasaran = s; if (paksa || nr !== r || nf !== f) { if (nr !== r) ganti = TENANG ? 0 : 2; r = nr; f = nf; kata(); } } };
  })();

  window.Papan = { jamMenit, totalMenit, lama, pasak, pilih };
})();
