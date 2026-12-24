import { useState } from 'react'
import { experiences } from '../data/content'
import ExperienceModal from '../components/ExperienceModal'

export default function Experience() {
  const [selected, setSelected] = useState(null)

  // Pertahankan susunan halaman awal: timeline utama dan kartu miring "Pengalaman Lain".
  // Enam pengalaman pertama berada di timeline; tiga pengalaman terakhir berada di bagian lain.
  const mainExperiences = experiences.slice(0, 6)
  const otherExperiences = experiences.slice(6)

  return (
    <>
      <section className="timeline">
        <p className="eyebrow">02 / EXPERIENCE</p>
        <h1>Creative Journey.</h1>
        <div className="tl">
          {mainExperiences.map(item => (
            <article className="pop" key={item.id}>
              <i aria-hidden="true" />
              <button
                type="button"
                className="box experience-timeline-card"
                onClick={() => setSelected(item)}
                aria-label={`Lihat detail ${item.title}`}
              >
                <h3>{item.title}</h3>
                <p className="org">{item.organization}</p>
                <span className="pill">{item.role}</span>
                <p>{item.intro}</p>
                <span className="experience-open">Lihat detail ↗</span>
              </button>
              <time>{item.date}</time>
            </article>
          ))}
        </div>
      </section>

      {otherExperiences.length > 0 && (
        <section>
          <p>Pengalaman Lain</p>
          <h2>Pengalaman lainnya yang membentuk saya</h2>
          <ol className="tilt">
            {otherExperiences.map(item => (
              <li className="pop" key={item.id}>
                <button
                  type="button"
                  className="box experience-other-card"
                  onClick={() => setSelected(item)}
                  aria-label={`Lihat detail ${item.title}`}
                >
                  <h3>{item.title}</h3>
                  <p>{item.intro}</p>
                  <span className="experience-open">Lihat detail ↗</span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      )}

      <ExperienceModal
        experience={selected}
        onClose={() => setSelected(null)}
      />
    </>
  )
}
