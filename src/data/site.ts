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

// Aktifkan indexable setelah konten dan domain produksi siap.
export const content: SiteContent = {
  indexable: false,
  title: 'Jual Jaring & Jasa Pasang Bekasi | Pacific Sports',
  description:
    'Pacific Sports di Bekasi melayani penjualan jaring safety, olahraga, dan tambak, suplai kebutuhan proyek, serta jasa kontraktor pemasangan jaring.',
  hero: {
    title: 'Jaring Berkualitas,\nSiap untuk Kebutuhan Anda.',
    description:
      'Dari jaring safety, olahraga, hingga tambak. Pacific Sports melayani penjualan dan suplai jaring, lengkap dengan jasa kontraktor pemasangan sesuai kebutuhan Anda.',
  },
  productsIntro:
    'Temukan jaring untuk kebutuhan safety, olahraga, tambak, dan penggunaan lainnya. Sampaikan fungsi, ukuran, serta jumlah kebutuhan agar pilihan produk sesuai dengan proyek Anda.',
  products: [
    {
      name: 'Jaring Safety',
      description:
        'Untuk kebutuhan pembatas dan pengamanan area. Spesifikasi jaring dibahas berdasarkan fungsi, kondisi lokasi, dan persyaratan proyek.',
      image: '',
      imageAlt: '',
    },
    {
      name: 'Jaring Olahraga',
      description:
        'Untuk lapangan dan fasilitas olahraga, termasuk futsal, voli, dan badminton. Pilih jenis serta ukuran jaring sesuai penggunaan.',
      image: '',
      imageAlt: '',
    },
    {
      name: 'Jaring Tambak',
      description:
        'Untuk kebutuhan tambak dan budidaya perairan. Sampaikan jenis penggunaan, ukuran, dan jumlah kebutuhan untuk menyesuaikan pengadaan.',
      image: '',
      imageAlt: '',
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
