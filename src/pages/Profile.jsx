import { software, education } from '../data/content'
import { asset } from '../components/Video'
export default function Profile() {
  return (<>
    <section><h1>Mengubah ide jadi visual yang bercerita.</h1><p>Saya lagi belajar mengubah ide jadi karya visual yang enak dilihat. Rasa ingin tahu, latihan terus-menerus, dan sedikit keceriaan selalu jadi bagian dari prosesnya.</p>
      <ul className="stats"><li>1+ Tahun</li><li>20+ Karya</li><li>100% Semangat berkarya</li></ul></section>
    <section><h2>Software yang saya pakai sehari-hari.</h2>
      <div className="marquee"><div>{[...software, ...software].map((id, i) => <img key={i} src={asset(`images/${id}.png`)} alt="" loading="lazy" />)}</div></div></section>
    <section><h2>Pendidikan</h2>{education.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</section>
  </>)
}
