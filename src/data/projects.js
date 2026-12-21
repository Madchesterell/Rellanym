// Satu sumber data. Karya baru cukup ditambah di sini (dan di scripts/routes.mjs otomatis).
// Detail (semua opsional, yang kosong tidak ditampilkan):
// software: 'Blender', role: 'Animation', credit: 'Model dan rig oleh ...', concept: '...',
// process: [{ title: 'Blocking', video: 'videos/anby-blocking.mp4' }, { title: 'Referensi', image: 'projects/anby-ref.webp' }]
// media: { video: 'ID' } atau { image: 'projects/nama.webp' }; kosong = belum tersedia.
export const categories = ['3D ANIMASI', 'DESAIN GRAFIS', 'MOTION GRAFIS', 'KARYA LAINNYA']
export const projects = [
  { slug: 'zeus-animation-test', category: '3D ANIMASI', title: 'Zeus Animation Test' },
  { slug: 'hompimpa-animworks-test', category: '3D ANIMASI', title: 'Hompimpa Animworks Test' },
  { slug: 'tugas-akhir-kelas-11', category: '3D ANIMASI', title: 'Tugas Akhir Kelas 11' },
  { slug: 'desain-instagram-skapa-futsal', category: 'DESAIN GRAFIS', title: 'Futsal Skapa Account', media: { image: 'projects/skapa.webp' } },
  { slug: 'desain-instagram-ikrar-sempat', category: 'DESAIN GRAFIS', title: 'Ikrarsempat Account', media: { image: 'projects/ikrar.webp' } },
  { slug: 'desain-instagram-mpk-anargya', category: 'DESAIN GRAFIS', title: 'MPK Anargya', media: { image: 'projects/mpk.webp' } },
  { slug: 'background-dance-mpls', category: 'MOTION GRAFIS', title: 'Background Dance MPLS' },
  { slug: 'twibbon-pemilos', category: 'MOTION GRAFIS', title: 'Twibbon Pemilos' },
  { slug: 'twibbon-papi-sempat-2027', category: 'MOTION GRAFIS', title: 'Twibbon Pemilihan PAPI Sempat Tahun 2027' },
  { slug: 'film-pendek', category: 'KARYA LAINNYA', title: 'Film Pendek (Sutradara)', year: '2026' },
  { slug: 'website-portofolio', category: 'KARYA LAINNYA', title: 'Website Portofolio (Vibe Coding)', year: '2026' },
  // Hanya di Pilihan Karya (mengikuti website lama), tidak masuk arsip.
  { slug: 'animate-anby', archive: false, category: '3D ANIMASI', title: 'Animasi Anby', media: { video: '2lZgFvravpnjvAwT3Cr7dddr7Uc' }, desc: 'Karya animasi 3D yang saya rancang, sekaligus menjadi pengalaman belajar yang hangat dan menyenangkan bagi saya.' },
  { slug: 'animasi-fundamental', archive: false, category: '3D ANIMASI', title: 'Animasi Fundamental' },
  { slug: 'animasi-spider', archive: false, category: '3D ANIMASI', title: 'Animasi Spider' }
]
