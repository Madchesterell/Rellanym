import { useState } from 'react'
import { experiences } from '../data/content'
import ExperienceModal from '../components/ExperienceModal'
export default function Experience() {
  const [selected, setSelected] = useState(null)
  const main = experiences.slice(0, 7)
  const other = experiences.slice(7)
  const card = item => <button type="button" className="box experience-card" key={item.id} onClick={() => setSelected(item)}>
    <span className="experience-card-top"><span className="eyebrow">{item.date}</span><span className="experience-open">Lihat detail ↗</span></span>
    <h3>{item.title}</h3><p className="org">{item.organization}</p><span className="pill">{item.role}</span><p>{item.intro}</p>
  </button>
  return (<>
    <section className="timeline"><p className="eyebrow">02 / EXPERIENCE</p><h1>Creative Journey.</h1>
      <p>Pengalaman belajar, berkarya, dan mengambil tanggung jawab yang membentuk perjalanan kreatif saya.</p>
      <div className="experience-grid">{main.map(card)}</div>
    </section>
    {other.length > 0 && <section><p className="eyebrow">OTHER ACTIVITIES</p><h2>Pengalaman lainnya</h2><div className="experience-grid">{other.map(card)}</div></section>}
    <ExperienceModal experience={selected} onClose={() => setSelected(null)} />
  </>)
}
