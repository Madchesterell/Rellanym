# Abyant Portfolio

## Lokal
    npm install
    npm run assets   # unduh aset asli dari Framer, lalu commit folder public/
    npm run dev

## Deploy
1. Buat repository GitHub, push semua file ke branch `main`.
2. Settings > Pages > Source: **GitHub Actions**.
3. Form (opsional): buat endpoint di Formspree, tambahkan variabel Actions `VITE_FORM_ENDPOINT`.

## Menambah karya
Edit `src/data/projects.js`. Gambar taruh di `public/projects/`, lalu isi `media: { image: 'projects/nama.webp' }`.

## Status
Dicocokkan dari rekaman 47 detik (desktop): warna, layout, navbar, crossfade, fade saat scroll, hover kartu, marquee, timeline. Font dan ukuran adalah perkiraan.
Belum ada: media dan deskripsi 3 desain Instagram, gambar tiga HP, video showreel besar, media Fundamental/Spider, tautan LinkedIn, kartu placeholder di atas Orbit Studies.
Belum terverifikasi: halaman Kontak, detail project, Orbit Studies, kemungkinan halaman /karya-lainnya.
URL detail selain /animate-anby adalah buatan baru.
