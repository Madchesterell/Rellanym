import { useState } from 'react'
import Cards from '../components/Cards'
import Showreel from '../components/Showreel'
import { projects, categories } from '../data/projects'
export default function Works() {
  const [open, setOpen] = useState(false)
  const [cat, setCat] = useState('')
  return (<>
    <section><h1>Karya</h1><p>Eksplorasi bentuk, gerak, dan identitas visual.</p></section>
    <Showreel />
    <section><h2>Karya Unggulan</h2><Cards items={projects.filter(p => p.featured)} /></section>
    <section className="all"><h2>Semua Karya</h2>
      <button className="btn" aria-expanded={open} aria-controls="semua" onClick={() => setOpen(!open)}>{open ? 'Tutup Karya' : 'Lihat Semua Karya'}</button>
      <div id="semua" className={open ? 'fold open' : 'fold'}><div>
        <div className="filters">{['', ...categories].map(c => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c || 'SEMUA'}</button>)}</div>
        <Cards items={projects.filter(p => !cat || p.category === cat)} />
      </div></div></section>
  </>)
}
