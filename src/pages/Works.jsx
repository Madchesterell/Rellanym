import { useEffect } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import Cards from '../components/Cards'
import Showreel from '../components/Showreel'
import { projects, categories } from '../data/projects'
const pick = ['animate-anby', 'desain-instagram-mpk-anargya', 'desain-instagram-skapa-futsal', 'desain-instagram-ikrar-sempat']
const featured = [...pick.map(s => projects.find(p => p.slug === s)), { slug: 'lainnya', to: '/page?k=KARYA+LAINNYA', state: 'arsip', category: 'KARYA', title: 'Karya Lainnya' }]
export default function Works() {
  // Kategori disimpan di URL supaya tombol kembali browser tetap bekerja.
  const [q, setQ] = useSearchParams()
  const cat = categories.find(c => c === q.get('k'))
  const go = c => setQ(c ? { k: c } : {}, { preventScrollReset: true })
  const { key, state } = useLocation()
  useEffect(() => { if (state === 'arsip') document.querySelector('.archive').scrollIntoView() }, [key, state])
  return (<>
    <section><p className="eyebrow">03 / WORKS</p><h1>Selected Works.</h1><p>Project yang saya buat dengan rasa ingin tahu.</p><Cards items={featured} /></section>
    <Showreel />
    <section className="archive"><h2>All My Works.</h2><p>Dari ide awal sampai hasil akhir. Pilih satu bidang untuk dijelajahi.</p>
      <div className={cat ? 'panels picked' : 'panels'}>{categories.map((c, i) => <button key={c} aria-pressed={cat === c} onClick={() => go(cat === c ? '' : c)}><span>0{i + 1}</span><b>{c}</b></button>)}</div>
      {cat && <div className="gallery" key={cat}><button className="btn" onClick={() => go('')}>Kembali ke kategori</button><Cards items={projects.filter(p => p.category === cat && p.archive !== false)} /></div>}
    </section>
  </>)
}
