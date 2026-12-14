# Pacific Sports

Halaman Astro statis untuk penjualan jaring safety, olahraga, tambak, dan kebutuhan lainnya. Layanan pendukung mencakup suplai jaring serta kontraktor pemasangan. Logo asli tidak diubah; Astro menghasilkan versi WebP yang lebih kecil untuk browser.

Banner utama menggunakan `banner.png` dari pemilik, ditampilkan utuh di bawah header. Astro membuat empat ukuran WebP responsif saat build. Judul, deskripsi, serta tombol produk tetap berupa HTML di bawah banner; di HP susunannya menjadi satu kolom.

Banner diperiksa di browser pada lebar 320, 390, 768, 820, 821, 1440, 1920, dan 2172 px. Rasio 3:1 dipertahankan, tanpa pemotongan atau overflow horizontal. Gambar diprioritaskan saat halaman dibuka dan memiliki teks alternatif.

## Menjalankan

Gunakan Node.js sesuai `.nvmrc` (22.23.4 atau versi LTS lebih baru yang kompatibel).

```bash
nvm use
npm ci
npm run dev
```

```bash
npm run check
npm run build
npm test
npm run preview
```

## Mengisi konten

Edit `src/data/site.ts`. Semua teks dirender sebagai teks biasa, bukan HTML. Setelah menyimpan, Astro memperbarui pratinjau lokal. Untuk website produksi, push perubahan ke branch produksi GitHub.

| Isian | Kegunaan |
| --- | --- |
| `title` | Judul halaman untuk tab browser dan mesin pencari |
| `description` | Deskripsi website untuk mesin pencari |
| `hero.title`, `hero.description` | Judul dan deskripsi bagian pembuka |
| `productsIntro` | Pengantar katalog jaring |
| `products` | Daftar produk: `name`, `description`, `image`, `imageAlt` |
| `services` | Daftar layanan: `title`, `description` |
| `orderSteps` | Alur pemesanan: `title`, `description` |
| `projects` | Daftar proyek: `title`, `image`, `imageAlt` |
| `contact.description` | Pengantar untuk konsultasi atau penawaran |
| `contact.whatsapp` | Nomor internasional, angka saja, diawali kode negara tanpa `+` atau `0` lokal |
| `contact.email`, `contact.address` | Email dan alamat yang ingin ditampilkan |
| `contact.coordinates` | Latitude/longitude untuk tautan lokasi; `null` jika belum ada |

Untuk foto produk, simpan berkas di `public/images/`, lalu isi `image` dengan `/images/nama-file.webp`. Gunakan foto WebP/AVIF yang sudah dikompres dan isi `imageAlt` sesuai isi foto. Kategori produk tampil sebagai kartu teks selama foto belum tersedia. Tombol WhatsApp hanya muncul setelah nomor valid diisi; tidak ada nomor atau tautan pesanan contoh.

Portofolio memakai `porto1.jpeg` sampai `porto4.jpeg` dari pemilik. Untuk menambahkan foto pengerjaan, simpan berkas JPEG/JPG/PNG/WebP/AVIF di folder utama proyek, lalu tambahkan `title`, nama berkas pada `image`, dan `imageAlt` ke `projects` di `src/data/site.ts`. Astro mengoptimalkan thumbnail menjadi WebP responsif dan memuatnya secara lazy. Klik foto membuka gambar asli di tab baru. Build akan berhenti jika berkas foto yang dirujuk tidak ditemukan. Bagian Portofolio dan tautan navigasinya tampil ketika `projects` berisi foto.

Galeri memakai dua kolom di desktop dan satu kolom sampai lebar 820 px. Thumbnail memakai bingkai 4:3; gambar utuh tersedia lewat klik foto. Galeri diperiksa pada lebar 320, 390, 768, 820, 821, 1023, 1024, dan 1440 px, termasuk menu saat HP mendatar dan pembukaan foto asli di tab baru. Judul foto bersifat deskriptif; nama lokasi dan tanggal proyek belum diisi.

`indexable` masih `false` selama tahap preview. Setelah konten dan domain produksi siap, isi environment variable `SITE_URL` dengan URL HTTPS domain asli, lalu ubah `indexable` ke `true`. Build menolak pengindeksan tanpa domain agar canonical tidak mengarah ke domain contoh. Harga, spesifikasi teknis, sertifikasi, cakupan wilayah, ulasan, foto, dan riwayat proyek menunggu data bisnis asli.

