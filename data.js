/* ============================================================
   SEMUA ISI ADA DI FILE INI.

   laporan : film yang sudah ditonton, yang paling baru di atas
     tempat  : 'bioskop' | 'kamar'   -> menentukan cerita komik 4 panelnya
     muka    : senyum | ketawa | mewek | bengong | mikir | merinding
     kata    : komentar Gelang, muncul di panel terakhir (boleh kosong)
     catatan : coretan merah di bawah keterangan (boleh kosong)
     gambar  : 1 sampai 3 nama file di img/cut/

   titipan : film yang dititipkan orang, belum ditonton
     dari    : siapa yang titip
     alasan  : kenapa harus ditonton
     muka    : tebakan muka Gelang nanti

   film    : keterangan filmnya
     gambar  : nama file di img/cut/ (butuh dua: nama.jpg dan nama-sketsa.jpg)
     cahaya  : warna cahaya film yang jatuh ke mukanya
     manik   : [warna, corak]  corak: tartan | empat | titik | ombak | belang | silang | surya
     menit   : durasi satu film / satu episode.  episode: isi kalau serial

   Habis nonton satu titipan? Pindahkan dari "titipan" ke "laporan".
   ============================================================ */
window.DATA = {
  nama: 'Gelang',
  judul: ['SATU', 'FILM', 'LAGI'],   // huruf besar, satu kata satu baris
  kalimat: 'Tiap habis nonton, Gelang lapor di sini.',

  laporan: [
    { id: 'lookback26', tempat: 'bioskop', muka: 'mewek', kata: '', catatan: 'baru tamat, langsung pamer.',
      gambar: ['lookback26-meja', 'lookback26-toko', 'lookback26-senja'] },
    { id: 'lookback', tempat: 'kamar', muka: 'bengong', kata: '', catatan: '',
      gambar: ['lookback-meja', 'lookback', 'lookback-noleh'] },
  ],

  titipan: [
    { id: 'kaibutsu', dari: 'yang bikin web', alasan: 'Kore-eda juga, tiga tahun sebelum Look Back.', muka: 'mikir' },
    { id: 'koe', dari: 'yang bikin web', alasan: 'Soal menyesal dan telat minta maaf.', muka: 'mewek' },
    { id: 'perfect', dari: 'yang bikin web', alasan: 'Kalau mau yang psikologinya keras. Jangan ditonton malam.', muka: 'merinding' },
    { id: 'takopi', dari: 'yang bikin web', alasan: 'Kelihatannya lucu. Cuma kelihatannya.', muka: 'bengong' },
    { id: 'aftersun', dari: 'yang bikin web', alasan: 'Pelan sekali, lalu kena di lima menit terakhir.', muka: 'mewek' },
  ],

  kutipan: 'Kalau begitu, kenapa Fujino menggambar?',
  kutipanDari: 'Kyomoto, Look Back',

  film: [
    { id: 'lookback26', judul: 'Look Back (live action)', asli: 'ルックバック', tahun: 2026, sutradara: 'Hirokazu Kore-eda', studio: 'K2 Pictures', menit: 100, cahaya: '#e0a872', manik: ['#b8402f', 'tartan'], gambar: 'lookback26', trailer: 'LOe50GisVJ8',
      isi: 'Fujino jago bikin komik strip buat koran sekolah, sampai gambar Kyomoto, anak yang tidak pernah masuk kelas, muncul di sebelahnya. Dari iri jadi teman, lalu bertahun-tahun menggambar di satu meja. Di versi Kore-eda musimnya ikut lewat: salju, hujan, laut. Lalu satu hari semuanya berhenti.' },
    { id: 'lookback', judul: 'Look Back', asli: 'ルックバック', tahun: 2024, sutradara: 'Kiyotaka Oshiyama', studio: 'Studio Durian', menit: 58, cahaya: '#b9cf5a', manik: ['#a9c24a', 'empat'], gambar: 'lookback', trailer: 'H6HOnlTnVwc',
      isi: 'Versi animenya, 42 menit lebih pendek. Punggung di depan meja, jendela yang ganti musim, dan garis pensil yang sengaja dibiarkan kasar.' },
    { id: 'kaibutsu', judul: 'Monster', asli: '怪物', tahun: 2023, sutradara: 'Hirokazu Kore-eda', studio: 'Toho, Gaga', menit: 126, cahaya: '#5f8f94', manik: ['#4f868c', 'titik'], gambar: 'kaibutsu', trailer: 'lA9ADgHQ3yk',
      isi: 'Satu kejadian di sekolah, diceritakan tiga kali. Tiap kali, yang kita kira monster berubah.' },
    { id: 'koe', judul: 'A Silent Voice', asli: '聲の形', tahun: 2016, sutradara: 'Naoko Yamada', studio: 'Kyoto Animation', menit: 130, cahaya: '#8fc4d6', manik: ['#7fb8cf', 'ombak'], gambar: 'koe', trailer: 'Sy4bPCuzfiQ',
      isi: 'Mantan perundung mencari lagi gadis tuli yang dulu ia sakiti, padahal menatap muka orang saja ia sudah tidak sanggup.' },
    { id: 'perfect', judul: 'Perfect Blue', asli: 'PERFECT BLUE', tahun: 1998, sutradara: 'Satoshi Kon', studio: 'Madhouse', menit: 82, cahaya: '#d0455a', manik: ['#c93a50', 'belang'], gambar: 'perfect', trailer: 'UXQraSkOOGs',
      isi: 'Idola pop pindah jadi aktris. Ada yang menulis buku hariannya, dan isinya lebih tahu dari dia sendiri.' },
    { id: 'takopi', judul: "Takopi's Original Sin", asli: 'タコピーの原罪', tahun: 2025, sutradara: 'Shinya Iino', studio: 'Enishiya', menit: 23, episode: 6, cahaya: '#f08fb4', manik: ['#ee8cb1', 'silang'], gambar: 'takopi', trailer: 'SUhYB0W7gM0',
      isi: 'Alien lucu ingin bikin seorang anak tersenyum. Semakin dia menolong, semakin gelap jadinya.' },
    { id: 'aftersun', judul: 'Aftersun', asli: '', tahun: 2022, sutradara: 'Charlotte Wells', studio: 'A24', menit: 101, cahaya: '#e2b35c', manik: ['#e6b04c', 'surya'], gambar: 'aftersun', trailer: 'G9jOaggGPKQ',
      isi: 'Liburan ayah dan anak lewat rekaman handycam lama. Baru dimengerti dua puluh tahun kemudian.' },
  ],
};
