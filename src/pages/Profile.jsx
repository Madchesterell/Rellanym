import { software, softwareInfo, education } from '../data/content'
import { asset } from '../components/Video'
export default function Profile() {
  return (<>
    <section className="banner"><div><p className="eyebrow">01 / PROFILE</p><h1>Mengubah ide jadi visual yang bercerita.</h1><p>Saya lagi belajar mengubah ide jadi karya visual yang enak dilihat. Rasa ingin tahu, latihan terus-menerus, dan sedikit keceriaan selalu jadi bagian dari prosesnya.</p></div>
      <ul className="stats"><li>1+ Tahun</li><li>30+ Karya</li><li>100% Semangat berkarya</li></ul></section>
    <section><h2>Software yang saya pakai sehari-hari.</h2>
      <div className="soft"><b className="accent">SOFTWARE</b><div className="marquee"><div>{Array(4).fill(software).flat().map((id, i) => <img key={i} src={asset(`images/${id}.webp`)} alt="" loading="lazy" />)}</div></div></div>
      {softwareInfo.some(Boolean) && <ul className="skills">{softwareInfo.map((s, i) => s && <li key={s.name}><img src={asset(`images/${software[i]}.webp`)} alt="" loading="lazy" /><div><b>{s.name}</b><p>{s.skills}</p></div></li>)}</ul>}</section>
    <section><h2>Pendidikan</h2>{education.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</section>
  </>)
}
