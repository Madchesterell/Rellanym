import { Link } from 'react-router-dom'
import Video, { asset } from '../components/Video'
import { projects } from '../data/projects'
const Row = ({ media, title, children }) => <section className="row"><div className="frame">{media}</div><div><h2 className="accent">{title}</h2><p>{children}</p></div></section>
export default function Works() {
  return (<>
    <section><p className="eyebrow">PILIHAN KARYA</p><h1>Karya Desain</h1><p>Eksplorasi bentuk, gerak, dan identitas visual. Shape berwarna adalah placeholder karya yang dapat diganti.</p></section>
    <Row title="3D Animasi" media={<Video id="EEcRXAVo5I7vLjTmfmsFHJHWP4" />}>Menghidupkan ide melalui ritme gerak dan penceritaan visual yang efektif. Setiap detik dalam proyek motion graphics ini mengabadikan proses pembelajaran yang terstruktur dan komitmen terhadap kualitas.</Row>
    <section className="showreel"><Link to="/page-2"><div className="frame empty" /><h2 className="accent">Showrell 3d Animasi di 2026</h2></Link><Link className="more" to="/animate-anby">Lihat Animasi Anby→</Link></section>
    <section><h2 className="accent">Desain Grafis</h2><p>Eksplorasi komposisi eksperimental dan interaksi visual. Konten contoh untuk diganti dengan cerita proyek asli.</p><h2 className="accent">Media Sosial Project</h2>
      <div className="phones">{['skapa-futsal', 'mpk-anargya', 'ikrar-sempat'].map(k => { const p = projects.find(x => x.slug.endsWith(k)); return <Link key={k} to={`/${p.slug}`} aria-label={p.title}><img src={asset(p.media.image)} alt={p.title} loading="lazy" /></Link> })}</div></section>
    <Row title="Motion Grafis" media={<Video id="2xAQX7TkHsJHuxZmohAyO8aWJSU" />}>Rasa ingin tahu yang tak pernah padam membawa saya menjelajahi bentuk, gerak, dan cerita hingga menjadi pengalaman yang mudah diingat.</Row>
  </>)
}
