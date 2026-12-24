import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { asset } from './Video'

export default function ExperienceModal({ experience, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    if (experience && !dialog.open) dialog.showModal()
    if (!experience && dialog.open) dialog.close()
  }, [experience])
  return <dialog ref={ref} className="modal experience-modal" aria-label={experience?.title || 'Detail pengalaman'}
    onClose={onClose} onClick={e => { if (e.target === e.currentTarget) ref.current.close() }}>
    {experience && <div className="sheet">
      <button className="x" aria-label="Tutup" onClick={() => ref.current.close()}><X /></button>
      <p className="eyebrow">EXPERIENCE · {experience.date}</p>
      <h2 className="ptitle">{experience.title}</h2>
      <p className="experience-intro">{experience.intro}</p>
      <dl><div><dt>Organisasi</dt><dd>{experience.organization}</dd></div><div><dt>Peran</dt><dd>{experience.role}</dd></div><div><dt>Periode</dt><dd>{experience.date}</dd></div></dl>
      {experience.sections.map(([heading, body], index) => <section className="chapter" key={heading}>
        <span>{String(index + 1).padStart(2, '0')}</span><h3>{heading}</h3><p>{body}</p>
      </section>)}
      {experience.photos?.length > 0 && <section className="experience-documentation">
        <h3>Dokumentasi</h3>
        <p>Dokumentasi kegiatan dan proses.</p>
        <div className="experience-gallery">{experience.photos.map(file => <img key={file} src={asset(`images/experience/${file}`)} alt={`Dokumentasi ${experience.title}`} loading="lazy" onError={e => { e.currentTarget.style.display = 'none' }} />)}</div>
      </section>}
    </div>}
  </dialog>
}
