interface Product {
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

interface Service {
  title: string;
  description: string;
}

interface Project {
  title: string;
  image: string;
  imageAlt: string;
}

interface SiteContent {
  indexable: boolean;
  title: string;
  description: string;
  hero: { title: string; description: string };
  productsIntro: string;
  productTypes: string[];
  products: Product[];
  services: Service[];
  orderSteps: { title: string; description: string }[];
  projects: Project[];
  contact: {
    description: string;
    whatsapp: string;
    email: string;
    address: string;
    coordinates: { latitude: number; longitude: number } | null;
  };
}

export const content: SiteContent = {
  indexable: true,
  title: 'Jual Jaring & Jasa Pasang di Bekasi | Pacific Sports',
  description:
    'Pesan jaring futsal, gawang, safety, kasa, dan jaring angkat di Pacific Sports Bekasi. Tanyakan ukuran, suplai proyek, dan jasa pasang lewat WhatsApp.',
  hero: {
    title: 'Jaring Berkualitas,\nSiap untuk Kebutuhan Anda.',
    description:
      'Pacific Sports menjual berbagai jenis jaring untuk lapangan olahraga, pengamanan area, dan kebutuhan proyek. Kami juga melayani suplai dan pemasangan jaring.',
  },
  productsIntro:
    'Sampaikan fungsi, ukuran, serta jumlah kebutuhan agar pilihan jaring sesuai dengan proyek Anda.',
  productTypes: [
    'Jaring Safety / Pengaman',
    'Jaring Pembatas Lapangan',
    'Jaring Futsal',
    'Jaring Gawang',
    'Jaring Voli',
    'Jaring Badminton',
    'Jaring Golf',
    'Jaring Kasa',
    'Jaring Angkat',
    'Paranet',
    'Jaring Keramba',
  ],
  products: [
    {
      name: 'Jaring Safety',
      description:
        'Untuk kebutuhan pembatas dan pengamanan area. Spesifikasi jaring dibahas berdasarkan fungsi, kondisi lokasi, dan persyaratan proyek.',
      image: 'safety.jpeg',
      imageAlt: 'Gulungan jaring safety biru dengan anyaman rapat.',
    },
    {
      name: 'Jaring Olahraga',
      description:
        'Untuk lapangan dan fasilitas olahraga, termasuk futsal, voli, dan badminton. Pilih jenis serta ukuran jaring sesuai penggunaan.',
      image: 'jaring lapangan outdoor.jpeg',
      imageAlt: 'Jaring hijau di sisi lapangan olahraga luar ruangan.',
    },
    {
      name: 'Jaring Gawang',
      description: 'Untuk gawang sepak bola dan futsal. Ukuran jaring mengikuti rangka gawang.',
      image: 'gawang.jpeg',
      imageAlt: 'Jaring putih terpasang pada rangka gawang di tepi lapangan.',
    },
    {
      name: 'Jaring Kasa',
      description: 'Jaring bermata rapat.',
      image: 'kasa.jpeg',
      imageAlt: 'Jaring kasa hijau dengan lubang pengikat pada bagian tepi.',
    },
    {
      name: 'Jaring Angkat',
      description: 'Jaring tali dengan loop pengikat di bagian tepi. Sampaikan ukuran dan kebutuhan pemakaian saat memesan.',
      image: 'produk-jaringangkat.jpeg',
      imageAlt: 'Jaring angkat dari tali putih dengan loop pengikat di bagian tepi.',
    },
    {
      name: 'Safety Net Bersimpul',
      description: 'Jaring pengaman dengan simpul di setiap pertemuan tali.',
      image: 'produk-safetynet.jpeg',
      imageAlt: 'Detail simpul dan bukaan pada jaring pengaman berwarna gelap.',
    },
  ],
  services: [
    {
      title: 'Supplier Jaring Berkualitas',
      description:
        'Dukungan suplai jaring untuk kebutuhan pembelian dan pengadaan proyek. Jenis produk, spesifikasi, serta jumlah kebutuhan dibahas sebelum pemesanan.',
    },
    {
      title: 'Kontraktor Jasa Pemasangan',
      description:
        'Layanan pemasangan jaring sesuai kebutuhan area dan lingkup pekerjaan. Kebutuhan material, kondisi lokasi, serta jadwal pelaksanaan dibahas bersama sebelum pekerjaan dimulai.',
    },
  ],
  orderSteps: [
    {
      title: 'Ceritakan kebutuhan Anda',
      description:
        'Siapkan jenis penggunaan, perkiraan ukuran atau jumlah jaring, dan lokasi kebutuhan. Informasikan juga jika Anda memerlukan jasa pemasangan.',
    },
    {
      title: 'Bahas pilihan dan penawaran',
      description:
        'Diskusikan pilihan jaring, spesifikasi, serta lingkup pemasangan. Penawaran disusun berdasarkan kebutuhan produk dan pekerjaan yang disepakati.',
    },
    {
      title: 'Lanjutkan pengadaan atau pemasangan',
      description:
        'Setelah detail pesanan disepakati, pengadaan jaring dan kebutuhan pemasangan dilanjutkan mengikuti jadwal yang telah dibahas.',
    },
  ],
  projects: [
    {
      title: 'Pemasangan jaring pembatas area',
      image: 'porto1.jpeg',
      imageAlt: 'Jaring pembatas tinggi terpasang di antara deretan tiang rangka di area lapangan.',
    },
    {
      title: 'Proses pemasangan jaring lapangan',
      image: 'porto2.jpeg',
      imageAlt: 'Pekerja memasang jaring biru pada deretan tiang di sisi lapangan.',
    },
    {
      title: 'Pengerjaan jaring pada tiang',
      image: 'porto3.jpeg',
      imageAlt: 'Proses pengikatan jaring pada tiang tinggi oleh pekerja.',
    },
    {
      title: 'Jaring pembatas lapangan olahraga',
      image: 'porto4.jpeg',
      imageAlt: 'Detail jaring biru di sisi lapangan rumput sintetis.',
    },
    {
      title: 'Jaring keliling lapangan rumput sintetis',
      image: 'portofolio tambahan.jpeg',
      imageAlt: 'Jaring mengelilingi lapangan rumput sintetis yang sedang dikerjakan.',
    },
    {
      title: 'Jaring pembatas di sisi lapangan',
      image: 'portofolio tambahan2.jpeg',
      imageAlt: 'Jaring pembatas tinggi ditopang deretan tiang putih di sisi lapangan.',
    },
    {
      title: 'Pengerjaan jaring angkat',
      image: 'porto10.jpeg',
      imageAlt: 'Dua orang membentangkan jaring tali putih di area pengerjaan.',
    },
    {
      title: 'Detail anyaman jaring tali',
      image: 'porto11.jpeg',
      imageAlt: 'Detail simpul jaring tali putih yang dibentangkan di atas tumpukan jaring.',
    },
    {
      title: 'Jaring angkat dibentangkan',
      image: 'porto12.jpeg',
      imageAlt: 'Jaring angkat bertali putih dibentangkan sehingga bentuk dan tepinya terlihat.',
    },
  ],
  contact: {
    description:
      'Butuh jaring untuk proyek Anda? Sampaikan jenis jaring, perkiraan ukuran atau jumlah, serta lokasi kebutuhan. Kami bantu membahas pilihan produk dan pemasangannya.',
    whatsapp: '6285220705156',
    email: '',
    address:
      'Jl. Raya Cikarang, Tambelang, Kampung Bulak Manggah Tengah,\nRT 02/RW 04, Desa Suka Asih, Kecamatan Sukatani,\nKabupaten Bekasi.',
    coordinates: {
      latitude: -6.214385794102401,
      longitude: 107.13518043675859,
    },
  },
};

export const whatsapp = content.contact.whatsapp.trim();
if (whatsapp && !/^[1-9]\d{7,14}$/.test(whatsapp)) {
  throw new Error('Nomor WhatsApp harus berupa 8–15 angka, diawali kode negara tanpa + atau 0 lokal.');
}
export const whatsappHref = whatsapp ? `https://wa.me/${whatsapp}` : undefined;