WhatsApp `+62 852-2070-5156`, alamat Sukatani, Kabupaten Bekasi, serta koordinat mengikuti data pemilik. Tautan lokasi memakai [Maps URLs resmi Google](https://developers.google.com/maps/documentation/urls/get-started), tanpa embed peta pada halaman. Identitas Bekasi di judul halaman menyatakan lokasi bisnis, bukan janji cakupan pemasangan untuk wilayah yang belum dikonfirmasi.

Tombol WhatsApp mengambang di kanan bawah membuka chat di tab baru. Pada HP tombol memakai ikon untuk menghemat ruang; footer menyediakan ruang tambahan agar tautan Kembali ke atas tetap dapat ditekan. Nomor tujuan mengikuti `contact.whatsapp`, sama dengan tombol pada bagian Kontak.

Footer dibuat ringkas: logo, navigasi, tahun copyright saat build, dan tautan kembali ke atas. Alamat, WhatsApp, serta tautan Google Maps ditampilkan pada bagian Kontak; tautan Kontak di footer mengarah ke bagian tersebut. Logo dan navigasi sejajar di desktop, lalu bertumpuk sampai lebar 820 px. Revisi diperiksa di Chromium pada tujuh lebar 320–1440 px: detail kontak tidak terulang di footer, navigasi serta fokus keyboard bekerja, dan tidak ada overflow atau tautan footer yang tertutup tombol WA mengambang.

## Cloudflare Pages + GitHub

Hubungkan repository melalui integrasi Git Cloudflare Pages:

| Pengaturan | Nilai |
| --- | --- |
| Production branch | `main` (atau branch produksi pilihan lo) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable `NODE_VERSION` | `22.23.4` |
| Environment variable `SITE_URL` | URL HTTPS domain produksi, ketika sudah tersedia |

Setiap push ke branch produksi memicu deployment. Build sepenuhnya statis, tanpa adapter server atau database. Repository dan koneksi Cloudflare belum dibuat oleh proyek ini.

## Acuan desain

Konsep visual awal: [design-concept.png](docs/design-concept.png), ukuran asli 856 × 1838 px. Dibuat dengan Image Gen bawaan berdasarkan logo, dengan arahan halaman putih, biru–oranye, dan Barlow. Konsep menjadi referensi identitas dan layout awal; gambar konsep tidak dimuat oleh website. Setelah konten bisnis diminta, kategori produk dan alur pemesanan diisi. Proyek tanpa portofolio asli disembunyikan.

| Token | Warna |
| --- | --- |
| Latar utama | `#FFFFFF` |
| Biru tua / teks utama | `#082D55` |
| Biru brand | `#075AB8` |
| Oranye / aksen | `#FF6B08` |
| Permukaan sekunder | `#F3F6F9` |
| Garis pembatas | `#DCE4EC` |

Font Barlow disimpan lokal melalui Fontsource: 400 untuk isi, 600 untuk navigasi, dan 800 italic untuk judul. Banner dari pemilik menggantikan grafis jaring dekoratif pada pembuka. Area kosong bersifat statis dan tidak menandakan loading.

Penyesuaian aksesibilitas terhadap konsep: teks tombol oranye menggunakan biru tua agar kontras cukup. Logo pada implementasi menggunakan file asli, bukan reproduksi dari gambar konsep. Pada HP, navigasi menjadi menu native yang mendukung tombol Escape dan menutup setelah tautan dipilih.

Copy utama berasal dari `src/data/site.ts`. Penjualan produk jaring menjadi fokus pembuka dan katalog; supplier serta kontraktor pemasangan menjadi layanan pendukung. Kategori safety, olahraga, dan tambak mengikuti keterangan pemilik. Tidak ada klaim rating, sertifikasi, kapasitas beban, garansi, jumlah pelanggan, atau portofolio contoh.

## Verifikasi implementasi

Build statis berhasil, pemeriksaan Astro menghasilkan 0 error/warning, dan ketiga tes `node:test` lulus. Chromium melalui Playwright dipakai karena Browser/Chrome DevTools MCP tidak tersedia. Setelah konten masuk, ukuran layar yang diperiksa: 320, 390, 600, 601, 768, 820, 821, 856, 1024, dan 1440 px. Tidak ada overflow horizontal, judul terpotong, tumpang tindih navigasi, atau error browser pada pemeriksaan tersebut. Menu seluler aktif sampai lebar 1023 px agar tautan Portofolio ikut muat; susunan konten satu kolom aktif sampai lebar 820 px. Toolbar development dimatikan agar preview tidak menutupi konten.

Konsep awal dan screenshot browser diperiksa langsung dengan `view_image`. Setelah pengisian teks, screenshot desktop 1440 px serta HP 390 px diperiksa ulang; tinggi halaman mengikuti panjang konten. Perbandingan visual:

| Aspek | Hasil pemeriksaan / penyesuaian |
| --- | --- |
| Copy | Konten awal mengikuti kategori dan layanan yang dikonfirmasi pemilik |
| Layout | Banner lebar, pengantar dua kolom, Produk, Layanan, Cara Pemesanan, Kontak, lalu footer; pengantar, produk, dan alur pemesanan menjadi satu kolom di HP |
| Tipografi | Barlow lokal konsisten; ukuran judul dan tombol dirapikan setelah membandingkan screenshot |
| Warna | Putih, biru tua, dan oranye mengikuti token; teks tombol oranye sengaja navy untuk kontras 4,85:1 |
| Aset | Logo serta banner asli dimuat sebagai WebP; banner mempertahankan rasio asli 3:1 agar isinya tidak terpotong |
| Spasi | Gutter, jeda section, dan proporsi area kosong diperiksa pada ukuran konsep dan layar kecil |

Tidak ada masalah visual material yang tersisa pada pemeriksaan ini. Perbedaan yang disengaja: logo serta banner memakai sumber pemilik, dan teks tombol oranye lebih gelap untuk aksesibilitas. Navigasi HP diuji membuka lewat keyboard, menutup setelah tautan dipilih, dan menutup lewat Escape sambil mengembalikan fokus. Skip link, tombol Lihat produk, dan Kembali ke atas berfungsi. Tujuan tautan WhatsApp dan koordinat pada URL peta diperiksa; tidak ada pesan WhatsApp yang dikirim saat QA.

Pengisian konten juga diuji dalam salinan sementara: produk, layanan, foto, kontak, canonical domain, dan escaping teks bekerja. Konten awal, WhatsApp, alamat, tautan lokasi, dan empat foto portofolio kini terisi. Foto produk, lokasi proyek, serta tanggal pengerjaan belum ditambahkan. Deployment Cloudflare dan tracking iklan belum dilakukan. Server development yang diminta berjalan di `http://localhost:4321`.
