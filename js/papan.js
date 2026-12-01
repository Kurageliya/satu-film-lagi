/* Daftar titipan: sketsa sampai ditonton. Dicentang -> dicat -> bisa dibuatkan laporan. */
(function () {
  'use strict';
  const { el, titipan } = Isi, TENANG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SVG_CENTANG = '<svg viewBox="0 0 44 44" aria-hidden="true"><path class="lingkar" pathLength="1" d="M23 5C12 4 5 12 5 22c0 10 8 17 18 17 9 0 16-7 16-17C39 12 33 6 24 5c-3 0-6 0-9 2"/><path class="contreng" pathLength="1" d="M12 23c4 2 6 5 8 9 4-10 9-17 17-25"/></svg>';
  const sek = document.getElementById('papan');
  const atas = el('div', 'atas-papan'), h = Bingkai.judul('j-papan', 'Titipan', 'TITIPAN', '#c8341f');
  const ket = el('div', 'ket-papan'); ket.append(el('p', '', 'Film yang dititipkan ke Gelang. Masih sketsa sampai dia menontonnya, sorot untuk mengintip warnanya. Habis nonton, klik lingkaran di bawah maniknya.'));
  atas.append(h, ket);
  const tata = el('div', 'tata'), lembar = el('div', 'ekonte'), ol = el('ol'); lembar.append(ol);
  const kakiL = el('p', 'kaki-ekonte'); lembar.append(kakiL);
  const sisi = el('aside', 'sisi'); sisi.setAttribute('aria-hidden', 'true'); const kp = el('div', 'genga'), cvm = el('canvas'), capt = el('p', 'kata'); kp.append(Bingkai.pasak(), cvm, capt); sisi.append(kp);
  tata.append(lembar, sisi); sek.append(atas, tata); h.pasang();

  let panel = null; const baris = {}, d = Math.min(2, devicePixelRatio || 1);
  const simpan = {}; function mukaKecil(r, u) { const k = r + u; if (!simpan[k]) { const c = el('canvas'); c.width = c.height = u; Bingkai.muka(c, r, {}); simpan[k] = c.toDataURL(); } return simpan[k]; }

  function buatBaris(f) {
    const li = el('li', 'cut'); li.dataset.id = f.id; if (!document.getElementById('f-' + f.id)) li.id = 'f-' + f.id;
    const no = el('button', 'no'); no.type = 'button'; const mk = el('canvas', 'manik-baris'); mk.width = mk.height = 56 * d; no.append(mk); no.insertAdjacentHTML('beforeend', SVG_CENTANG); no.setAttribute('aria-label', f.judul + ' sudah ditonton');
    const b = Bingkai.gambar(f, null, 'Adegan ' + f.judul, true);
    const isi = el('div', 'kol-isi'), hj = el('h3', '', f.judul); if (f.asli && f.asli.toLowerCase() !== f.judul.toLowerCase()) hj.append(Bingkai.asli(f.asli)); isi.append(hj);
    if (f.alasan) isi.append(el('p', 'alasan', f.alasan)); if (f.isi) isi.append(el('p', '', f.isi));
    if (f.sutradara) isi.append(el('p', 'staf', [f.sutradara, f.studio, f.tahun].filter(Boolean).join(', ')));
    const kaki = el('p', 'kaki'); kaki.append(el('span', 'cap', f.dari ? 'dari ' + f.dari : 'titipan'));
    if (f.trailer) kaki.append(Bingkai.tautan('', 'trailer', 'https://www.youtube.com/watch?v=' + f.trailer, 'Trailer ' + f.judul));
    if (f.sendiri) { const x = el('button', 'teks', 'hapus'); x.type = 'button'; x.setAttribute('aria-label', 'Hapus titipan ' + f.judul); x.onclick = () => Isi.cabut(f.id); kaki.append(x); }
    isi.append(kaki);
    const w = el('p', 'kol-waktu'); w.append(el('span', '', Isi.lama(f)));
    const m = el('img', 'kol-muka'); m.alt = ''; m.src = mukaKecil(f.muka, 180);
    li.append(no, b, isi, w, m); let form = null;
    const status = () => {
      const s = Isi.sudah(f.id); li.classList.toggle('sudah', s); li.classList.toggle('antre', !s); no.setAttribute('aria-pressed', s);
      const c = mk.getContext('2d'); c.setTransform(d, 0, 0, d, 28 * d, 28 * d); c.clearRect(-28, -28, 56, 56); Manik.gambarManik(c, f.manik[0], f.manik[1], 21, s, 0, Isi.acakDari(f.id) % 97);
    };
    status();
    no.addEventListener('click', () => {
      const ya = !Isi.sudah(f.id); li.classList.remove('intip', 'masuk'); li.classList.add('ulang'); Isi.centang(f.id, ya); void li.offsetWidth; li.classList.remove('ulang'); li.classList.add('masuk');
      if (panel) panel.ganti(f.muka, f, b, true);
      if (form) { form.remove(); form = null; } if (ya) { form = formLapor(f, () => { if (form) form.remove(); form = null; }); li.append(form); }
    });
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { if (!Isi.sudah(f.id)) li.classList.add('intip'); if (panel) panel.ganti(f.muka, f, b); } });
    li.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') li.classList.remove('intip'); });
    li.addEventListener('focusin', () => panel && panel.ganti(f.muka, f, b));
    b.addEventListener('click', () => { if (!Isi.sudah(f.id) && matchMedia('(hover:none)').matches) li.classList.toggle('intip'); });
    Bingkai.amati(li); return { li, status };
  }
  let nf = 0;
  function formLapor(f, tutup) {
    const fm = el('form', 'isi-lapor'), n = ++nf; let muka = f.muka;
    const g1 = el('fieldset'); g1.append(el('legend', '', 'Mukanya pas kredit jalan?')); const sr = el('div', 'saring');
    Isi.RAUT.forEach(r => { const lb = el('label', 'muka'), ip = el('input'); ip.type = 'radio'; ip.name = 'muka' + n; ip.value = r; ip.checked = r === f.muka; ip.onchange = () => { muka = r; if (panel) panel.ganti(r, f, fm, true); }; const im = el('img'); im.src = mukaKecil(r, 180); im.alt = ''; lb.append(ip, im, el('span', '', r)); sr.append(lb); }); g1.append(sr);
    const g2 = el('fieldset'); g2.append(el('legend', '', 'Nonton di mana?')); const dm = el('div', 'pilihan'); [['kamar', 'di kamar'], ['bioskop', 'di bioskop']].forEach((q, i) => { const lb = el('label'), ip = el('input'); ip.type = 'radio'; ip.name = 'tempat' + n; ip.value = q[0]; ip.checked = !i; lb.append(ip, el('span', '', q[1])); dm.append(lb); }); g2.append(dm);
    const lk = el('label', 'kata-lapor', 'Satu kalimat, kalau ada'), kt = el('input'); kt.type = 'text'; kt.maxLength = 70; kt.autocomplete = 'off'; lk.append(kt); g2.append(lk);
    const ak = el('p', 'aksi'), ok = el('button', 'tombol', 'Bikin laporannya'), nt = el('button', 'teks', 'Nanti saja'); ok.type = 'submit'; nt.type = 'button'; nt.onclick = tutup; ak.append(ok, nt); g2.append(ak); fm.append(g1, g2);
    fm.addEventListener('submit', e => { e.preventDefault(); const tempat = fm.querySelector('[name=tempat' + n + ']:checked').value, kata = kt.value; tutup(); Isi.lapor(f.id, { muka, tempat, kata }); });
    return fm;
  }
  function susun() {
    const ada = new Set(titipan.map(f => f.id)); Object.keys(baris).forEach(id => { if (!ada.has(id)) { baris[id].li.remove(); delete baris[id]; } });
    titipan.forEach(f => { if (!baris[f.id]) { baris[f.id] = buatBaris(f); ol.append(baris[f.id].li); } const q = baris[f.id]; q.status(); const lain = document.getElementById('f-' + f.id); if (!lain) q.li.id = 'f-' + f.id; else if (lain !== q.li) q.li.removeAttribute('id'); });
    const belum = titipan.filter(f => !Isi.sudah(f.id)), mnt = belum.reduce((a, f) => a + Isi.totalMenit(f), 0); kakiL.textContent = '';
    kakiL.append(el('span', '', belum.length ? belum.length + ' titipan belum ditonton' : 'titipannya habis'));
    if (Isi.adaLokal()) kakiL.append(el('span', 'simpan', 'centang dan titipanmu tersimpan di browser ini'));
    kakiL.append(el('span', '', mnt ? Isi.jamMenit(mnt) + ' kalau tidak tidur' : ''));
  }
  // baris dan laporan memakai id yang sama; kalau laporannya ada, id dipegang laporan
  document.addEventListener('isi-berubah', e => { const q = baris[e.detail.id]; if (q) q.li.removeAttribute('id'); susun(); });
  susun();

  // ---------- panel: dia ikut nonton ----------
  if (matchMedia('(min-width:1080px)').matches && titipan.length) panel = (function () {
    const LW = 340, LH = 420; cvm.width = LW * d; cvm.height = LH * d; cvm.style.width = LW + 'px'; cvm.style.height = LH + 'px';
    const c = cvm.getContext('2d'), k = el('canvas'); k.width = cvm.width; k.height = cvm.height; const kc = k.getContext('2d'), k2 = el('canvas'); k2.width = k.width; k2.height = k.height; const c2 = k2.getContext('2d');
    let f = titipan[0], r = f.muka, sasaran = null, tampak = false, tik = -1, kedip = 0, lagi = 3, lx = -3, ly = 0, ganti = 0;
    const S = LW / 560;
    function kata() { capt.innerHTML = ''; capt.append(el('b', '', r), el('span', '', (Isi.sudah(f.id) ? 'habis nonton ' : 'tebakan buat ') + f.judul)); }
    function gambar(ms) {
      if (!tampak) return; if (!TENANG) requestAnimationFrame(gambar); const t = ms / 1000, n = Math.floor(t * 10); if (n === tik) return; tik = n; const g = n % 3;
      if (t > lagi) { kedip = t + .15; lagi = t + 2 + Math.random() * 3; }
      let tx = -3, ty = 0; if (sasaran && sasaran.isConnected) { const a = sasaran.getBoundingClientRect(), b = cvm.getBoundingClientRect(); ty = Math.max(-2.4, Math.min(2.4, ((a.top + a.height / 2) - (b.top + b.height * .42)) / 130)); tx = -3.4; }
      lx += (tx - lx) * .4; ly += (ty - ly) * .4;
      const sk = ganti > 0 ? ganti-- : 0; // dua gambar perantara: pensil dulu, lalu warna
      kc.setTransform(1, 0, 0, 1, 0, 0); kc.globalCompositeOperation = 'source-over'; kc.clearRect(0, 0, k.width, k.height); kc.setTransform(S * d, 0, 0, S * d, -165 * S * d, -304 * S * d);
      const o = { mode: sk ? 'genga' : 'warna', g, amp: sk ? 2.4 : 1, tebal: .76, kertas: '#fbfaf6', lx, ly, kedip: t < kedip && !sk && !TENANG };
      Tokoh.badan.forEach(b => Tinta.bagian(kc, b, o));
      const gerak = r === 'merinding' ? [(g - 1) * 1.6, 0] : r === 'ketawa' ? [0, Math.abs(Math.sin(t * 9)) * -4] : r === 'mewek' ? [0, Math.max(0, Math.sin(t * 6)) * 2.4] : [0, Math.sin(t * 1.5) * 1.6];
      kc.save(); kc.translate(446 + gerak[0], 632 + gerak[1]); kc.rotate(Math.sin(t * .8) * .012); kc.translate(-446, -632); Tokoh.kepala(kc, r, { ...o, angin: Math.sin(t) * .3 }); kc.restore();
      if (!sk) { // cahaya film jatuh dari kiri: tepi bayangan tegas seperti cel
        const kuat = .8 + .2 * Tinta.derau(t * 5, 1, 3); c2.setTransform(1, 0, 0, 1, 0, 0); c2.globalCompositeOperation = 'source-over'; c2.clearRect(0, 0, k2.width, k2.height); c2.drawImage(k, 0, 0);
        kc.save(); kc.setTransform(S * d, 0, 0, S * d, -165 * S * d, -304 * S * d); kc.fillStyle = f.cahaya;
        kc.globalCompositeOperation = 'multiply'; kc.globalAlpha = .55; kc.fillRect(100, 300, 700, 900);
        kc.globalCompositeOperation = 'screen'; kc.globalAlpha = .26 * kuat; kc.fillRect(100, 300, 700, 900);
        const B = Tinta.lentur([478,330, 466,390, 474,440, 462,486, 470,520, 476,556, 466,574, 472,600, 452,642, 440,690, 420,730, 396,800, 372,900, 350,1010, 340,1100], false), w2 = B.map(q => [q[0] + Tinta.derau(q[1] * .02, g, 3) * 3, q[1]]);
        kc.globalCompositeOperation = 'multiply'; kc.globalAlpha = .8; kc.fillStyle = '#4b5568'; kc.beginPath(); kc.moveTo(800, 300); w2.forEach(q => kc.lineTo(q[0], q[1])); kc.lineTo(800, 1110); kc.fill();
        kc.restore(); kc.setTransform(1, 0, 0, 1, 0, 0); kc.globalAlpha = 1; kc.globalCompositeOperation = 'destination-in'; kc.drawImage(k2, 0, 0); kc.globalCompositeOperation = 'source-over';
      }
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cvm.width, cvm.height); c.drawImage(k, 0, 0);
    }
    kata();
    new IntersectionObserver(e => { const b = e[e.length - 1].isIntersecting; if (b && !tampak) { tampak = true; requestAnimationFrame(gambar); } tampak = b; }).observe(cvm);
    return { ganti(nr, nf2, s, paksa) { sasaran = s; if (paksa || nr !== r || nf2 !== f) { if (nr !== r) ganti = TENANG ? 0 : 2; r = nr; f = nf2; kata(); if (TENANG && tampak) { tik = -1; requestAnimationFrame(gambar); } } } };
  })();
  window.Papan = { lama: Isi.lama, jamMenit: Isi.jamMenit, totalMenit: Isi.totalMenit };
})();
