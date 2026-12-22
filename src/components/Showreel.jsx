import { useState } from 'react'
import { Play } from 'lucide-react'
import { asset } from './Video'
// Video baru diunduh setelah tombol Play ditekan.
export default function Showreel() {
  const [play, setPlay] = useState(false)
  if (!__SHOWREEL__) return <div className="frame empty">Showreel segera hadir.</div>
  return <div className="reel"><div className="frame">{play
      ? <video src={asset('videos/showreel.mp4')} poster={asset('images/showreel.webp')} controls autoPlay playsInline />
      : <button onClick={() => setPlay(true)} aria-label="Putar showreel"><img src={asset('images/showreel.webp')} alt="" loading="lazy" /><i><Play /></i></button>}</div></div>
}
