import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { asset } from './Video'
import { videosOf } from '../data/media'
const cover = m => m?.image || (videosOf(m)[0] && `images/${videosOf(m)[0]}.webp`)
export default function Cards({ items, onOpen }) {
  const Tag = onOpen ? 'button' : Link
  return <div className="grid">{items.map(p => <Tag className={cover(p.media) ? 'card' : 'card none'} key={p.slug} {...(onOpen ? { type: 'button', onClick: () => onOpen(p) } : { to: p.to || `/${p.slug}`, state: p.state })}>
    {cover(p.media) && <img src={asset(cover(p.media))} alt="" loading="lazy" decoding="async" />}
    <div><small>{p.category}</small><strong>{p.title}</strong><em>View project <ArrowUpRight size={16} /></em></div></Tag>)}</div>
}
