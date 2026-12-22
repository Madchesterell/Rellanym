import { useState } from 'react'
import { Play } from 'lucide-react'
import { asset } from './Video'

// Video baru diunduh setelah tombol Play ditekan.
export default function Showreel() {
  const [play, setPlay] = useState(false)
  if (!__SHOWREEL__) return <div className="frame empty">Showreel segera hadir.</div>

  const posterWebp = asset('images/showreel.webp')
  const posterJpg = asset('images/showreel.jpg')

  return (
    <div className="reel">
      <div className="frame">
        {play ? (
          <video
            src={asset('videos/showreel.mp4')}
            poster={posterWebp}
            controls
            autoPlay
            playsInline
            onError={(e) => {
              const v = e.currentTarget
              if (v.poster === posterWebp) v.poster = posterJpg
            }}
          />
        ) : (
          <button onClick={() => setPlay(true)} aria-label="Putar showreel">
            <img
              src={posterWebp}
              alt=""
              loading="lazy"
              onError={(e) => {
                if (e.currentTarget.src.endsWith('.webp')) {
                  e.currentTarget.src = posterJpg
                }
              }}
            />
            <i><Play /></i>
          </button>
        )}
      </div>
    </div>
  )
}
