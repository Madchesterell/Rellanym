import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import ProjectBody from './ProjectBody'
// <dialog> bawaan browser: Escape, fokus keyboard, dan latar belakang non-aktif ditangani otomatis.
export default function Modal({ project, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (project && !d.open) d.showModal()
    if (!project && d.open) d.close()
  }, [project])
  return <dialog ref={ref} className="modal" aria-label={project?.title} onClose={onClose} onClick={e => e.target === e.currentTarget && ref.current.close()}>
    {project && <div className="sheet"><button className="x" aria-label="Tutup" onClick={() => ref.current.close()}><X /></button><ProjectBody p={project} /></div>}
  </dialog>
}
