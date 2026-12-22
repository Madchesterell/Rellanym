import Video, { asset } from './Video'
import { stories } from '../data/stories'
// Isi karya yang dipakai di popup dan di halaman detail.
export default function ProjectBody({ p, big }) {
  const story = stories[p.slug]
  const H = big ? 'h1' : 'h2'
  return (<>
    <p className="eyebrow">{p.category}{p.year && ` · ${p.year}`}</p><H className="ptitle">{p.title}</H>
    {p.desc && <p className="lead">{p.desc}</p>}
    {p.media?.video ? <Video id={p.media.video} /> : p.media?.image ? <img className="phone" src={asset(p.media.image)} alt={p.title} /> : <div className="empty">Media karya ini belum tersedia.</div>}
    <dl>{[['Peran saya', p.role], ['Software', p.software], ['Kredit', p.credit]].filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    {story ? story.map(([h, t], i) => <section className="chapter" key={h}><span>0{i + 1}</span><h3>{h}</h3><p>{t}</p></section>) : <p>Cerita di balik karya ini sedang saya tulis.</p>}
  </>)
}
