<h1 align="center">Andhi Irawan — vCard & Resume Portfolio</h1>

<p align="center">
  <code>Full-Stack Developer & IT Solutions · Jakarta, Indonesia</code><br>
  Portofolio personal & CV interaktif bergaya vCard modern yang dibangun dengan React JS, Vite, dan Tailwind CSS.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white&labelColor=17211D" alt="React 18">
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat&logo=vite&logoColor=white&labelColor=17211D" alt="Vite 6">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat&logo=tailwindcss&logoColor=white&labelColor=17211D" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Responsive-Yes-45A875?style=flat&labelColor=17211D" alt="Responsive design">
  <img src="https://img.shields.io/badge/Brand-AIR-78CC6D?style=flat&labelColor=17211D" alt="AIR Brand">
</p>

<p align="center">
  <img src="docs/screenshot.png" alt="Tampilan portofolio Andhi Irawan pada desktop" width="900">
</p>

---

## Tentang proyek

Website ini adalah portofolio personal dan resume digital **Andhi Irawan**, dibangun menggunakan **React JS**, **Vite**, dan **Tailwind CSS**. Mengusung arsitektur kartu bertingkat (*layered vCard*), tampilan ini memadukan kartu profil tetap di sisi kiri dengan panel konten interaktif di sisi kanan yang dapat digulir secara independen.

## Fitur

- **Kartu profil terpadu** dengan ilustrasi avatar vektor kustom, animasi teks peran, tautan media sosial, serta tombol **Download CV** (pratinjau modal & unduh file `.txt`) dan **Contact Me**.
- **Enam bagian navigasi interaktif**: **About** (profil singkat, layanan, paket harga, *fun facts*), **Resume** (linimasa pengalaman & pendidikan, bar keahlian, skala bahasa, dan *circular coding rings*), **Works** (galeri karya dengan filter kategori & modal studi kasus), **Blog** (daftar tulisan & tampilan baca penuh), **Contact** (peta lokasi & formulir pesan), serta **Products** (katalog produk digital terintegrasi dengan keranjang belanja).
- **Kustomisasi tema real-time**: Mendukung peralihan **Light Mode / Dark Mode**, 5 pilihan warna aksen (*Emerald Green, Ocean Cyan, Sunset Orange, Royal Purple, Coral Red*), serta dukungan arah tata letak **LTR / RTL**.
- **Identitas visual kustom (`AIR`)**: Dilengkapi favicon dan ikon SVG vektor bergaya sirkuit tetesan air (`air` — singkatan dari **Andhi Irawan**).
- **Tata letak responsif** dengan *drawer* menu cepat dan *drawer* keranjang belanja yang nyaman digunakan di desktop maupun perangkat mobile.

## Teknologi

| Bagian | Teknologi |
| --- | --- |
| UI Framework | React JS (JSX) |
| Build Tool | Vite + `@tailwindcss/vite` |
| Styling | Tailwind CSS v4 + Custom Keyframes |
| Ikon | Lucide React & Custom SVG (`AIR`) |
| Tipografi | Google Fonts (`Poppins`) |

## Menjalankan di lokal

Pastikan **Node.js 18 atau lebih baru** sudah terpasang. Klon repository ini lalu jalankan perintah berikut di terminal:

```bash
git clone [https://github.com/andhiirawan/air-react-resume](https://github.com/andhiirawan/air-react-resume)
cd air-react-resume
npm install
npm run dev
```

Buka alamat yang ditampilkan di terminal.

### Perintah lain

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan dengan hot reload |
| `npm run build` | Membuat hasil build produksi di folder `dist/` |
| `npm run preview` | Menjalankan pratinjau lokal dari hasil build produksi |

## Struktur proyek

```text
.
├── docs/
│   └── screenshot.png             # Preview situs untuk halaman repository
├── public/
│   └── favicon.svg                 # Favicon
├── src/
│   ├── AndiCVPortfolio.jsx         # Konten, navigasi, bahasa, interaksi dan ilustrasi avatar lokal
│   ├── App.css                     # Gaya dan breakpoint responsif
│   └── main.tsx                    # Entry point React
├── index.html
├── package.json
└── vite.config.ts
```

## Menyesuaikan konten

Ubah nama, peran, lokasi, teks, pengalaman, daftar karya, artikel, alamat email, dan tautan sosial di `src/AndiCVPortfolio.jsx`. Untuk mengganti avatar, ubah svg di `src/AndiCVPortfolio.jsx`. Ganti isi CV contoh di `src/AndiCVPortfolio.jsx` dengan CV final agar tombol **Save CV File** menampilkan informasi yang benar.

Konten pengalaman, proyek, lokasi, dan kontak yang ada saat ini merupakan contoh awal. Periksa dan sesuaikan sebelum digunakan sebagai portofolio publik.

## Kontak

Untuk pertanyaan atau peluang kolaborasi, gunakan bagian **Contact Me** di website atau hubungi melalui tautan sosial yang ditampilkan pada kartu profil.

---

<p align="center">
  Dibuat dengan <code>React</code>, dan ❤️ oleh <b>Andhi Irawan</b>.
</p>