/*
 * Data terpusat untuk website GMIM Martin Luther Warembungan (Base tanpa CSS).
 * Gunakan format global window.MARTIN_LUTHER_DATA agar tetap berjalan
 * saat file HTML dibuka langsung melalui file:// tanpa local server.
 *
 * Catatan: Data bertanda [Isi ...] atau "Contoh" adalah placeholder yang
 * perlu diganti dengan data resmi jemaat.
 */

window.MARTIN_LUTHER_DATA = {
  church: {
    name: "GMIM Martin Luther Warembungan",
    shortName: "Martin Luther Warembungan",
    sinode: "Gereja Masehi Injili di Minahasa (GMIM)",
    wilayah: "Wilayah Warembungan",
    wilayahMembers: ["Sion", "G-WALE", "Petra Sea", "El-Jireh Sea"],
    founded: "Sekitar 31 Oktober 2010",
    address: "Jalan Parigi, Desa Warembungan Jaga XII, Kecamatan Pineleng, Kabupaten Minahasa, Sulawesi Utara",
    phone: "+62 853-9997-3335",
    email: "[sekretariat@gmimmartinluther-warembungan.example]",
    mapsQuery: "GMIM Martin Luther Warembungan Jalan Parigi Warembungan Pineleng Minahasa",
    coordinates: "Jalan Parigi, Desa Warembungan Jaga XII, Kecamatan Pineleng, Kabupaten Minahasa, Sulawesi Utara"
  },

  /*
   * Events & Activities (arsip kegiatan, foto album, dan video)
   * status: "upcoming" | "past"
   */
  events: [
    {
      id: "pelantikan-pengurus-gereja-2026",
      title: "Pelantikan Komisi BIPRA, Penasehat Jemaat, KKPJ, Komisi Kerja, Kostor, dan Pegawai Gereja",
      status: "past",
      category: "Pelantikan",
      year: 2026,
      date: "2026-12-27",
      dateLabel: "Minggu, 27 Desember 2026",
      time: "12:39 WITA",
      location: "Gedung Gereja GMIM Martin Luther Warembungan",
      summary: "Dokumentasi pelantikan Komisi BIPRA, Penasehat Jemaat, KKPJ, Komisi Kerja, Kostor, dan Pegawai Gereja.",
      description: [
        "Pelantikan Komisi BIPRA, Penasehat Jemaat, KKPJ, Komisi Kerja, Kostor, dan Pegawai Gereja dilaksanakan pada Minggu, 27 Desember 2026.",
        "Album ini memuat dokumentasi ibadah, prosesi pelantikan, dan foto bersama."
      ],
      coverImage: "assets/images/Pelantikan%20komosi%20BIPRA,%20Penasehat%20jemaat,%20KKPJ,%20komisi%20kerja,%20kostor%20dan%20pegawai%20Gereja%203.jpg",
      coverAlt: "Foto bersama pada pelantikan pengurus dan pegawai Gereja Martin Luther",
      photos: [
        {
          src: "assets/images/Pelantikan%20komosi%20BIPRA,%20Penasehat%20jemaat,%20KKPJ,%20komisi%20kerja,%20kostor%20dan%20pegawai%20Gereja.jpg",
          alt: "Jemaat mengikuti ibadah pelantikan di dalam gereja",
          caption: "Suasana ibadah dan pelantikan."
        },
        {
          src: "assets/images/Pelantikan%20komosi%20BIPRA,%20Penasehat%20jemaat,%20KKPJ,%20komisi%20kerja,%20kostor%20dan%20pegawai%20Gereja%202.jpg",
          alt: "Prosesi penyerahan berkas dalam pelantikan",
          caption: "Prosesi penyerahan berkas kepada pelayan yang dilantik."
        },
        {
          src: "assets/images/Pelantikan%20komosi%20BIPRA,%20Penasehat%20jemaat,%20KKPJ,%20komisi%20kerja,%20kostor%20dan%20pegawai%20Gereja%203.jpg",
          alt: "Foto bersama pelayan dan jemaat setelah pelantikan",
          caption: "Foto bersama setelah pelantikan."
        },
        {
          src: "assets/images/Pelantikan%20komosi%20BIPRA,%20Penasehat%20jemaat,%20KKPJ,%20komisi%20kerja,%20kostor%20dan%20pegawai%20Gereja%204.jpg",
          alt: "Foto bersama para pelayan dan peserta pelantikan",
          caption: "Kebersamaan para pelayan dan peserta."
        }
      ],
      videos: []
    },
    {
      id: "opening-ceremony-h2rg-2026",
      title: "OPENING CEREMONY H2RG 2026",
      status: "past",
      category: "Kegiatan",
      year: 2026,
      date: "2026-02-21",
      dateLabel: "Sabtu, 21 Februari 2026",
      time: "06.00 - 12.00 WITA",
      location: "Gedung Gereja GMIM Martin Luther Warembungan",
      summary: "Dokumentasi Opening Ceremony H2RG 2026 Jemaat GMIM Martin Luther Warembungan.",
      description: [
        "Opening Ceremony H2RG 2026 dilaksanakan pada Sabtu, 21 Februari 2026.",
        "Dokumentasi foto menampilkan kebersamaan peserta dan suasana kegiatan."
      ],
      coverImage: "assets/images/open%20ceremony%20h2rg%202.jpg",
      coverAlt: "Foto bersama peserta Opening Ceremony H2RG 2026 di GMIM Martin Luther Warembungan",
      photos: [
        {
          src: "assets/images/open%20ceremony%20h2rg.jpg",
          alt: "Foto bersama peserta dan panitia Opening Ceremony H2RG 2026",
          caption: "Foto bersama peserta dan panitia H2RG 2026."
        },
        {
          src: "assets/images/open%20ceremony%20h2rg%202.jpg",
          alt: "Foto bersama peserta dan pelayan pada Opening Ceremony H2RG 2026",
          caption: "Kebersamaan peserta dan pelayan jemaat."
        },
        {
          src: "assets/images/open%20ceremony%20h2rg%203.jpg",
          alt: "Dokumentasi suasana kegiatan H2RG 2026 di area gereja",
          caption: "Suasana kegiatan bersama peserta H2RG 2026."
        },
        {
          src: "assets/images/open%20ceremony%20h2rg%204.jpg",
          alt: "Peserta mengikuti kegiatan kebersamaan H2RG 2026",
          caption: "Kebersamaan peserta dalam rangkaian H2RG 2026."
        }
      ],
      videos: []
    },
    {
      id: "hut-wki-sinode-gmim-2026",
      title: "HUT WKI Sinode GMIM ke-89: Lomba Baca Mazmur & Bintang Vokalia",
      status: "past",
      category: "Kegiatan",
      year: 2026,
      date: "2026-11-14",
      dateLabel: "Sabtu, 14 November 2026",
      time: "Sesuai jadwal lomba",
      location: "Kaweruan & Area Sinode GMIM",
      summary: "Dokumentasi foto dan video perwakilan WKI GMIM Martin Luther Warembungan (Ibu Novi, Ibu Gaby, dan Ibu Wanda Joice) pada HUT WKI ke-89.",
      description: [
        "Perwakilan Wanita Kaum Ibu (WKI) GMIM Martin Luther Warembungan turut ambil bagian dalam rangkaian HUT WKI Sinode GMIM ke-89 di Kaweruan pada 14 November 2026.",
        "Dokumentasi ini memuat foto Ibu Novi dan Ibu Gaby pada Lomba Baca Mazmur serta rekaman video penampilan Ibu Wanda Joice pada Lomba Bintang Vokalia WKI."
      ],
      coverImage: "assets/images/Lomba%20baca%20Mazmur%20dalam%20rangka%20HUT%20WKI%20Sinode%20GMIM%20ke%2089%20thn.%20Kaweruan%2C%2014%20Nov%202026%20Terima%20kasih%20kepada%20Ibu%20Novi%20dan%20Ibu%20Gaby%20yang%20sudah%20%20mewakili%20GMIM%20Martin%20Luther%20Warembungan%20dalam%20kegiatan%20ini%20Tuhan%20berkat.png",
      coverAlt: "Ibu Novi dan Ibu Gaby mewakili GMIM Martin Luther Warembungan dalam Lomba Baca Mazmur HUT WKI ke-89",
      photos: [
        {
          src: "assets/images/Lomba%20baca%20Mazmur%20dalam%20rangka%20HUT%20WKI%20Sinode%20GMIM%20ke%2089%20thn.%20Kaweruan%2C%2014%20Nov%202026%20Terima%20kasih%20kepada%20Ibu%20Novi%20dan%20Ibu%20Gaby%20yang%20sudah%20%20mewakili%20GMIM%20Martin%20Luther%20Warembungan%20dalam%20kegiatan%20ini%20Tuhan%20berkat.png",
          alt: "Ibu Novi dan Ibu Gaby pada lomba baca Mazmur",
          caption: "Ibu Novi dan Ibu Gaby mewakili jemaat dalam lomba baca Mazmur di Kaweruan, 14 November 2026."
        }
      ],
      videos: [
        {
          src: "assets/videos/Perform%20Ibu%20Wanda%20Joice%20pada%20lomba%20bintang%20vokalia%20WKI%20pada%20HUT%20WKI%20se%20Sinode%20GMIM.mp4",
          poster: "assets/images/Lomba%20baca%20Mazmur%20dalam%20rangka%20HUT%20WKI%20Sinode%20GMIM%20ke%2089%20thn.%20Kaweruan%2C%2014%20Nov%202026%20Terima%20kasih%20kepada%20Ibu%20Novi%20dan%20Ibu%20Gaby%20yang%20sudah%20%20mewakili%20GMIM%20Martin%20Luther%20Warembungan%20dalam%20kegiatan%20ini%20Tuhan%20berkat.png",
          title: "Penampilan Ibu Wanda Joice — Lomba Bintang Vokalia WKI",
          description: "Rekaman penampilan Ibu Wanda Joice pada lomba bintang vokalia WKI dalam rangka HUT WKI se-Sinode GMIM."
        }
      ]
    },
    {
      id: "peneguhan-pelsus",
      title: "Peneguhan Pelayan Khusus (Pelsus)",
      status: "past",
      category: "Ibadah",
      year: 2026,
      date: "2026-10-01",
      dateLabel: "Dokumentasi Arsip",
      time: "Ibadah Jemaat",
      location: "Gedung Gereja GMIM Martin Luther Warembungan",
      summary: "Dokumentasi ibadah dan prosesi peneguhan Pelayan Khusus (Pelsus) GMIM Martin Luther Warembungan.",
      description: [
        "Dokumentasi foto peneguhan Pelayan Khusus (Pelsus) yang melayani di jemaat GMIM Martin Luther Warembungan."
      ],
      coverImage: "assets/images/Dokumentasi%20Peneguhan%20Pelsus.png",
      coverAlt: "Dokumentasi peneguhan pelayan khusus GMIM Martin Luther Warembungan",
      photos: [
        {
          src: "assets/images/Dokumentasi%20Peneguhan%20Pelsus.png",
          alt: "Dokumentasi peneguhan pelayan khusus",
          caption: "Peneguhan pelayan khusus (Pelsus)."
        }
      ],
      videos: []
    },
    {
      id: "ibadah-natal-lansia",
      title: "Ibadah Menyambut Natal Lansia",
      status: "past",
      category: "Ibadah",
      year: 2025,
      date: "2025-12-15",
      dateLabel: "Dokumentasi Arsip",
      time: "Ibadah Lansia",
      location: "Gedung Gereja GMIM Martin Luther Warembungan",
      summary: "Suasana sukacita dan kebersamaan dalam ibadah menyambut Natal bersama jemaat Lansia.",
      description: [
        "Ibadah menyambut Natal bersama jemaat lanjut usia (Lansia) GMIM Martin Luther Warembungan berlangsung penuh sukacita dan kehangatan."
      ],
      coverImage: "assets/images/Ibadah%20meyambut%20Natal%20Lansia.png",
      coverAlt: "Ibadah menyambut Natal bersama jemaat lansia",
      photos: [
        {
          src: "assets/images/Ibadah%20meyambut%20Natal%20Lansia.png",
          alt: "Ibadah menyambut Natal bersama lansia",
          caption: "Ibadah menyambut Natal bersama jemaat lansia."
        }
      ],
      videos: []
    },
    {
      id: "pembubaran-panitia-h2rg-2025",
      title: "Pembubaran Panitia H2RG Tahun 2025",
      status: "past",
      category: "Kegiatan",
      year: 2025,
      date: "2025-12-28",
      dateLabel: "Tahun 2025",
      time: "Selesai Ibadah",
      location: "Gedung Gereja GMIM Martin Luther Warembungan",
      summary: "Dokumentasi kebersamaan pada acara pembubaran Panitia Hari-Hari Raya Gerejawi (H2RG) tahun 2025.",
      description: [
        "Acara ucapan syukur dan pembubaran Panitia H2RG tahun 2025 bersama majelis dan seluruh panitia."
      ],
      coverImage: "assets/images/Pembubaran%20panitia%20H2RG%20th%202025.png",
      coverAlt: "Dokumentasi pembubaran panitia H2RG tahun 2025",
      photos: [
        {
          src: "assets/images/Pembubaran%20panitia%20H2RG%20th%202025.png",
          alt: "Dokumentasi pembubaran panitia H2RG tahun 2025",
          caption: "Dokumentasi pembubaran panitia H2RG tahun 2025."
        }
      ],
      videos: []
    },
    {
      id: "ibadah-syukur-hut-jemaat-2026",
      title: "Ibadah Syukur HUT Jemaat GMIM Martin Luther Warembungan",
      status: "upcoming",
      category: "Perayaan",
      year: 2026,
      date: "2027-01-17",
      dateLabel: "Minggu, 17 Januari 2027 (Contoh)",
      time: "09.00 WITA",
      location: "Gedung Gereja GMIM Martin Luther Warembungan",
      summary: "Ibadah syukur bersama seluruh kolom dan kategorial dalam rangka peringatan hari ulang tahun jemaat.",
      description: [
        "Rangkaian kegiatan syukur jemaat meliputi ibadah bersama, kesaksian pujian dari seluruh kategorial (ASM, Remaja, Pemuda, W/KI, P/KB, Lansia), serta jamuan kasih bersama.",
        "Seluruh jemaat dan tamu undangan diundang untuk hadir dan ambil bagian dalam perayaan syukur ini. [Ganti dengan detail resmi panitia.]"
      ],
      coverImage: "assets/images/event-hut-jemaat.jpg",
      coverAlt: "Foto persiapan Ibadah Syukur HUT Jemaat",
      photos: [
        {
          src: "assets/images/event-hut-jemaat-1.jpg",
          alt: "Suasana ibadah syukur di gedung gereja",
          caption: "Contoh caption: Suasana persiapan ibadah syukur."
        },
        {
          src: "assets/images/event-hut-jemaat-2.jpg",
          alt: "Persembahan pujian jemaat",
          caption: "Contoh caption: Persembahan pujian gabungan kategorial."
        }
      ],
      videos: [
        {
          src: "assets/videos/event-hut-jemaat.mp4",
          poster: "assets/images/event-hut-jemaat.jpg",
          title: "Teaser Ibadah Syukur HUT Jemaat (Contoh)",
          description: "Tambahkan file video MP4 ke folder assets/videos/ untuk pemutaran langsung."
        }
      ]
    },
    {
      id: "retreat-pemuda-2026",
      title: "Retreat & Pembinaan Iman Pemuda",
      status: "upcoming",
      category: "Pemuda",
      year: 2026,
      date: "2026-12-30",
      dateLabel: "Rabu, 30 Desember 2026 (Contoh)",
      time: "08.00 - 17.00 WITA",
      location: "[Lokasi Retreat / Aula Gereja]",
      summary: "Kegiatan pembinaan iman, diskusi kelompok, dan kebersamaan pemuda jemaat menyambut tahun baru.",
      description: [
        "Kegiatan ini bertujuan mempererat persekutuan pemuda GMIM Martin Luther Warembungan serta memperlengkapi generasi muda untuk melayani di gereja dan masyarakat.",
        "Agenda meliputi sesi firman, diskusi kelompok kecil, lokakarya pelayanan multimedia/musik, dan ibadah penutup."
      ],
      coverImage: "assets/images/event-retreat-pemuda.jpg",
      coverAlt: "Foto kegiatan retreat pemuda",
      photos: [
        {
          src: "assets/images/event-retreat-pemuda-1.jpg",
          alt: "Peserta retreat pemuda dalam sesi diskusi",
          caption: "Contoh caption: Diskusi kelompok pemuda."
        }
      ],
      videos: []
    },
    {
      id: "perayaan-natal-jemaat-2026",
      title: "Perayaan Natal Bersama Jemaat 2026",
      status: "past",
      category: "Perayaan",
      year: 2026,
      date: "2026-12-25",
      dateLabel: "Jumat, 25 Desember 2026 (Contoh)",
      time: "18.00 WITA",
      location: "Gedung Gereja GMIM Martin Luther Warembungan",
      summary: "Perayaan malam Natal penuh sukacita bersama seluruh jemaat, diisi pujian, penyalaan lilin, dan firman Tuhan.",
      description: [
        "Perayaan Natal bersama dihadiri oleh seluruh kolom serta keluarga besar jemaat. Acara berlangsung khidmat dengan liturgi Natal, paduan suara kategorial, penyalaan lilin Natal, dan pesan firman Tuhan.",
        "Setelah ibadah, jemaat melanjutkan dengan ramah tamah dan foto bersama di halaman gereja. [Tambahkan rangkuman resmi panitia Natal.]"
      ],
      coverImage: "assets/images/event-natal-2026.jpg",
      coverAlt: "Dokumentasi Perayaan Natal Bersama Jemaat 2026",
      photos: [
        {
          src: "assets/images/event-natal-2026-1.jpg",
          alt: "Penyalaan lilin Natal bersama jemaat",
          caption: "Penyalaan lilin Natal (Contoh dokumentasi)."
        },
        {
          src: "assets/images/event-natal-2026-2.jpg",
          alt: "Paduan suara gereja pada ibadah Natal",
          caption: "Paduan suara jemaat memuji Tuhan."
        },
        {
          src: "assets/images/event-natal-2026-3.jpg",
          alt: "Foto bersama jemaat setelah ibadah Natal",
          caption: "Kebersamaan jemaat usai ibadah."
        }
      ],
      videos: [
        {
          src: "assets/videos/event-natal-2026.mp4",
          poster: "assets/images/event-natal-2026.jpg",
          title: "Highlight Perayaan Natal 2026 (Contoh)",
          description: "Rekaman highlight perayaan Natal bersama jemaat."
        }
      ]
    },
    {
      id: "bakti-sosial-wilayah-2025",
      title: "Bakti Sosial & Pelayanan Kasih",
      status: "past",
      category: "Pelayanan",
      year: 2025,
      date: "2025-11-15",
      dateLabel: "Sabtu, 15 November 2025 (Contoh)",
      time: "09.00 - 13.00 WITA",
      location: "Area Warembungan & Sekitarnya",
      summary: "Kunjungan kasih dan pembagian paket sembako kepada keluarga yang membutuhkan di lingkungan jemaat.",
      description: [
        "Kegiatan diakonia dan pelayanan kasih yang melibatkan P/KB, W/KI, Pemuda, dan Remaja dalam menyalurkan bantuan bagi jemaat lanjut usia dan keluarga yang membutuhkan.",
        "Seluruh donasi dihimpun dari persembahan syukur jemaat. [Ganti dengan laporan resmi diakonia.]"
      ],
      coverImage: "assets/images/event-baksos-2025.jpg",
      coverAlt: "Dokumentasi Bakti Sosial 2025",
      photos: [
        {
          src: "assets/images/event-baksos-2025-1.jpg",
          alt: "Persiapan paket sembako pelayanan kasih",
          caption: "Tim pelayan menyiapkan paket bantuan."
        },
        {
          src: "assets/images/event-baksos-2025-2.jpg",
          alt: "Kunjungan kasih ke rumah jemaat lansia",
          caption: "Doa dan kunjungan kasih bersama lansia."
        }
      ],
      videos: []
    },
    {
      id: "perayaan-paskah-2025",
      title: "Ibadah & Perayaan Paskah 2025",
      status: "past",
      category: "Ibadah",
      year: 2025,
      date: "2025-04-20",
      dateLabel: "Minggu, 20 April 2025 (Contoh)",
      time: "05.00 & 09.00 WITA",
      location: "Gedung Gereja & Halaman Gereja",
      summary: "Ibadah subuh Paskah dan perayaan kebangkitan Kristus bersama seluruh anak sekolah minggu hingga lansia.",
      description: [
        "Dimulai dengan ibadah subuh Paskah, lalu dilanjutkan dengan kegiatan pencarian telur Paskah bagi Pelayanan Anak (ASM) dan ibadah pagi jemaat.",
        "Momentum Paskah menjadi pengingat pengharapan baru di dalam Kristus bagi seluruh keluarga jemaat."
      ],
      coverImage: "assets/images/event-paskah-2025.jpg",
      coverAlt: "Dokumentasi Perayaan Paskah 2025",
      photos: [
        {
          src: "assets/images/event-paskah-2025-1.jpg",
          alt: "Ibadah subuh Paskah",
          caption: "Suasana ibadah subuh Paskah."
        }
      ],
      videos: [
        {
          src: "assets/videos/event-paskah-2025.mp4",
          poster: "assets/images/event-paskah-2025.jpg",
          title: "Rekaman Pujian Paskah 2025 (Contoh)",
          description: "Cuplikan pujian pada ibadah Paskah 2025."
        }
      ]
    }
  ],

  /*
   * News & Announcements
   * category: "Berita" | "Pengumuman" | "Warta Jemaat" | "Renungan Mingguan" | "Hari Raya" | "Artikel Rohani"
   */
  news: [
    {
      id: "penelitian-pastoral-konseling-iakn-2024",
      title: "Publikasi Penelitian 2024: Pastoral Konseling di GMIM Martin Luther Warembungan",
      category: "Artikel Rohani",
      date: "2024-01-01",
      dateLabel: "2024",
      author: "Penulis dari IAKN Manado",
      summary: "Pada 2024, penulis dari IAKN Manado menerbitkan artikel tentang pastoral konseling di GMIM Martin Luther Warembungan.",
      content: [
        "Pada tahun 2024, penulis dari Institut Agama Kristen Negeri (IAKN) Manado menerbitkan artikel penelitian mengenai pelayanan pastoral konseling di jemaat GMIM Martin Luther Warembungan.",
        "Artikel tersebut dipublikasikan melalui Atohema Jurnal (edisi issue 8)."
      ],
      externalUrl: "https://ejournalgkn.web.id/index.php/atohemajurnal/issue/view/8",
      externalLabel: "Buka Atohema Jurnal (Issue 8)"
    },
    {
      id: "warta-jemaat-27-desember-2026",
      title: "Warta Jemaat Digital - Edisi Akhir Desember 2026",
      category: "Warta Jemaat",
      date: "2026-12-27",
      dateLabel: "27 Desember 2026 (Contoh)",
      author: "Sekretariat Jemaat",
      summary: "Rangkuman jadwal ibadah minggu depan, laporan pelayanan kolom, dan pokok doa jemaat.",
      content: [
        "Syalom jemaat yang dikasihi Tuhan. Berikut adalah warta jemaat digital edisi akhir Desember 2026. [Isi dengan ringkasan warta resmi minggu berjalan.]",
        "1. Ibadah Tutup Tahun akan dilaksanakan pada Kamis, 31 Desember 2026 pukul [Jam] WITA di Gedung Gereja.",
        "2. Ibadah Tahun Baru dilaksanakan pada Jumat, 1 Januari 2027 pukul [Jam] WITA.",
        "3. Pokok Doa Jemaat: kesehatan jemaat yang sakit, keluarga yang berduka, serta pelayanan majelis dan pelayan khusus.",
        "Lampiran PDF Warta Jemaat dapat ditautkan di halaman ini apabila tersedia."
      ]
    },
    {
      id: "pengumuman-ibadah-tutup-tahun",
      title: "Pengumuman Jadwal Ibadah Tutup Tahun & Tahun Baru",
      category: "Pengumuman",
      date: "2026-12-26",
      dateLabel: "26 Desember 2026 (Contoh)",
      author: "Badan Pekerja Majelis Jemaat",
      summary: "Informasi waktu pelaksanaan ibadah akhir tahun 2026 dan awal tahun 2027.",
      content: [
        "Diberitahukan kepada seluruh jemaat GMIM Martin Luther Warembungan bahwa jadwal ibadah tutup tahun dan tahun baru diatur sebagai berikut: [Isi jadwal resmi].",
        "Seluruh anggota jemaat diharapkan hadir tepat waktu dan bersama-sama mengucap syukur atas penyertaan Tuhan sepanjang tahun."
      ]
    },
    {
      id: "berita-sukacita-natal-2026",
      title: "Laporan Singkat Sukacita Perayaan Natal 2026",
      category: "Berita",
      date: "2026-12-26",
      dateLabel: "26 Desember 2026 (Contoh)",
      author: "Tim Multimedia & Dokumentasi",
      summary: "Ribuan ucapan syukur naik ke hadapan Tuhan dalam perayaan Natal bersama tahun ini.",
      content: [
        "Perayaan Natal bersama jemaat telah berlangsung dengan penuh khidmat dan sukacita. Terima kasih kepada seluruh panitia, pelayan khusus, paduan suara, dan jemaat yang ambil bagian.",
        "Dokumentasi lengkap foto dan video dapat dilihat pada halaman Events & Activities maupun Gallery."
      ]
    },
    {
      id: "renungan-mingguan-melangkah-dengan-iman",
      title: "Renungan Mingguan: Melangkah ke Tahun Baru dengan Iman",
      category: "Renungan Mingguan",
      date: "2026-12-24",
      dateLabel: "24 Desember 2026 (Contoh)",
      author: "Pdt. Alan Stenly Adam, S.Th.",
      summary: "Mengakhiri tahun dengan hati yang bersyukur dan menyongsong hari esok bersama Tuhan.",
      content: [
        "Bacaan: Ratapan 3:22-23 — \"Tak berkesudahan kasih setia TUHAN, tak habis-habisnya rahmat-Nya, selalu baru tiap pagi.\"",
        "Menutup tahun bukan sekadar menghitung pencapaian, melainkan mengingat kembali setiap kesetiaan Tuhan di tengah suka maupun duka.",
        "Mari kita melangkah masuk ke tahun yang baru dengan keyakinan bahwa rahmat Tuhan selalu baru setiap pagi. [Tambahkan naskah renungan lengkap.]"
      ]
    },
    {
      id: "info-hari-raya-gerejawi-2027",
      title: "Kalender Informasi Hari Raya Gerejawi 2027",
      category: "Hari Raya",
      date: "2026-12-20",
      dateLabel: "20 Desember 2026 (Contoh)",
      author: "Bidang Ibadah & Liturgi",
      summary: "Daftar sementara hari raya gerejawi utama: Epifani, Rabu Abu, Jumat Agung, Paskah, Kenaikan, Pentakosta, dan Natal.",
      content: [
        "Berikut adalah daftar hari raya gerejawi yang perlu diketahui bersama untuk persiapan pelayanan dan ibadah khusus. [Sesuaikan dengan kalender gerejawi resmi GMIM.]",
        "Epifani, Minggu Sengsara, Jumat Agung, Paskah, Kenaikan Tuhan Yesus, Pentakosta, Advent, dan Natal."
      ]
    },
    {
      id: "artikel-rohani-hidup-dalam-persekutuan",
      title: "Artikel Rohani: Arti Penting Persekutuan di Tengah Jemaat",
      category: "Artikel Rohani",
      date: "2026-12-15",
      dateLabel: "15 Desember 2026 (Contoh)",
      author: "Tim Penulis Jemaat",
      summary: "Mengapa bertumbuh bersama dalam ibadah kolom dan kategorial menguatkan iman kita.",
      content: [
        "Bacaan pendukung: Ibrani 10:24-25.",
        "Iman Kristen bukan perjalanan yang ditempuh sendirian. Tuhan memanggil kita untuk saling memperhatikan, mendoakan, dan menopang dalam persekutuan gereja.",
        "Melalui ibadah kolom, kategorial, dan pelayanan bersama, kasih Kristus menjadi nyata di tengah keluarga dan lingkungan sekitar."
      ]
    }
  ],

  /*
   * Gallery (Foto & Video)
   * type: "photo" | "video"
   * category: "Gereja" | "Ibadah" | "Perayaan" | "Pelayanan" | "Kegiatan"
   */
  gallery: [
    {
      id: "gal-pelantikan-pengurus-gereja-2026-1",
      type: "photo",
      category: "Pelantikan",
      title: "Pelantikan Pengurus Gereja — Ibadah",
      date: "2026-12-27",
      src: "assets/images/Pelantikan%20komosi%20BIPRA,%20Penasehat%20jemaat,%20KKPJ,%20komisi%20kerja,%20kostor%20dan%20pegawai%20Gereja.jpg",
      alt: "Jemaat mengikuti ibadah pelantikan di dalam gereja",
      caption: "Suasana ibadah dan pelantikan."
    },
    {
      id: "gal-pelantikan-pengurus-gereja-2026-2",
      type: "photo",
      category: "Pelantikan",
      title: "Pelantikan Pengurus Gereja — Prosesi",
      date: "2026-12-27",
      src: "assets/images/Pelantikan%20komosi%20BIPRA,%20Penasehat%20jemaat,%20KKPJ,%20komisi%20kerja,%20kostor%20dan%20pegawai%20Gereja%202.jpg",
      alt: "Prosesi penyerahan berkas dalam pelantikan",
      caption: "Prosesi penyerahan berkas kepada pelayan yang dilantik."
    },
    {
      id: "gal-pelantikan-pengurus-gereja-2026-3",
      type: "photo",
      category: "Pelantikan",
      title: "Pelantikan Pengurus Gereja — Foto Bersama",
      date: "2026-12-27",
      src: "assets/images/Pelantikan%20komosi%20BIPRA,%20Penasehat%20jemaat,%20KKPJ,%20komisi%20kerja,%20kostor%20dan%20pegawai%20Gereja%203.jpg",
      alt: "Foto bersama pelayan dan jemaat setelah pelantikan",
      caption: "Foto bersama setelah pelantikan."
    },
    {
      id: "gal-pelantikan-pengurus-gereja-2026-4",
      type: "photo",
      category: "Pelantikan",
      title: "Pelantikan Pengurus Gereja — Kebersamaan",
      date: "2026-12-27",
      src: "assets/images/Pelantikan%20komosi%20BIPRA,%20Penasehat%20jemaat,%20KKPJ,%20komisi%20kerja,%20kostor%20dan%20pegawai%20Gereja%204.jpg",
      alt: "Foto bersama para pelayan dan peserta pelantikan",
      caption: "Kebersamaan para pelayan dan peserta."
    },
    {
      id: "gal-h2rg-2026-1",
      type: "photo",
      category: "Kegiatan",
      title: "Opening Ceremony H2RG 2026 — Foto Bersama",
      date: "2026-02-21",
      src: "assets/images/open%20ceremony%20h2rg.jpg",
      alt: "Foto bersama peserta dan panitia Opening Ceremony H2RG 2026",
      caption: "Foto bersama peserta dan panitia H2RG 2026."
    },
    {
      id: "gal-h2rg-2026-2",
      type: "photo",
      category: "Kegiatan",
      title: "Opening Ceremony H2RG 2026 — Peserta",
      date: "2026-02-21",
      src: "assets/images/open%20ceremony%20h2rg%202.jpg",
      alt: "Foto bersama peserta dan pelayan pada Opening Ceremony H2RG 2026",
      caption: "Kebersamaan peserta dan pelayan jemaat."
    },
    {
      id: "gal-h2rg-2026-3",
      type: "photo",
      category: "Kegiatan",
      title: "Opening Ceremony H2RG 2026 — Suasana Kegiatan",
      date: "2026-02-21",
      src: "assets/images/open%20ceremony%20h2rg%203.jpg",
      alt: "Dokumentasi suasana kegiatan H2RG 2026 di area gereja",
      caption: "Suasana kegiatan bersama peserta H2RG 2026."
    },
    {
      id: "gal-h2rg-2026-4",
      type: "photo",
      category: "Kegiatan",
      title: "Opening Ceremony H2RG 2026 — Kebersamaan",
      date: "2026-02-21",
      src: "assets/images/open%20ceremony%20h2rg%204.jpg",
      alt: "Peserta mengikuti kegiatan kebersamaan H2RG 2026",
      caption: "Kebersamaan peserta dalam rangkaian H2RG 2026."
    },
    {
      id: "gal-1",
      type: "photo",
      category: "Gereja",
      title: "Tampak Depan Gedung Gereja",
      date: "2026-12-01",
      src: "assets/images/gereja-tampak-depan.jpg",
      alt: "Tampak depan gedung GMIM Martin Luther Warembungan",
      caption: "Gedung gereja GMIM Martin Luther Warembungan (ganti dengan foto asli)."
    },
    {
      id: "gal-2",
      type: "photo",
      category: "Ibadah",
      title: "Suasana Ibadah Minggu Pagi",
      date: "2026-12-20",
      src: "assets/images/galeri-ibadah-minggu.jpg",
      alt: "Jemaat mengikuti ibadah Minggu pagi",
      caption: "Ibadah Minggu pagi bersama seluruh jemaat."
    },
    {
      id: "gal-3",
      type: "photo",
      category: "Perayaan",
      title: "Penyalaan Lilin Natal 2026",
      date: "2026-12-25",
      src: "assets/images/event-natal-2026-1.jpg",
      alt: "Momen penyalaan lilin pada ibadah Natal 2026",
      caption: "Momen khidmat perayaan Natal bersama 2026."
    },
    {
      id: "gal-4",
      type: "photo",
      category: "Pelayanan",
      title: "Bakti Sosial & Kunjungan Kasih",
      date: "2025-11-15",
      src: "assets/images/event-baksos-2025-2.jpg",
      alt: "Pelayanan diakonia kunjungan kasih ke rumah jemaat",
      caption: "Pelayanan kasih mengunjungi jemaat lanjut usia."
    },
    {
      id: "gal-5",
      type: "photo",
      category: "Kegiatan",
      title: "Diskusi Kelompok Pemuda",
      date: "2026-11-08",
      src: "assets/images/event-retreat-pemuda-1.jpg",
      alt: "Aktivitas diskusi kelompok pemuda jemaat",
      caption: "Pembinaan dan diskusi pemuda GMIM Martin Luther Warembungan."
    },
    {
      id: "gal-6",
      type: "video",
      category: "Perayaan",
      title: "Highlight Perayaan Natal 2026",
      date: "2026-12-25",
      src: "assets/videos/event-natal-2026.mp4",
      poster: "assets/images/event-natal-2026.jpg",
      caption: "Cuplikan video perayaan Natal bersama jemaat."
    },
    {
      id: "gal-7",
      type: "video",
      category: "Ibadah",
      title: "Pujian Paduan Suara Jemaat",
      date: "2025-04-20",
      src: "assets/videos/event-paskah-2025.mp4",
      poster: "assets/images/event-paskah-2025.jpg",
      caption: "Persembahan pujian paduan suara pada ibadah Paskah."
    },
    {
      id: "gal-gereja-lama",
      type: "photo",
      category: "Gereja",
      title: "Gedung Gereja Lama",
      src: "assets/images/gereja%20lama.png",
      alt: "Gedung gereja lama GMIM Martin Luther Warembungan",
      caption: "Dokumentasi gedung gereja lama."
    },
    {
      id: "gal-peneguhan-pelsus",
      type: "photo",
      category: "Pelayanan",
      title: "Dokumentasi Peneguhan Pelsus",
      src: "assets/images/Dokumentasi%20Peneguhan%20Pelsus.png",
      alt: "Dokumentasi peneguhan pelayan khusus",
      caption: "Dokumentasi peneguhan pelayan khusus (Pelsus)."
    },
    {
      id: "gal-natal-lansia",
      type: "photo",
      category: "Perayaan",
      title: "Ibadah Natal Lansia",
      src: "assets/images/Ibadah%20meyambut%20Natal%20Lansia.png",
      alt: "Ibadah menyambut Natal bersama lansia",
      caption: "Ibadah menyambut Natal bersama jemaat lansia."
    },
    {
      id: "gal-lomba-mazmur-wki-2026",
      type: "photo",
      category: "Kegiatan",
      title: "Lomba Baca Mazmur HUT WKI ke-89",
      date: "2026-11-14",
      src: "assets/images/Lomba%20baca%20Mazmur%20dalam%20rangka%20HUT%20WKI%20Sinode%20GMIM%20ke%2089%20thn.%20Kaweruan%2C%2014%20Nov%202026%20Terima%20kasih%20kepada%20Ibu%20Novi%20dan%20Ibu%20Gaby%20yang%20sudah%20%20mewakili%20GMIM%20Martin%20Luther%20Warembungan%20dalam%20kegiatan%20ini%20Tuhan%20berkat.png",
      alt: "Ibu Novi dan Ibu Gaby mewakili GMIM Martin Luther Warembungan dalam kegiatan lomba baca Mazmur",
      caption: "Ibu Novi dan Ibu Gaby mewakili jemaat dalam lomba baca Mazmur di Kaweruan, 14 November 2026."
    },
    {
      id: "gal-pembubaran-panitia-h2rg-2025",
      type: "photo",
      category: "Kegiatan",
      title: "Pembubaran Panitia H2RG 2025",
      src: "assets/images/Pembubaran%20panitia%20H2RG%20th%202025.png",
      alt: "Dokumentasi pembubaran panitia H2RG tahun 2025",
      caption: "Dokumentasi pembubaran panitia H2RG tahun 2025."
    },
    {
      id: "gal-lomba-vokalia-wki",
      type: "video",
      category: "Kegiatan",
      title: "Penampilan Ibu Wanda Joice — Lomba Bintang Vokalia WKI",
      date: "2026-11-14",
      src: "assets/videos/Perform%20Ibu%20Wanda%20Joice%20pada%20lomba%20bintang%20vokalia%20WKI%20pada%20HUT%20WKI%20se%20Sinode%20GMIM.mp4",
      poster: "assets/images/Lomba%20baca%20Mazmur%20dalam%20rangka%20HUT%20WKI%20Sinode%20GMIM%20ke%2089%20thn.%20Kaweruan%2C%2014%20Nov%202026%20Terima%20kasih%20kepada%20Ibu%20Novi%20dan%20Ibu%20Gaby%20yang%20sudah%20%20mewakili%20GMIM%20Martin%20Luther%20Warembungan%20dalam%20kegiatan%20ini%20Tuhan%20berkat.png",
      caption: "Penampilan Ibu Wanda Joice pada lomba bintang vokalia WKI dalam rangka HUT WKI se-Sinode GMIM."
    }
  ],

  /*
   * Bible & Spiritual Content
   */
  dailyVerses: [
    {
      reference: "Mazmur 119:105",
      text: "Firman-Mu itu pelita bagi kakiku dan terang bagi jalanku.",
      theme: "Firman & Tuntunan"
    },
    {
      reference: "Ratapan 3:22-23",
      text: "Tak berkesudahan kasih setia TUHAN, tak habis-habisnya rahmat-Nya, selalu baru tiap pagi; besar kesetiaan-Mu!",
      theme: "Pengharapan"
    },
    {
      reference: "Filipi 4:6-7",
      text: "Janganlah hendaknya kamu kuatir tentang apa pun juga, tetapi nyatakanlah dalam segala hal keinginanmu kepada Allah dalam doa dan permohonan dengan ucapan syukur.",
      theme: "Pengharapan"
    },
    {
      reference: "Yohanes 13:34",
      text: "Aku memberikan perintah baru kepada kamu, yaitu supaya kamu saling mengasihi; sama seperti Aku telah mengasihi kamu demikian pula kamu harus saling mengasihi.",
      theme: "Kasih"
    },
    {
      reference: "1 Korintus 16:14",
      text: "Lakukanlah segala pekerjaanmu dalam kasih!",
      theme: "Kasih"
    },
    {
      reference: "Kolose 3:23",
      text: "Apa pun juga yang kamu perbuat, perbuatlah dengan segenap hatimu seperti untuk Tuhan dan bukan untuk manusia.",
      theme: "Pelayanan"
    },
    {
      reference: "Galatia 6:9",
      text: "Janganlah kita jemu-jemu berbuat baik, karena apabila sudah datang waktunya, kita akan menuai, jika kita tidak menjadi lemah.",
      theme: "Pelayanan"
    },
    {
      reference: "1 Tesalonika 5:18",
      text: "Mengucap syukurlah dalam segala hal, sebab itulah yang dikehendaki Allah di dalam Kristus Yesus bagi kamu.",
      theme: "Syukur"
    },
    {
      reference: "Mazmur 107:1",
      text: "Bersyukurlah kepada TUHAN, sebab Ia baik! Bahwasanya untuk selama-lamanya kasih setia-Nya.",
      theme: "Syukur"
    },
    {
      reference: "Yosua 1:9",
      text: "Kuatkan dan teguhkanlah hatimu? Janganlah kecut dan tawar hati, sebab TUHAN, Allahmu, menyertai engkau, ke mana pun engkau pergi.",
      theme: "Iman & Keberanian"
    },
    {
      reference: "Amsal 3:5-6",
      text: "Percayalah kepada TUHAN dengan segenap hatimu, dan janganlah bersandar kepada pengertianmu sendiri. Akuilah Dia dalam segala lakumu, maka Ia akan meluruskan jalanmu.",
      theme: "Firman & Tuntunan"
    },
    {
      reference: "Ibrani 10:25",
      text: "Janganlah kita menjauhkan diri dari pertemuan-pertemuan ibadah kita, seperti dibiasakan oleh beberapa orang, tetapi marilah kita saling menasihati.",
      theme: "Persekutuan"
    }
  ],

  /*
   * Direktori Pelayan Khusus, Perangkat Pelayanan (pemimpin/ketua saja),
   * dan Pegawai & Petugas (pemimpin/koordinator saja).
   * Ganti nama bertanda [Isi ...] dan tambahkan foto di assets/images/.
   */
  servants: {
    pelayanKhusus: {
      pendeta: [
        {
          id: "pdt-alan-stenly-adam",
          name: "Pdt. Alan Stenly Adam, S.Th.",
          initials: "AA",
          group: "Pendeta",
          role: "Ketua BPMJ & Pendeta Jemaat",
          scope: "Pelayanan Firman & Penggembalaan Jemaat",
          period: "[Periode Pelayanan]",
          photo: "assets/images/foto%20pendeta.jpg",
          bio: "Memimpin pelayanan firman, penggembalaan, sakramen, dan koordinasi Badan Pekerja Majelis Jemaat (BPMJ) GMIM Martin Luther Warembungan.",
          note: "Profil utama Pelayan Khusus. Tambahkan riwayat pelayanan & ayat favorit sesuai data resmi."
        }
      ],
      penatua: [
        {
          id: "pnt-yuddi-robot",
          name: "Pnt. Yuddi Robot",
          initials: "YR",
          group: "Penatua",
          role: "Penatua Kolom 1",
          scope: "Kolom 1",
          period: "2027–2031",
          photo: "assets/images/pelayan-yuddi-robot.jpg",
          bio: "Pelayanan & Penggembalaan Warga Kolom.",
          note: "Terpilih sebagai Penatua Kolom 1 untuk tahun pelayanan 2027–2031."
        },
        {
          id: "pnt-kolom-2",
          name: "Pnt. Ferdinand Lapod",
          initials: "FL",
          group: "Penatua",
          role: "Penatua Kolom 2",
          scope: "Kolom 2 (Ibadah Kamis)",
          period: "2027–2031",
          photo: "assets/images/pelayan-pnt-kolom2.jpg",
          bio: "Pelayanan & Penggembalaan Warga Kolom.",
          note: "Terpilih sebagai Penatua Kolom 2 untuk tahun pelayanan 2027–2031."
        }
      ],
      diaken: [
        {
          id: "dkn-kolom-1",
          name: "Dkn. Clift Pitoy",
          initials: "CP",
          group: "Diaken (Syamas)",
          role: "Diaken Kolom 1",
          scope: "Diakonia & Perbendaharaan Kolom 1",
          period: "2027–2031",
          photo: "assets/images/pelayan-dkn-kolom1.jpg",
          bio: "Diakonia & Perbendaharaan.",
          note: "Terpilih sebagai Diaken Kolom 1 untuk tahun pelayanan 2027–2031."
        },
        {
          id: "dkn-kolom-2",
          name: "Dkn. Okland Denny Rumambi",
          initials: "OR",
          group: "Diaken (Syamas)",
          role: "Diaken Kolom 2",
          scope: "Diakonia & Perbendaharaan Kolom 2",
          period: "2027–2031",
          photo: "assets/images/pelayan-dkn-kolom2.jpg",
          bio: "Diakonia & Perbendaharaan.",
          note: "Terpilih sebagai Diaken Kolom 2 untuk tahun pelayanan 2027–2031."
        }
      ],
      kategorial: [
        {
          id: "kat-pkb",
          name: "Djoni Sumarauw",
          initials: "PB",
          group: "Komisi Kategorial",
          role: "Ketua Kompelka Pria Kaum Bapa (PKB)",
          scope: "Pria / Kaum Bapa",
          period: "2027–2031",
          photo: "assets/images/pelayan-pkb.jpg",
          bio: "Memimpin pelayanan kategorial Pria / Kaum Bapa dalam persekutuan, pembinaan iman, kesaksian pujian, dan pelayanan jemaat.",
          ministryUrl: "ministries/pria.html",
          ministryLabel: "Halaman Pelayanan PKB"
        },
        {
          id: "kat-wki",
          name: "Jeane Kaunang",
          initials: "WK",
          group: "Komisi Kategorial",
          role: "Ketua Kompelka Wanita Kaum Ibu (WKI)",
          scope: "Wanita / Kaum Ibu",
          period: "2027–2031",
          photo: "assets/images/pelayan-wki.jpg",
          bio: "Memimpin pelayanan kategorial Wanita / Kaum Ibu dalam doa, pembinaan keluarga Kristen, dan kepedulian diakonia.",
          ministryUrl: "ministries/wanita.html",
          ministryLabel: "Halaman Pelayanan WKI"
        },
        {
          id: "kat-pemuda",
          name: "Constantinopel Yuan Robot",
          initials: "PM",
          group: "Komisi Kategorial",
          role: "Ketua Kompelka Pemuda",
          scope: "Pemuda Jemaat",
          period: "2027–2031",
          photo: "assets/images/pelayan-pemuda.jpg",
          bio: "Memimpin generasi muda GMIM Martin Luther Warembungan dalam ibadah, pembinaan kepemimpinan, musik, dan pelayanan kreatif.",
          ministryUrl: "ministries/pemuda.html",
          ministryLabel: "Halaman Pelayanan Pemuda"
        },
        {
          id: "kat-remaja",
          name: "Gabriella Watupongoh",
          initials: "RM",
          group: "Komisi Kategorial",
          role: "Ketua Kompelka Remaja",
          scope: "Remaja Jemaat",
          period: "2027–2031",
          photo: "assets/images/pelayan-remaja.jpg",
          bio: "Mendampingi remaja jemaat dalam pertumbuhan iman, pembentukan karakter Kristen, dan persekutuan yang sehat.",
          ministryUrl: "ministries/remaja.html",
          ministryLabel: "Halaman Pelayanan Remaja"
        },
        {
          id: "kat-anak",
          name: "Angelina Lontoh",
          initials: "AN",
          group: "Komisi Kategorial",
          role: "Ketua Kompelka Anak Sekolah Minggu (ASM)",
          scope: "Pelayanan Anak / Sekolah Minggu",
          period: "2027–2031",
          photo: "assets/images/pelayan-anak.jpg",
          bio: "Mengkoordinasikan pembinaan iman anak-anak jemaat melalui ibadah sekolah minggu, cerita Alkitab, dan kegiatan kreatif.",
          ministryUrl: "ministries/anak.html",
          ministryLabel: "Halaman Pelayanan Anak"
        }
      ]
    },

    kompelkaBipra: {
      period: "2027–2031",
      groups: [
        {
          id: "pkb",
          abbreviation: "PKB",
          name: "Kompelka Pria Kaum Bapa (PKB)",
          officers: [
            { role: "Ketua", name: "Djoni Sumarauw" },
            { role: "Wakil Ketua", name: "Franklyn Audy Lantang" },
            { role: "Sekretaris", name: "Gerardi Tulung" },
            { role: "Ass. Bendahara", name: "Billova Marco Golose" }
          ]
        },
        {
          id: "wki",
          abbreviation: "WKI",
          name: "Kompelka Wanita Kaum Ibu (WKI)",
          officers: [
            { role: "Ketua", name: "Jeane Kaunang" },
            { role: "Wakil Ketua", name: "Irma Lumintang" },
            { role: "Sekretaris", name: "Rini Mandey" },
            { role: "Ass. Bendahara", name: "Novi Nonce Wungow" }
          ]
        },
        {
          id: "pemuda",
          abbreviation: "Pemuda",
          name: "Kompelka Pemuda",
          officers: [
            { role: "Ketua", name: "Constantinopel Yuan Robot" },
            { role: "Wakil Ketua", name: "Bella Lorenza Liando" },
            { role: "Sekretaris", name: "Lavechia Lantang" },
            { role: "Ass. Bendahara", name: "Monica Akland Rumambi" }
          ]
        },
        {
          id: "remaja",
          abbreviation: "Remaja",
          name: "Kompelka Remaja",
          officers: [
            { role: "Ketua", name: "Gabriella Watupongoh" },
            { role: "Wakil Ketua", name: "Yobartin Komaling" },
            { role: "Sekretaris", name: "Ericksyal Sumarauw" },
            { role: "Ass. Bendahara", name: "Virginia Rebecka Golose" }
          ]
        },
        {
          id: "asm",
          abbreviation: "ASM",
          name: "Kompelka Anak Sekolah Minggu (ASM)",
          officers: [
            { role: "Ketua", name: "Angelina Lontoh" },
            { role: "Wakil Ketua", name: "Conny Sisca Liuw" },
            { role: "Sekretaris", name: "Clayne Lasut" },
            { role: "Ass. Bendahara", name: "Margarerha Kalesaran" }
          ]
        }
      ]
    },

    /* Hanya versi pemimpin / ketua */
    perangkatPelayanan: [
      {
        id: "pp-komisi-kerja",
        name: "[Nama Ketua Komisi Kerja]",
        initials: "KK",
        group: "Perangkat Pelayanan",
        role: "Ketua Komisi Kerja",
        scope: "Koordinasi Program & Komisi Kerja Jemaat",
        period: "[Periode Pelayanan]",
        photo: "assets/images/pelayan-komisi-kerja.jpg",
        bio: "Menampilkan profil ketua/pemimpin Komisi Kerja yang mengkoordinasikan pelaksanaan program kerja dan pelayanan bidang di jemaat."
      },
      {
        id: "pp-bppj",
        name: "[Nama Ketua BPPJ]",
        initials: "BP",
        group: "Perangkat Pelayanan",
        role: "Ketua BPPJ",
        scope: "Badan Pengawas Perbendaharaan Jemaat",
        period: "[Periode Pelayanan]",
        photo: "assets/images/pelayan-bppj.jpg",
        bio: "Menampilkan profil ketua Badan Pengawas Perbendaharaan Jemaat (BPPJ) yang mengawasi akuntabilitas dan tata kelola perbendaharaan gereja."
      },
      {
        id: "pp-penasihat",
        name: "[Nama Ketua / Koordinator Penasihat]",
        initials: "PN",
        group: "Perangkat Pelayanan",
        role: "Ketua / Koordinator Penasihat",
        scope: "Pertimbangan & Nasihat Pelayanan Jemaat",
        period: "[Periode Pelayanan]",
        photo: "assets/images/pelayan-penasihat.jpg",
        bio: "Menampilkan profil pemimpin/koordinator unsur Penasihat yang memberikan masukan dan hikmat bagi pengembangan pelayanan jemaat."
      },
      {
        id: "pp-h2rg",
        name: "[Nama Ketua Panitia H2RG]",
        initials: "HR",
        group: "Perangkat Pelayanan",
        role: "Ketua Panitia H2RG",
        scope: "Panitia Hari-Hari Raya Gerejawi",
        period: "[Periode Pelayanan]",
        photo: "assets/images/pelayan-h2rg.jpg",
        bio: "Menampilkan profil ketua Panitia H2RG yang memimpin persiapan dan pelaksanaan ibadah serta perayaan hari-hari raya gerejawi."
      }
    ],

    /* Hanya versi pemimpin / koordinator */
    pegawaiPetugas: [
      {
        id: "pg-kantor",
        name: "[Nama Koordinator Kantor Gereja]",
        initials: "KG",
        group: "Pegawai & Petugas",
        role: "Pegawai Kantor Gereja",
        scope: "Administrasi & Sekretariat Jemaat",
        period: "[Aktif]",
        photo: "assets/images/pelayan-kantor.jpg",
        bio: "Menampilkan profil penanggung jawab administrasi, surat-menyurat, arsip, dan pelayanan sekretariat GMIM Martin Luther Warembungan."
      },
      {
        id: "pg-kostor",
        name: "[Nama Kostor Gereja]",
        initials: "KS",
        group: "Pegawai & Petugas",
        role: "Kostor",
        scope: "Perawatan Gedung & Persiapan Ibadah",
        period: "[Aktif]",
        photo: "assets/images/pelayan-kostor.jpg",
        bio: "Menampilkan profil koordinator/kostor yang menjaga kebersihan, kesiapan ruang ibadah, dan pemeliharaan sarana gedung gereja."
      },
      {
        id: "pg-kantoria-pemusik",
        name: "[Nama Koordinator Kantoria & Pemusik]",
        initials: "KP",
        group: "Pegawai & Petugas",
        role: "Pemimpin Kantoria & Pemusik",
        scope: "Musik, Liturgi & Pemandu Pujian",
        period: "[Aktif]",
        photo: "assets/images/pelayan-kantoria.jpg",
        bio: "Menampilkan profil pemimpin kantoria dan pemusik yang mengkoordinasikan pelayanan pujian serta musik dalam ibadah jemaat."
      },
      {
        id: "pg-multimedia",
        name: "[Nama Koordinator Multimedia]",
        initials: "MM",
        group: "Pegawai & Petugas",
        role: "Koordinator Multimedia",
        scope: "Visual Ibadah, Audio & Dokumentasi",
        period: "[Aktif]",
        photo: "assets/images/pelayan-multimedia.jpg",
        bio: "Menampilkan profil pemimpin tim multimedia yang menangani layar ibadah, tata suara, foto, video, dan dokumentasi digital jemaat."
      }
    ]
  }
};
