import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { asset } from './Video'
const cover = m => m?.image || (m?.video && `images/${m.video}.webp`)
export default function Cards({ items }) {
  return <div className="grid">{items.map(p => <Link className={cover(p.media) ? 'card' : 'card none'} key={p.slug} to={p.to || `/${p.slug}`} state={p.state}>
    {cover(p.media) && <img src={asset(cover(p.media))} alt="" loading="lazy" decoding="async" />}
    <div><small>{p.category}</small><strong>{p.title}</strong><em>View project <ArrowUpRight size={16} /></em></div></Link>)}</div>
}
