# GMIM Martin Luther Warembungan

Website informasi jemaat GMIM Martin Luther Warembungan. Situs ini menyajikan profil gereja, jadwal ibadah, pelayanan kategorial, berita, kegiatan, galeri, dan konten rohani.

## Profil Website

- **Nama jemaat:** GMIM Martin Luther Warembungan
- **Sinode:** Gereja Masehi Injili di Minahasa (GMIM)
- **Wilayah:** Warembungan
- **Alamat:** Jalan Parigi, Desa Warembungan Jaga XII, Kecamatan Pineleng, Kabupaten Minahasa, Sulawesi Utara
- **Telepon/WhatsApp:** +62 853-9997-3335
- **Tahun berdiri:** Diperkirakan sekitar 31 Oktober 2010; perlu konfirmasi dengan data resmi jemaat.

Website dibuat menggunakan HTML, CSS, dan JavaScript vanilla. Konten utama disimpan sebagai data statis di `data/site-data.js`.

## Halaman dan Fitur

### Beranda

`index.html` memuat sambutan, profil singkat gereja, ayat harian, jadwal ibadah, akses cepat, kegiatan terbaru, serta berita dan warta terbaru.

### Profil Gereja

`about.html` memuat sejarah, visi dan misi, identitas gereja, profil pendeta, struktur organisasi, lingkup pelayanan, dan pratinjau direktori pelayan.

### Jadwal Ibadah

`worship.html` memuat jadwal ibadah, informasi pelayanan kategorial, ibadah khusus, petugas ibadah, serta lokasi gereja.

Jadwal yang saat ini dicantumkan:

| Ibadah | Jadwal |
|---|---|
| Ibadah Minggu | Setiap Minggu, pukul 09.00 WITA |
| Ibadah Kolom | Setiap Kamis, pukul 19.30 WITA |
| Ibadah BIPRA/kategorial | Selain ibadah kolom, termasuk Pemuda, Remaja, Anak, W/KI, P/KB, Lansia, dan lainnya; mengikuti jadwal masing-masing kategori |
| Ibadah Akhir Tahun | 31 Desember 2026, pukul 22.30 WITA |
| Ibadah Tahun Baru | 1 Januari 2027, pukul 09.00 WITA |
| Ibadah Tahun Baru | 2 Januari 2027, pukul 09.00 WITA |

### Kategorial dan Pelayanan

`ministries.html` menampilkan kategori pelayanan. Halaman khusus tersedia untuk:

- Pelayanan Anak (ASM) — `ministries/anak.html`
- Remaja — `ministries/remaja.html`
- Pemuda — `ministries/pemuda.html`
- Wanita/Kaum Ibu (W/KI) — `ministries/wanita.html`
- Pria/Kaum Bapa (P/KB) — `ministries/pria.html`
- Lansia — `ministries/lansia.html`
- KPDP, Diakonia, dan kelompok pelayanan lainnya — `ministries/komisi.html`

Halaman-halaman tersebut menyediakan ruang untuk deskripsi pelayanan, kegiatan, informasi, dan dokumentasi.

### Direktori Pelayan

`pelayan.html` menampilkan direktori Pendeta, Penatua, Diaken/Syamas, Komisi Kategorial, Perangkat Pelayanan, serta Pegawai dan Petugas.

- Filter berdasarkan kelompok pelayan.
- Modal untuk melihat profil.
- Foto profil dapat ditambah, diganti, atau dihapus.
- Foto kustom disimpan di `localStorage` browser yang digunakan dan tidak disinkronkan ke perangkat pengunjung lain.

### Kegiatan

`events.html` dan `events/event-detail.html` menyediakan:

- Daftar kegiatan mendatang dan arsip kegiatan.
- Filter berdasarkan status, kategori, dan tahun.
- Halaman detail dengan tanggal, lokasi, deskripsi, album foto, dan video.
- Carousel foto dan tampilan foto fullscreen.
- Pemutaran video.
- Berbagi kegiatan melalui WhatsApp dan menyalin tautan kegiatan.

### Berita dan Warta Jemaat

`news.html` dan `news/article-detail.html` menyediakan kategori Berita, Pengumuman, Warta Jemaat, Renungan Mingguan, Hari Raya, dan Artikel Rohani.

- Filter berita berdasarkan kategori.
- Halaman detail artikel.
- Tombol untuk menyalin tautan artikel.
- Bagian untuk arsip warta jemaat; tautan PDF perlu ditambahkan jika dokumen tersedia.

### Galeri

`gallery.html` menyediakan galeri foto, video, dan album kegiatan.

- Filter berdasarkan jenis media dan kategori.
- Foto dapat dilihat dalam dialog fullscreen.
- Video dapat diputar langsung.
- Album kegiatan mengarah ke arsip kegiatan.

### Bible & Spiritual Content

`bible.html` menyediakan ayat harian, renungan harian, rencana baca Alkitab mingguan, pesan rohani, dan kumpulan ayat berdasarkan tema. Ayat harian dipilih dari data yang tersedia berdasarkan tanggal.

### Kontak dan Lokasi

`contact.html` menyediakan alamat gereja, peta Google Maps, tautan navigasi, telepon, WhatsApp, email, tautan media sosial, dan formulir pesan/permohonan doa.

**Formulir kontak saat ini hanya berupa frontend HTML dan belum terhubung ke backend atau layanan pengiriman pesan.**

## Fitur Umum

- Navigasi responsif dengan menu mobile.
- Placeholder gambar otomatis ketika foto belum tersedia.
- Tampilan responsif untuk desktop dan perangkat mobile.
- Konten kegiatan, berita, galeri, ayat, informasi gereja, dan direktori pelayan disimpan pada `data/site-data.js`.

## Teknologi

- HTML5
- CSS
- JavaScript vanilla
- Node.js untuk server lokal

## Menjalankan Secara Lokal

Pastikan Node.js tersedia, lalu jalankan dari folder proyek:

```bash
npm run dev
```

Server berjalan di `http://localhost:3000/`. Alternatifnya, buka `index.html` langsung di browser.

## Struktur Proyek

```text
martinluther/
├── assets/
│   ├── images/
│   └── videos/
├── css/
│   └── styles.css
├── data/
│   └── site-data.js
├── events/
│   └── event-detail.html
├── js/
│   └── main.js
├── ministries/
│   ├── anak.html
│   ├── komisi.html
│   ├── lansia.html
│   ├── pemuda.html
│   ├── pria.html
│   ├── remaja.html
│   └── wanita.html
├── news/
│   └── article-detail.html
├── about.html
├── bible.html
├── contact.html
├── events.html
├── gallery.html
├── index.html
├── ministries.html
├── news.html
├── pelayan.html
├── server.js
├── worship.html
└── package.json
```

## Catatan Pengembangan

- Situs ini berupa website statis dan belum memiliki CMS/admin, autentikasi, backend formulir, atau API.
- Beberapa jadwal kategorial, nama pelayan, foto, berita, renungan, dan dokumentasi masih berupa placeholder atau contoh dan perlu diperbarui dengan data resmi.
- Pastikan alamat email, tautan media sosial, lokasi peta, dan informasi kontak sudah sesuai sebelum situs dipublikasikan.
- Tambahkan foto dan video jemaat ke folder `assets/images/` dan `assets/videos/`.
