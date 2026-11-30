# Satu Film Lagi

Daftar tontonan dalam bentuk berkas produksi anime: kertas genga, kertas koreksi, storyboard, dan layar tancap.
HTML, CSS, dan JavaScript biasa. Tanpa library, tanpa build. Klik dua kali `index.html` untuk membuka.

## Mengubah isi

Semua isi ada di `data.js`.

- `nama`: nama panggilan, muncul di pojok kiri atas.
- `status`: `sudah` (dicat penuh), `sedang` (dicat separuh), `antre` (masih sketsa).
- `muka`: `senyum`, `ketawa`, `mewek`, `bengong`, `mikir`, `merinding`.
- `baru`: id film yang tampil besar di "Baru tamat".

Di halaman, lingkaran di bawah nomor bisa diklik untuk mencentang. Centangnya tersimpan di browser itu saja (localStorage), hanya yang beda dari `data.js`. Supaya terlihat semua orang, ubah `status` di `data.js`.

Gambar tiap film ada dua di `img/cut/`: `nama.jpg` (880x495) dan `nama-sketsa.jpg`.

Kalau css atau js diubah, naikkan angka `?v=` di `index.html`.

## Isi folder

- `js/tinta.js` mesin gambar (kuas bertekanan, garis goyang, mode cel dan genga)
- `js/tokoh.js`, `js/raut.js`, `js/belakang.js` tokoh: badan, kepala dan enam raut, tampak belakang
- `js/huruf.js` huruf judul
- `js/latar.js` latar lukis dan latar pensil
- `js/pembuka.js`, `js/papan.js`, `js/penutup.js` tiap bagian halaman

Gambar adegan milik pembuat filmnya masing-masing (AniList dan trailer resmi di YouTube). Font Zen Kaku Gothic New dan Klee One (OFL).
