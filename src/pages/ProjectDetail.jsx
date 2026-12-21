import { Link } from 'react-router-dom'
import Video, { asset } from '../components/Video'
import { projects } from '../data/projects'
import { stories } from '../data/stories'
export default function ProjectDetail({ project: p }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  const story = stories[p.slug]
  return (<article className="case"><Link className="btn" to="/page">Kembali ke Karya</Link>
    <p className="eyebrow">{p.category}{p.year && ` · ${p.year}`}</p><h1>{p.title}</h1>
    {p.desc && <p className="lead">{p.desc}</p>}
    {p.media?.video ? <Video id={p.media.video} /> : p.media?.image ? <img className="phone" src={asset(p.media.image)} alt={p.title} /> : <div className="empty">Media karya ini belum tersedia.</div>}
    {story ? story.map(([h, t], i) => <section className="chapter" key={h}><span>0{i + 1}</span><h2>{h}</h2><p>{t}</p></section>) : <p>Cerita di balik karya ini sedang saya tulis.</p>}
    <Link className="next" to={`/${next.slug}`}><small>Next project</small><b>{next.title} →</b></Link>
  </article>)
}
