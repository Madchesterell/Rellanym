import { software, education } from '../data/content'
import { asset } from '../components/Video'
export default function Profile() {
  return (<>
    <section className="banner"><div><h1>Mengubah ide jadi visual yang bercerita.</h1><p>Saya lagi belajar mengubah ide jadi karya visual yang enak dilihat. Rasa ingin tahu, latihan terus-menerus, dan sedikit keceriaan selalu jadi bagian dari prosesnya.</p></div>
      <ul className="stats"><li>1+ Tahun</li><li>20+ Karya</li><li>100% Semangat berkarya</li></ul></section>
    <section><h2>Software yang saya pakai sehari-hari.</h2>
      <div className="soft"><b className="accent">SOFTWARE MARQUE</b><div className="marquee"><div>{Array(4).fill(software).flat().map((id, i) => <img key={i} src={asset(`images/${id}.webp`)} alt="" loading="lazy" />)}</div></div></div></section>
    <section><h2>Pendidikan</h2>{education.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</section>
  </>)
}
