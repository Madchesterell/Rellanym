// Satu sumber data. Karya baru cukup ditambah di sini (dan di scripts/routes.mjs otomatis).
// Detail (semua opsional, yang kosong tidak ditampilkan):
// software: 'Blender', role: 'Animation', credit: 'Model dan rig oleh ...', concept: '...',
// process: [{ title: 'Blocking', video: 'videos/anby-blocking.mp4' }, { title: 'Referensi', image: 'projects/anby-ref.webp' }]
// media: { video: 'ID' } atau { image: 'projects/nama.webp' }; kosong = belum tersedia.
export const categories = ['3D ANIMASI', 'MOTION GRAFIS', 'DESAIN GRAFIS']
export const projects = [
  { slug: 'motion-grafis', featured: true, category: 'MOTION GRAFIS', title: 'Motion Grafis', media: { video: '2xAQX7TkHsJHuxZmohAyO8aWJSU' } },
  { slug: 'karya-animasi-3d', featured: true, category: '3D ANIMASI', title: '3D Animasi', media: { video: 'EEcRXAVo5I7vLjTmfmsFHJHWP4' } },
  { slug: 'animate-anby', featured: true, category: '3D ANIMASI', title: 'Animasi Anby', media: { video: '2lZgFvravpnjvAwT3Cr7dddr7Uc' }, desc: 'Karya animasi 3D yang saya rancang, sekaligus menjadi pengalaman belajar yang hangat dan menyenangkan bagi saya.' },
  { slug: 'desain-instagram-mpk-anargya', media: { image: 'projects/mpk.webp' }, category: 'DESAIN GRAFIS', title: 'Desain Instagram Mpk Anargya' },
  { slug: 'desain-instagram-skapa-futsal', media: { image: 'projects/skapa.webp' }, category: 'DESAIN GRAFIS', title: 'Desain Instagram Skapa Futsal' },
  { slug: 'desain-instagram-ikrar-sempat', media: { image: 'projects/ikrar.webp' }, category: 'DESAIN GRAFIS', title: 'Desain Instagram Ikrar Sempat' },
  { slug: 'animasi-fundamental', category: '3D ANIMASI', title: 'Animasi Fundamental', extra: true },
  { slug: 'animasi-spider', category: '3D ANIMASI', title: 'Animasi Spider', extra: true }
]
