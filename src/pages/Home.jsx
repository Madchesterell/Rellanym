import { Link } from 'react-router-dom'
import { asset } from '../components/Video'
export default function Home() {
  return (<>
    <section><p>About Me</p><h1>Halo, saya Abyant</h1>
      <p>Saya adalah siswa SMKN 4 Madiun jurusan Animasi yang berfokus pada 3D animate dan graphic design. Saya Selalu digerakkan oleh rasa ingin tahu yang tinggi dan semangat untuk terus berkembang.</p>
      <p>3D Animator · Graphic Designer</p>
      <Link className="btn" to="/page">Lihat Projects</Link> <Link className="btn" to="/contact">Hubungi Saya</Link>
      <img src={asset('images/CEC0DfJIszNH9iKcmP71wbxt8gM.png')} alt="Abyant" /></section>
    <section><p>Cara saya membantu</p><h2>Ide yang rapi, pengalaman yang ramah.</h2>
      <h3>3D Animator</h3><p>Animasi 3D yang hidup dan mudah dinikmati, dibangun dengan detail yang terasa manusiawi.</p>
      <h3>Graphic Designer</h3><p>Desain visual yang tajam dan mudah diaplikasikan, dibuat dengan detail yang terasa manusiawi.</p></section>
    <section><h2>Beberapa project pilihan.</h2>
      <ul><li><Link to="/animate-anby">3D Animasi: Animasi Anby</Link></li><li>3D Animasi: Animasi Fundamental</li><li>3D Animasi: Animasi Spider</li></ul>
      <Link to="/page">Lihat Semua Projects →</Link></section>
  </>)
}
