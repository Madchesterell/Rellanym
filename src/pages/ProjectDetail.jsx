import { Link } from 'react-router-dom'
import Video, { asset } from '../components/Video'
export default function ProjectDetail({ project: p }) {
  return (<article><Link className="btn" to="/page">Kembali ke Karya</Link><h1>{p.title}</h1><p className="eyebrow">{p.category}</p>
    {p.desc && <p>{p.desc}</p>}
    {p.media?.video ? <Video id={p.media.video} controls /> : p.media?.image ? <img className="phone" src={asset(p.media.image)} alt={p.title} /> : <div className="empty">Media dan deskripsi karya ini belum tersedia.</div>}
  </article>)
}
