import { Link } from 'react-router-dom'
import ProjectBody from '../components/ProjectBody'
import { projects } from '../data/projects'
export default function ProjectDetail({ project: p }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  return (<article className="case"><Link className="btn" to="/page">Kembali ke Karya</Link>
    <ProjectBody p={p} big />
    <Link className="next" to={`/${next.slug}`}><small>Next project</small><b>{next.title} →</b></Link>
  </article>)
}
