import { Link } from 'react-router-dom'
export default function Cards({ items }) {
  return <div className="grid">{items.map(p => <Link className="card" key={p.slug} to={`/${p.slug}`}><small>{p.category}</small><strong>{p.title}</strong></Link>)}</div>
}
