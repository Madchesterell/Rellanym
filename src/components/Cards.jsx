import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { asset } from './Video'
import { videosOf } from '../data/media'

const cover = m => {
  if (m?.image) return m.image
  const v = videosOf(m)[0]
  return v ? `images/${v}.webp` : null
}

export default function Cards({ items, onOpen }) {
  const Tag = onOpen ? 'button' : Link
  return (
    <div className="grid">
      {items.map(p => {
        const c = cover(p.media)
        return (
          <Tag
            className={c ? 'card' : 'card none'}
            key={p.slug}
            {...(onOpen
              ? { type: 'button', onClick: () => onOpen(p) }
              : { to: p.to || `/${p.slug}`, state: p.state })}
          >
            {c && (
              <img
                src={asset(c)}
                alt=""
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  // WebP missing → try JPEG
                  if (c.endsWith('.webp')) {
                    e.currentTarget.src = asset(c.replace(/\.webp$/, '.jpg'))
                  }
                }}
              />
            )}
            <div>
              <small>{p.category}</small>
              <strong>{p.title}</strong>
              <em>View project <ArrowUpRight size={16} /></em>
            </div>
          </Tag>
        )
      })}
    </div>
  )
}
