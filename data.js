/* ============================================================
   SEMUA ISI ADA DI FILE INI.

   status : 'sudah'  -> gambarnya dicat penuh
            'sedang' -> dicat separuh
            'antre'  -> masih sketsa pensil
   muka   : senyum | ketawa | mewek | bengong | mikir | merinding
   cahaya : warna cahaya film yang jatuh ke mukanya
   gambar : nama file di img/cut/ (butuh dua: nama.jpg dan nama-sketsa.jpg)
   menit  : durasi satu film / satu episode.  episode: isi kalau serial
   ============================================================ */
window.DATA = {
  nama: '',                       // isi nama panggilan, muncul di pojok kiri atas
  kalimat: 'Daftar tontonan. Kebanyakan bikin mikir sampai subuh.',

  // film yang tampil besar di "Baru tamat" (pakai id)
  baru: 'lookback',
  baruCatatan: 'baru tamat, langsung pamer.',
  baruGambar: ['lookback-meja', 'lookback', 'lookback-noleh'],
  baruIsi: 'Fujino jago bikin komik strip buat koran sekolah, sampai gambar Kyomoto, anak yang tidak pernah masuk kelas, muncul di sebelahnya. Dari iri jadi teman, dari teman jadi bertahun-tahun duduk membelakangi pintu dan menggambar. Lalu satu hari semuanya berhenti.',
  kutipan: 'Kalau begitu, kenapa Fujino menggambar?',
  kutipanDari: 'Kyomoto, Look Back',

  film: [
    { id: 'lookback', judul: 'Look Back', asli: 'ルックバック', tahun: 2024, sutradara: 'Kiyotaka Oshiyama', studio: 'Studio Durian', menit: 58, status: 'sudah', muka: 'mewek', cahaya: '#b9cf5a', gambar: 'lookback', trailer: 'H6HOnlTnVwc',
      isi: 'Dua anak, dua meja, satu komik. Tentang kenapa orang terus menggambar.' },
    { id: 'lookback26', judul: 'Look Back (live action)', asli: 'ルックバック', tahun: 2026, sutradara: 'Hirokazu Kore-eda', studio: 'K2 Pictures', menit: 100, status: 'sudah', muka: 'mewek', cahaya: '#e0a872', gambar: 'lookback26', trailer: 'uqA6_UdBjMU',
      isi: 'Cerita yang sama, kali ini orang sungguhan, dan 42 menit lebih panjang.' },
    { id: 'koe', judul: 'A Silent Voice', asli: '聲の形', tahun: 2016, sutradara: 'Naoko Yamada', studio: 'Kyoto Animation', menit: 130, status: 'antre', muka: 'mewek', cahaya: '#8fc4d6', gambar: 'koe', trailer: 'Sy4bPCuzfiQ',
      isi: 'Mantan perundung mencari lagi gadis tuli yang dulu ia sakiti, padahal menatap muka orang saja ia sudah tidak sanggup.' },
    { id: 'perfect', judul: 'Perfect Blue', asli: 'PERFECT BLUE', tahun: 1998, sutradara: 'Satoshi Kon', studio: 'Madhouse', menit: 82, status: 'antre', muka: 'merinding', cahaya: '#d0455a', gambar: 'perfect', trailer: 'UXQraSkOOGs',
      isi: 'Idola pop pindah jadi aktris. Ada yang menulis buku hariannya, dan isinya lebih tahu dari dia sendiri.' },
    { id: 'takopi', judul: "Takopi's Original Sin", asli: 'タコピーの原罪', tahun: 2025, sutradara: 'Shinya Iino', studio: 'Enishiya', menit: 23, episode: 6, status: 'antre', muka: 'bengong', cahaya: '#f08fb4', gambar: 'takopi', trailer: 'SUhYB0W7gM0',
      isi: 'Alien lucu ingin bikin seorang anak tersenyum. Semakin dia menolong, semakin gelap jadinya.' },
    { id: 'monster', judul: 'Monster', asli: 'MONSTER', tahun: 2004, sutradara: 'Masayuki Kojima', studio: 'Madhouse', menit: 24, episode: 74, status: 'antre', muka: 'mikir', cahaya: '#d99a4e', gambar: 'monster', trailer: '',
      isi: 'Dokter bedah menyelamatkan seorang anak. Bertahun-tahun kemudian anak itu membunuh orang, dan ia merasa harus mengejarnya.' },
    { id: 'lion', judul: 'March Comes in Like a Lion', asli: '3月のライオン', tahun: 2016, sutradara: 'Akiyuki Shinbo', studio: 'Shaft', menit: 25, episode: 22, status: 'antre', muka: 'senyum', cahaya: '#7fd0e6', gambar: 'lion', trailer: 'ZL5nnx4vd7k',
      isi: 'Pecatur shogi muda yang tinggal sendirian pelan-pelan dapat meja makan untuk pulang.' },
    { id: 'nhk', judul: 'Welcome to the N.H.K.', asli: 'NHKにようこそ!', tahun: 2006, sutradara: 'Yusuke Yamamoto', studio: 'Gonzo', menit: 24, episode: 24, status: 'antre', muka: 'ketawa', cahaya: '#a8cf6a', gambar: 'nhk', trailer: 'awEVT7CtkFc',
      isi: 'Pengangguran yang tidak pernah keluar kamar yakin hidupnya hancur gara-gara konspirasi stasiun TV. Lucunya pahit.' },
    { id: 'paranoia', judul: 'Paranoia Agent', asli: '妄想代理人', tahun: 2004, sutradara: 'Satoshi Kon', studio: 'Madhouse', menit: 24, episode: 13, status: 'antre', muka: 'merinding', cahaya: '#9aa884', gambar: 'paranoia', trailer: 'eCEkZP2pGQw',
      isi: 'Anak bersepatu roda memukul orang dengan tongkat bengkok. Anehnya, korbannya justru terlihat lega.' },
    { id: 'kaibutsu', judul: 'Monster', asli: '怪物', tahun: 2023, sutradara: 'Hirokazu Kore-eda', studio: 'Toho, Gaga', menit: 126, status: 'antre', muka: 'mikir', cahaya: '#5f8f94', gambar: 'kaibutsu', trailer: 'lA9ADgHQ3yk',
      isi: 'Satu kejadian di sekolah, diceritakan tiga kali. Tiap kali, yang kita kira monster berubah.' },
    { id: 'aftersun', judul: 'Aftersun', asli: '', tahun: 2022, sutradara: 'Charlotte Wells', studio: 'A24', menit: 101, status: 'antre', muka: 'mewek', cahaya: '#e2b35c', gambar: 'aftersun', trailer: 'G9jOaggGPKQ',
      isi: 'Liburan ayah dan anak lewat rekaman handycam lama. Baru dimengerti dua puluh tahun kemudian.' },
  ],
};
