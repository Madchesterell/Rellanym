// Satu sumber data. Karya baru cukup ditambah di sini (dan di scripts/routes.mjs otomatis).
// Detail (semua opsional, yang kosong tidak ditampilkan):
// software: 'Blender', role: 'Animation', credit: 'Model dan rig oleh ...', concept: '...',
// process: [{ title: 'Blocking', video: 'videos/anby-blocking.mp4' }, { title: 'Referensi', image: 'projects/anby-ref.webp' }]
// media: { video: 'ID' } atau { image: 'projects/nama.webp' }; kosong = belum tersedia.
export const projects = [
  { slug: 'animate-anby', category: '3D ANIMASI', title: 'Animasi Anby', media: { video: '2lZgFvravpnjvAwT3Cr7dddr7Uc' }, desc: 'Karya animasi 3D yang saya rancang, sekaligus menjadi pengalaman belajar yang hangat dan menyenangkan bagi saya.' },
  { slug: 'desain-instagram-mpk-anargya', media: { image: 'projects/mpk.webp' }, category: 'DESAIN GRAFIS', title: 'Desain Instagram Mpk Anargya' },
  { slug: 'desain-instagram-skapa-futsal', media: { image: 'projects/skapa.webp' }, category: 'DESAIN GRAFIS', title: 'Desain Instagram Skapa Futsal' },
  { slug: 'desain-instagram-ikrar-sempat', media: { image: 'projects/ikrar.webp' }, category: 'DESAIN GRAFIS', title: 'Desain Instagram Ikrar Sempat' },
  { slug: 'animasi-fundamental', category: '3D ANIMASI', title: 'Animasi Fundamental', extra: true },
  { slug: 'animasi-spider', category: '3D ANIMASI', title: 'Animasi Spider', extra: true }
]
