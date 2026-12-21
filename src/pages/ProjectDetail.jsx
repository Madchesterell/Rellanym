import { Link } from 'react-router-dom'
import Video, { asset } from '../components/Video'
export default function ProjectDetail({ project: p }) {
  return (<article><Link className="btn" to="/page">Kembali ke Karya</Link><h1>{p.title}</h1><p className="eyebrow">{p.category}</p>
    {p.desc && <p>{p.desc}</p>}
    {p.media?.video ? <Video id={p.media.video} /> : p.media?.image ? <img className="phone" src={asset(p.media.image)} alt={p.title} /> : <div className="empty">Media dan deskripsi karya ini belum tersedia.</div>}
    <dl>{[['Konsep', p.concept], ['Software', p.software], ['Peran saya', p.role], ['Tahun', p.year], ['Kredit', p.credit]].filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    {p.process?.length > 0 && <section><h2>Proses</h2><div className="grid">{p.process.map(s => <figure key={s.title}>{s.video ? <video src={asset(s.video)} controls playsInline preload="metadata" /> : <img src={asset(s.image)} alt={s.title} loading="lazy" />}<figcaption>{s.title}</figcaption></figure>)}</div></section>}
  </article>)
}
