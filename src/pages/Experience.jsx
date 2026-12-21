import { experiences, others } from '../data/content'
export default function Experience() {
  return (<>
    <section className="timeline"><p className="eyebrow">JOURNEY</p><h1>Experience</h1>{experiences.map(([t, role, date, d]) => <article key={t}><time>{date}</time><div className="box"><h3>{t}</h3><p><b>{role}</b></p><p>{d}</p></div></article>)}</section>
    <section><p>Pengalaman Lain</p><h2>Pengalaman lainnya yang membentuk saya</h2><ol className="tilt">{others.map(([t, d]) => <li className="box" key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
  </>)
}
