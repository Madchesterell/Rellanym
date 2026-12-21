# Abyant Portfolio

## Lokal
    npm install
    npm run assets   # unduh aset asli dari Framer, lalu commit folder public/
    npm run dev

## Deploy
1. Buat repository GitHub, push semua file ke branch `main`.
2. Settings > Pages > Source: **GitHub Actions**.
3. Form (opsional): buat endpoint di Formspree, tambahkan variabel Actions `VITE_FORM_ENDPOINT`.

## Status audit (dari teks HTML, sebagian salinan tersimpan)
Terverifikasi: teks, rute, tautan, ID sebagian aset.
BELUM terverifikasi: warna, font, layout, ukuran, semua animasi (termasuk kecepatan marquee), hover, navbar mobile, field form, posisi tiap video.

## Aset/konten yang kurang
- Thumbnail proyek (beranda, Karya, Orbit Studies) dan font.
- Tautan LinkedIn (di situs asli tidak tampak bertautan).
- Halaman/video Animasi Fundamental, Animasi Spider, Media Sosial, dan isi Motion Grafis selain video.

## Temuan di situs asli
- "Lihat Projects" menuju /projects, menu Karya ada yang ke /page. Di sini keduanya ke /page.
- Masih ada teks contoh ("Shape berwarna adalah placeholder", "Konten contoh untuk diganti").
- MPK tertulis 2025-2026 di judul, 2024-2025 di deskripsi.
