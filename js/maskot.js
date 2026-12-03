/* Lembar tokoh: balon perkenalan, tiga pose (depan, belakang, menoleh), dan enam muka. */
(function () {
  'use strict';
  const { el } = Isi, sek = document.getElementById('maskot'), TENANG = matchMedia('(prefers-reduced-motion: reduce)').matches, G = window.GambarBelakang;
  if (!sek) return;
  const kiri = el('div', 'kolom-balon'), balon = el('div', 'balon'), h = el('h2', '', 'Ini Gelang.'); h.id = 'j-maskot';
  balon.append(h, el('p', '', 'Paling sering nonton drama psikologi, yang bikin mikir sampai subuh. Habis nonton biasanya langsung pamer. Tiap film yang tamat jadi satu manik di gelangnya.'));
  const ikon = el('canvas', 'kepala-kecil'); ikon.width = ikon.height = 184; ikon.setAttribute('aria-hidden', 'true'); kiri.append(balon, ikon);
  const lembar = el('div', 'lembar-tokoh'), pose = el('div', 'pose'), raut = el('div', 'raut-baris');
  const PANAH = '<svg class="panah" viewBox="0 0 34 20" aria-hidden="true"><path d="M0 7h20V0l14 10-14 10v-7H0z" fill="currentColor"/></svg>';
  const kanvas = [];
  [['depan', 'Dari depan'], ['belakang', 'Dari belakang'], ['menoleh', 'Menoleh']].forEach((q, i) => {
    if (i) pose.insertAdjacentHTML('beforeend', PANAH);
    const f = el('figure'), cv = el('canvas'); cv.width = 400; cv.height = 600; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Gelang ' + q[1].toLowerCase()); f.append(cv, el('figcaption', '', q[1])); pose.append(f); kanvas.push([cv, q[0]]);
  });
  const muka = Tokoh.namaRaut.map(r => { const f = el('figure'), cv = el('canvas'); cv.width = cv.height = 220; cv.setAttribute('aria-hidden', 'true'); f.append(cv, el('figcaption', '', r)); raut.append(f); return [cv, r]; });
  lembar.append(pose, raut); sek.append(kiri, lembar);

  // satu pose: ruang tokoh x 110..710, y 290..1190
  function lukisPose(cv, jenis, g, t) {
    const c = cv.getContext('2d'), s = cv.width / 600, o = { mode: 'warna', g, amp: 1, tebal: .8, kedip: (t % 3.4) < .14, lx: 0, ly: 0 };
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.setTransform(s, 0, 0, s, -110 * s, -290 * s);
    if (jenis === 'depan') { Tokoh.badan.forEach(b => Tinta.bagian(c, b, o)); Tokoh.kepala(c, 'senyum', o); return; }
    // warna siang, jadi pakai jiplakan langsung tanpa palet malam
    Rupa.lukis(c, G.badan, o); Tinta.bagian(c, { isi: [Rupa.WARNA.S, [380,590, 452,590, 458,630, 452,654, 380,654, 374,630]], garis: [] }, o);
    if (jenis === 'belakang') { Rupa.lukis(c, G.kepala0, o); Rupa.lukis(c, G.kerah0, o); } else { Rupa.lukis(c, G.kepala2, o); Rupa.lukis(c, G.kerah2, o); }
  }
  let tampak = false, tik = -1;
  function jalan(ms) {
    if (!tampak) return; if (!TENANG) requestAnimationFrame(jalan); const t = ms / 1000, n = Math.floor(t * 6); if (n === tik) return; tik = n; const g = n % 3;
    kanvas.forEach(k => lukisPose(k[0], k[1], g, t + kanvas.indexOf(k)));
    muka.forEach((k, i) => Bingkai.muka(k[0], k[1], { g: (g + i) % 3 }));
    Bingkai.muka(ikon, 'senyum', { g });
  }
  new IntersectionObserver(e => { const b = e[e.length - 1].isIntersecting; if (b && !tampak) { tampak = true; tik = -1; requestAnimationFrame(jalan); } tampak = b; }, { rootMargin: '80px' }).observe(sek);
})();
