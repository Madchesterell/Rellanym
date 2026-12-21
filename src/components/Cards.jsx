import { Link } from 'react-router-dom'
import { asset } from './Video'
const cover = m => m?.image || (m?.video && `images/${m.video}.webp`)
export default function Cards({ items }) {
  return <div className="grid">{items.map(p => <Link className="card" key={p.slug} to={`/${p.slug}`}>
    <div className="thumb">{cover(p.media) ? <img src={asset(cover(p.media))} alt="" loading="lazy" decoding="async" /> : <em>Media belum tersedia</em>}</div>
    <small>{p.category}</small><strong>{p.title}</strong></Link>)}</div>
}
