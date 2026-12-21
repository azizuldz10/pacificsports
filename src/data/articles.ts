import type { ImageMetadata } from 'astro';
import futsalPhoto from '../../jaring lapangan outdoor.jpeg';
import safetyPhoto from '../../produk-safetynet.jpeg';
import installationPhoto from '../../portofolio tambahan2.jpeg';

interface Article {
  slug: string;
  title: string;
  description: string;
  image: ImageMetadata;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[]; checklist?: string[] }[];
}

export const articles: Article[] = [
  {
    slug: 'cara-memilih-jaring-futsal',
    title: 'Cara Memilih Jaring Futsal untuk Lapangan',
    description: 'Bedakan jaring gawang dan jaring pembatas futsal, lalu siapkan ukuran serta foto lapangan untuk meminta penawaran.',
    image: futsalPhoto,
    imageAlt: 'Jaring pembatas hijau di sisi lapangan olahraga luar ruangan.',
    sections: [
      {
        heading: 'Tentukan bagian lapangan yang membutuhkan jaring',
        paragraphs: [
          'Jaring gawang mengikuti rangka gawang dan menahan bola yang masuk. Jaring pembatas dipasang di sisi lapangan untuk membantu menahan bola agar tidak keluar dari area bermain. Catat kebutuhan gawang dan pembatas secara terpisah karena ukuran serta tempat pemasangannya berbeda.',
          'Untuk lapangan yang sudah beroperasi, perhatikan bagian yang sering dilalui bola. Jika bola sering keluar di belakang gawang, tandai sisi itu pada foto atau denah saat berdiskusi dengan pemasok.',
        ],
      },
      {
        heading: 'Ukur area dan dokumentasikan kondisi lapangan',
        paragraphs: [
          'Untuk jaring pembatas, catat perkiraan panjang dan tinggi setiap sisi yang akan ditutup. Tandai bukaan pintu atau akses perawatan. Untuk jaring gawang, catat lebar, tinggi, dan kedalaman rangkanya serta jumlah gawang yang membutuhkan jaring.',
          'Kirim foto dari beberapa sudut agar pemasok bisa melihat tiang, rangka, atau pagar yang tersedia. Sebutkan apakah lapangan berada di dalam ruangan, di bawah atap terbuka, atau di luar ruangan.',
        ],
      },
      {
        heading: 'Siapkan informasi untuk penawaran jaring futsal',
        paragraphs: [
          'Sampaikan lokasi dan jadwal yang diinginkan bersama ukuran awal. Jika butuh jasa pasang, sertakan foto rangka yang ada supaya kebutuhan material dan lingkup pekerjaan bisa dibahas dalam satu penawaran.',
        ],
        checklist: [
          'Jenis jaring yang dibutuhkan, seperti jaring gawang, pembatas, atau keduanya.',
          'Ukuran per sisi lapangan atau ukuran tiap rangka gawang.',
          'Foto lokasi, alamat proyek, dan kebutuhan pemasangan.',
        ],
      },
    ],
  },
  {
    slug: 'jaring-safety-dan-jaring-kasa',
    title: 'Memilih Jaring Safety dan Jaring Kasa',
    description: 'Kenali perbedaan bukaan jaring safety bersimpul dan jaring kasa, serta data yang perlu disiapkan untuk pembatas area.',
    image: safetyPhoto,
    imageAlt: 'Detail simpul tali dan bukaan pada jaring pengaman berwarna gelap.',
    sections: [
      {
        heading: 'Mulai dari fungsi pembatas yang dibutuhkan',
        paragraphs: [
          'Untuk memilih jaring pembatas, jelaskan area yang ingin ditutup dan alasan pemasangannya. Pembatas di sisi lapangan, penutup celah pada pagar, dan pemisah area kerja bisa memerlukan ukuran atau bukaan yang berbeda. Foto lokasi membantu menunjukkan hal yang perlu dibahas.',
          'Jika pekerjaan sudah memiliki spesifikasi dari pengelola lokasi, sertakan spesifikasi tersebut saat meminta penawaran. Informasi itu membantu pemasok membahas jenis jaring dan cara pemasangan yang sesuai dengan kebutuhan proyek.',
        ],
      },
      {
        heading: 'Bandingkan detail anyaman dan bukaan',
        paragraphs: [
          'Safety net bersimpul memiliki bukaan yang dibentuk oleh tali dan simpul. Jaring kasa punya anyaman lebih rapat. Perhatikan foto detail atau contoh barang untuk memahami bukaan dan bentuk setiap jenis sebelum memilih.',
          'Perkirakan seberapa luas area yang akan ditutup dan bagian mana yang perlu dibiarkan terbuka. Bila lokasi sudah memiliki bingkai, pagar, atau tiang, foto bagian tepi dan aksesnya agar kebutuhan pemasangan lebih mudah diperkirakan.',
        ],
      },
      {
        heading: 'Catat kebutuhan sebelum meminta harga',
        paragraphs: [
          'Saat menghubungi Pacific Sports, sampaikan fungsi, ukuran, dan kondisi lokasi. Jika belum tahu jenis jaring yang akan dipesan, mulai dengan menjelaskan penggunaan dan mengirim foto area.',
        ],
        checklist: [
          'Fungsi pembatas dan spesifikasi yang diminta pengelola proyek.',
          'Perkiraan panjang dan tinggi tiap bagian yang akan ditutup.',
          'Jumlah bidang, foto lokasi, dan kebutuhan jasa pasang.',
        ],
      },
    ],
  },
  {
    slug: 'cara-pesan-jaring-dan-jasa-pasang-bekasi',
    title: 'Cara Memesan Jaring dan Jasa Pasang di Bekasi',
    description: 'Siapkan ukuran, jumlah, foto lokasi, dan ruang lingkup pekerjaan untuk meminta penawaran jaring atau jasa pasang di Bekasi.',
    image: installationPhoto,
    imageAlt: 'Jaring pembatas di sisi lapangan dengan deretan tiang putih.',
    sections: [
      {
        heading: 'Tentukan kebutuhan pengadaan dan pemasangan',
        paragraphs: [
          'Sebelum meminta harga, tentukan fungsi jaring dan bagian lokasi yang membutuhkan pemasangan. Sebutkan apakah pesanan berupa suplai jaring saja atau mencakup jasa pasang. Lingkup pekerjaan yang jelas memudahkan pembahasan kebutuhan material, akses kerja, dan jadwal.',
          'Jika Anda sedang mengganti jaring yang sudah terpasang, sertakan foto jaring lama dan rangkanya. Tandai sisi yang ingin diganti pada foto supaya jumlah bidang dan bagian yang perlu dikerjakan lebih mudah dipahami.',
        ],
      },
      {
        heading: 'Kirim ukuran per bidang dan foto lokasi',
        paragraphs: [
          'Catat perkiraan ukuran tiap bidang, terutama bila panjang atau tinggi antara satu sisi dan sisi lainnya berbeda. Sertakan jumlah bidang dan foto yang memperlihatkan kondisi lokasi seperti pintu, pagar, tiang, atau rangka yang sudah ada.',
          'Alamat proyek dan target waktu membantu membahas kebutuhan pengadaan. Saat ukuran belum pasti, tandai angka sebagai perkiraan agar detailnya bisa dikonfirmasi sebelum pemesanan dilanjutkan.',
        ],
      },
      {
        heading: 'Periksa ruang lingkup dalam penawaran',
        paragraphs: [
          'Saat penawaran diterima, cocokkan jenis dan ukuran jaring, jumlah yang dipesan, serta pekerjaan pemasangan yang tercantum. Minta rincian untuk bagian yang perlu dikonfirmasi dan bahas jadwal sebelum menyepakati pemesanan.',
        ],
        checklist: [
          'Jenis jaring, ukuran setiap bidang, dan jumlah pesanan.',
          'Kebutuhan suplai, pemasangan, atau penggantian jaring lama.',
          'Alamat pekerjaan, foto lokasi, dan target jadwal.',
        ],
      },
    ],
  },
];
