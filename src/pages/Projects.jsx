import Cards from '../components/Cards'
import { projects } from '../data/projects'
export default function Projects() {
  return (<section><p className="eyebrow">PILIHAN KARYA</p><h2>Project yang saya buat dengan rasa ingin tahu.</h2>
    <p>Rasa ingin tahu yang tak pernah padam membawa saya menjelajahi bentuk, gerak, dan cerita hingga menjadi pengalaman yang mudah diingat.</p>
    <p className="tags">3D Animate&emsp;Design Graphic</p><Cards items={projects.filter(p => !p.extra)} />
    <div className="only-mobile"><Cards items={projects.filter(p => p.extra)} /></div></section>)
}
