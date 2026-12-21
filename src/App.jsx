import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Experience from './pages/Experience'
import Works from './pages/Works'
import Contact from './pages/Contact'
import { SocialStudy } from './pages/Details'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import { projects } from './data/projects'
export default function App() {
  return (<Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="about" element={<Profile />} />
    <Route path="experience" element={<Experience />} />
    <Route path="page" element={<Works />} />
    <Route path="page-2" element={<SocialStudy />} />
    <Route path="projects" element={<Projects />} />
    {projects.map(p => <Route key={p.slug} path={p.slug} element={<ProjectDetail project={p} />} />)}
    <Route path="contact" element={<Contact />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Route></Routes>)
}
