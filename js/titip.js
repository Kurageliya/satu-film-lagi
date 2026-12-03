/* Titip film: secarik kertas, satu kalimat rumpang, satu manik kosong yang menggantung. */
(function () {
  'use strict';
  const { el } = Isi, sek = document.getElementById('titip');
  const h = Bingkai.judul('j-titip', 'Titip film', 'TITIP|FILM', '#26262a');
  const kiri = el('div', 'titip-kiri'); kiri.append(h, el('p', '', 'Punya film yang harus Gelang tonton? Isi kertasnya. Nanti WhatsApp terbuka dan kamu tinggal pilih kontaknya.'));
  const fm = el('form', 'slip'); fm.noValidate = true;
  const isian = (nama, contoh, maks, label) => { const i = el('input'); i.type = 'text'; i.name = nama; i.placeholder = contoh; i.maxLength = maks; i.autocomplete = 'off'; i.setAttribute('aria-label', label); return i; };
  const jd = isian('judul', 'judul filmnya', 60, 'Judul film'), al = isian('alasan', 'alasannya', 90, 'Alasan'), dr = isian('dari', 'namamu', 24, 'Namamu');
  const p1 = el('p', 'baris-slip'), p2 = el('p', 'baris-slip'), p3 = el('p', 'baris-slip'); p1.append(el('span', '', 'Gel, coba nonton'), jd); p2.append(el('span', '', 'soalnya'), al); p3.append(el('span', '', 'Dari'), dr);
  const ok = el('button', 'tombol', 'Titip lewat WhatsApp'); ok.type = 'submit'; const salah = el('p', 'salah'); salah.setAttribute('role', 'alert'); const hasil = el('p', 'hasil-titip'); hasil.setAttribute('aria-live', 'polite');
  fm.append(p1, p2, p3, salah, ok, hasil);
  const gantung = el('canvas', 'gantung'); gantung.setAttribute('aria-hidden', 'true');
  const dalam = el('div', 'dalam-titip'); dalam.append(kiri, fm, gantung); sek.append(el('span', 'pil', 'Satu film lagi?'), dalam); h.pasang();

  let contoh = { id: 'kosong', manik: ['#8a8a8e', 'titik'] }, terakhir = '';
  const tali = Manik.Tali(gantung, { isi: () => [{ f: contoh, penuh: false, kunci: 'contoh' }], r: W => W < 150 ? 25 : 40, ujung: W => [[W / 2, -4], null], ekor: H => H * .52, tebal: 4.4, angin: 2.2, tegak: true, ikat: false });
  jd.addEventListener('input', () => { const s = Isi.potong(jd.value, 60); salah.textContent = ''; const f = s ? Isi.contoh({ judul: s }) : null, n = f ? f.manik[1] : ''; contoh = f ? { id: 'c' + f.manik.join(''), manik: f.manik } : { id: 'kosong', manik: ['#8a8a8e', 'titik'] }; if (n !== terakhir) tali.dorong(-1.6); terakhir = n; tali.segar(); });
  dr.addEventListener('input', () => { salah.textContent = ''; });

  fm.addEventListener('submit', e => {
    e.preventDefault(); const q = { judul: Isi.potong(jd.value, 60), alasan: Isi.potong(al.value, 90), dari: Isi.potong(dr.value, 24) };
    if (!q.judul) { salah.textContent = 'Judul filmnya belum diisi.'; jd.focus(); return; }
    if (!q.dari) { salah.textContent = 'Namamu belum diisi, nanti Gelang bingung ini dari siapa.'; dr.focus(); return; }
    const r = Isi.titip(q), web = /^https?:/.test(location.protocol) ? location.origin + location.pathname : '';
    const teks = 'Gel, coba nonton ' + q.judul + (q.alasan ? ', soalnya ' + q.alasan.replace(/[.!?]+$/, '') : '') + '. Dari ' + q.dari + '.' + (web ? '\n\nMasukkan ke daftar: ' + web + '#titip=' + Isi.kode(q) : '');
    const url = 'https://wa.me/?text=' + encodeURIComponent(teks); window.open(url, '_blank', 'noopener');
    hasil.textContent = ''; const li = el('a', '', 'Lihat di daftar titipan'); li.href = '#f-' + r.f.id;
    hasil.append(el('span', '', r.lama ? r.f.judul + ' sudah ada di daftar, tapi tetap bisa kamu kirim. ' : 'Maniknya sudah masuk ke gelang. '), li, el('span', '', '. WhatsApp tidak terbuka? '), (() => { const a = el('a', '', 'Klik di sini'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; return a; })(), el('span', '', '.'));
    fm.reset(); contoh = { id: 'kosong', manik: ['#8a8a8e', 'titik'] }; tali.segar(); tali.dorong(2.4);
  });

  // dibuka dari tautan titipan: langsung masuk daftar di browser ini
  function dariTautan() {
    const m = location.hash.match(/^#titip=([\w-]{4,600})$/); if (!m) return; const q = Isi.baca(m[1]); history.replaceState(null, '', location.pathname + location.search); if (!q) return;
    const r = Isi.titip(q); if (!r) return; setTimeout(() => { const t = document.getElementById('f-' + r.f.id); if (t) { t.scrollIntoView({ block: 'center' }); t.classList.add('baru-masuk'); setTimeout(() => t.classList.remove('baru-masuk'), 4200); } }, 500);
  }
  dariTautan(); addEventListener('hashchange', dariTautan);
})();
