# Satu Film Lagi

Tiap habis nonton, Gelang lapor di sini. Orang lain bisa menitip film. Satu film tamat, satu manik di gelangnya.

HTML, CSS, dan JavaScript biasa. Tanpa library, tanpa build. Klik dua kali `index.html` untuk membuka.

## Mengubah isi

Semua isi ada di `data.js`.

- `laporan`: yang sudah ditonton, paling baru di atas. Tiap laporan jadi komik 4 panel. `tempat` menentukan ceritanya (`bioskop` atau `kamar`), `muka` mengisi panel ketiga, `kata` mengisi balon di panel terakhir.
- `titipan`: yang dititipkan orang dan belum ditonton. Masih sketsa dan maniknya masih garis pensil.
- `film`: keterangan filmnya. Gambarnya dua di `img/cut/`: `nama.jpg` (880x495) dan `nama-sketsa.jpg`.

Habis nonton satu titipan, pindahkan dari `titipan` ke `laporan`.

## Yang tersimpan di browser

Centang, laporan yang dibuat dari halaman, dan titipan dari form tersimpan di localStorage (`gelang-habis-nonton`), jadi hanya terlihat di browser itu. Form titip membuka WhatsApp dengan pesan jadi. Di pesannya ada tautan `#titip=...`, dan siapa pun yang membukanya langsung mendapat titipan itu di daftarnya. Supaya terlihat semua orang, tulis di `data.js`.

Kalau css, js, atau data diubah, naikkan angka `?v=` di `index.html`.

## Isi folder

- `js/tinta.js` mesin gambar (kuas bertekanan, garis goyang, mode cel dan pensil)
- `js/gambar.js`, `js/gambar-belakang.js`, dan `js/gambar-hp.js` (panel pamer HP) jiplakan tokoh dari gambar acuan, `js/rupa.js` pelukisnya
- `js/tokoh.js`, `js/raut.js`, `js/belakang.js` badan, kepala dan bola mata yang bergerak, tampak belakang
- `js/huruf.js` huruf judul, `js/latar.js` latar lukis dan latar pensil
- `js/isi.js` gabungan data.js dan catatan di browser
- `js/manik.js` manik dan benang, `js/strip.js` komik 4 panel, `js/kartu.js` kartu story 1080x1920
- `js/maskot.js` lembar tokoh (tiga pose dan enam muka)
- `tata.css` dan `kartu.css` tampilan: krem, kuning, hitam, kartu bersudut bulat
- `js/pembuka.js`, `js/lapor.js`, `js/papan.js`, `js/titip.js`, `js/penutup.js` tiap bagian halaman

Gambar adegan milik pembuat filmnya masing-masing (AniList dan trailer resmi di YouTube). Font Zen Kaku Gothic New dan Klee One (OFL).
