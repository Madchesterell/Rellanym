import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Cards from '../components/Cards'
import Modal from '../components/Modal'
import Showreel from '../components/Showreel'
import Video, { asset } from '../components/Video'
import { projects, categories } from '../data/projects'
const phones = ['desain-instagram-skapa-futsal', 'desain-instagram-mpk-anargya', 'desain-instagram-ikrar-sempat'].map(s => projects.find(p => p.slug === s))
export default function Works() {
  const [q, setQ] = useSearchParams()
  const [open, setOpen] = useState(null)
  const cat = categories.find(c => c === q.get('k'))
  const go = c => setQ(c ? { k: c } : {}, { preventScrollReset: true })
  return (<>
    <section><p className="eyebrow">PILIHAN KARYA</p><h1>Karya Desain</h1><p>Eksplorasi bentuk, gerak, dan identitas visual.</p></section>
    <section><h2 className="accent">3D Animasi</h2><p>Menghidupkan ide melalui ritme gerak dan penceritaan visual yang efektif. Setiap detik dalam proyek ini mengabadikan proses pembelajaran yang terstruktur dan komitmen terhadap kualitas.</p>
      <Showreel /><p className="cap accent">Showreel 3D Animasi di 2026</p></section>
    <section><h2 className="accent">Desain Grafis</h2><p>Eksplorasi komposisi eksperimental dan interaksi visual.</p><h3 className="accent">Media Sosial Project</h3>
      <div className="phones">{phones.map(p => <button key={p.slug} onClick={() => setOpen(p)} aria-label={p.title}><img src={asset(p.media.image)} alt="" loading="lazy" decoding="async" /></button>)}</div></section>
    <section className="row"><div className="frame"><Video id="2xAQX7TkHsJHuxZmohAyO8aWJSU" /></div><div><h2 className="accent">Motion Grafis</h2><p>Rasa ingin tahu yang tak pernah padam membawa saya menjelajahi bentuk, gerak, dan cerita hingga menjadi pengalaman yang mudah diingat.</p></div></section>
    <section className="archive"><h2>All My Works.</h2><p>Dari ide awal sampai hasil akhir. Pilih satu bidang untuk dijelajahi.</p>
      <div className={cat ? 'panels picked' : 'panels'}>{categories.map((c, i) => <button key={c} aria-pressed={cat === c} onClick={() => go(cat === c ? '' : c)}><span>0{i + 1}</span><b>{c}</b></button>)}</div>
      {cat && <div className="gallery" key={cat}><button className="btn" onClick={() => go('')}>Kembali ke kategori</button><Cards items={projects.filter(p => p.category === cat && p.archive !== false)} onOpen={setOpen} /></div>}
    </section>
    <Modal project={open} onClose={() => setOpen(null)} />
  </>)
}
