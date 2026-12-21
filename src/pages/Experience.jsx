import { experiences, others } from '../data/content'
export default function Experience() {
  return (<>
    <section><p>JOURNEY</p><h1>Experience</h1>{experiences.map(([t, role, date, d]) => <article key={t}><h3>{t}</h3><p>{role}<br />{date}</p><p>{d}</p></article>)}</section>
    <section><p>Pengalaman Lain</p><h2>Pengalaman lainnya yang membentuk saya</h2><ol>{others.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
  </>)
}
