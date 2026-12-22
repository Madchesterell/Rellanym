// Satu sumber data. Karya baru cukup ditambah di sini (dan di scripts/routes.mjs otomatis).
// Detail (semua opsional, yang kosong tidak ditampilkan):
// software: 'Blender', role: 'Animation', credit: 'Model dan rig oleh ...', concept: '...',
// process: [{ title: 'Blocking', video: 'videos/anby-blocking.mp4' }, { title: 'Referensi', image: 'projects/anby-ref.webp' }]
// media: { video: 'ID' } atau { image: 'projects/nama.webp' }; kosong = belum tersedia.
export const categories = ['3D ANIMASI', 'DESAIN GRAFIS', 'MOTION GRAFIS', 'KARYA LAINNYA']
export const projects = [
  { slug: 'zeus-animation-test', category: '3D ANIMASI', title: 'Zeus Animation Test', year: '2026', media: { videos: ['Run Cycle', 'Walk Cycle', 'Jump Cycle'], captions: ['Run Cycle', 'Walk Cycle', 'Jump Cycle'] } },
  { slug: 'hompimpa-animworks-test', category: '3D ANIMASI', title: 'Hompimpa Animworks Test', year: '2026', media: { videos: ['hompimpa-1', 'hompimpa-2', 'hompimpa-3', 'hompimpa-4'] } },
  { slug: 'tugas-akhir-kelas-11', category: '3D ANIMASI', title: 'Tugas Akhir Kelas 11', year: '2026', role: 'Produser, Director, Art Director, Scriptwriting, 3D Animasi, 3D LRC, Editor', media: { videos: ['tugas-akhir-1', 'tugas-akhir-2', 'tugas-akhir-3', 'tugas-akhir-4', 'tugas-akhir-5'] } },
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
