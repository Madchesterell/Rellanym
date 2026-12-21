import { Link } from 'react-router-dom'
import Video from '../components/Video'
export function SocialStudy() {
  return (<section><p>MY PROJECT</p><h1>Orbit Studies</h1><p>Rasa ingin tahu yang tak pernah padam membawa saya menjelajahi bentuk, gerak, dan cerita hingga menjadi pengalaman yang mudah diingat.</p>
    <p>Social Media · Marketing · Logo · Carousel</p><ul>{[1,2,3,4].map(n => <li key={n}>Social Media / Study 0{n}</li>)}</ul></section>)
}
export function Anby() {
  return (<section><Link to="/page">Kembali ke Projects</Link><h1>Animasi Anby</h1><p>3D ANIMATE</p><p>Karya animasi 3D yang saya rancang, sekaligus menjadi pengalaman belajar yang hangat dan menyenangkan bagi saya.</p><Video id="2lZgFvravpnjvAwT3Cr7dddr7Uc" /></section>)
}
