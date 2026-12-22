import Video, { asset } from './Video'
import { stories } from '../data/stories'
import { videosOf } from '../data/media'
// Isi karya yang dipakai di popup dan di halaman detail.
export default function ProjectBody({ p, big }) {
  const story = stories[p.slug]
  const H = big ? 'h1' : 'h2'
  const vids = videosOf(p.media)
  const cap = id => p.media.captions?.[p.media.videos.indexOf(id)]
  return (<>
    <p className="eyebrow">{p.category}{p.year && ` · ${p.year}`}</p><H className="ptitle">{p.title}</H>
    {p.desc && <p className="lead">{p.desc}</p>}
    {vids[0] ? <figure className="hero-video"><Video id={vids[0]} />{cap(vids[0]) && <figcaption>{cap(vids[0])}</figcaption>}</figure> : p.media?.image ? <img className="phone" src={asset(p.media.image)} alt={p.title} /> : <div className="empty">Media karya ini belum tersedia.</div>}
    <dl>{[['Peran saya', p.role], ['Software', p.software], ['Kredit', p.credit]].filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    {story ? story.filter(([, , t]) => t !== 'videos' || vids.length > 1).map(([h, t, kind], i) => <section className="chapter" key={h}><span>0{i + 1}</span><h3>{h}</h3><p>{t}</p>
      {kind === 'videos' && <div className="more-videos">{vids.slice(1).map((v, n) => <figure key={v}><Video id={v} /><figcaption>{cap(v) || `Video ${n + 2} dari ${vids.length}`}</figcaption></figure>)}</div>}</section>) : <p>Cerita di balik karya ini sedang saya tulis.</p>}
  </>)
}
