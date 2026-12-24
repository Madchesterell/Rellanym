import { Link } from 'react-router-dom'
import Cards from '../components/Cards'
import { projects } from '../data/projects'
import { ArrowRightCircle as Go } from 'lucide-react'
import { asset } from '../components/Video'
const featuredSlugs = ['zeus-animation-test', 'tugas-akhir-kelas-11', 'desain-instagram-ikrar-sempat']
export default function Home() {
  const featured = featuredSlugs.map(slug => projects.find(p => p.slug === slug)).filter(Boolean)
  return (<>
    <section className="hero"><div><p><b>About Me</b></p><h1>Halo, saya Abyant</h1>
      <p>Saya adalah siswa SMKN 4 Madiun jurusan Animasi yang berfokus pada 3D animate dan graphic design. Saya selalu digerakkan oleh rasa ingin tahu yang tinggi dan semangat untuk terus berkembang.</p>
      <p><b>3D Animator&ensp; Graphic Designer</b></p>
      <Link className="btn" to="/page">Lihat Projects <Go size={16} /></Link> <Link className="btn" to="/contact">Hubungi Saya <Go size={16} /></Link></div>
      <img src={asset('images/CEC0DfJIszNH9iKcmP71wbxt8gM.webp')} alt="Abyant" width="800" height="800" fetchpriority="high" /></section>
    <section><p className="eyebrow">CARA SAYA MEMBANTU</p><h2>Ide yang rapi, pengalaman yang ramah.</h2>
      <div className="grid"><article className="box"><h3>3D Animator</h3><p>Animasi 3D yang hidup dan mudah dinikmati, dibangun dengan detail yang terasa manusiawi.</p></article><article className="box"><h3>Graphic Designer</h3><p>Desain visual yang tajam dan mudah diaplikasikan, dibuat dengan detail yang terasa manusiawi.</p></article></div></section>
    <section><h2>Beberapa Karya pilihan.</h2><Link className="more" to="/page">Lihat Semua Karya→</Link>
      <Cards items={featured} /></section>
  </>)
}
