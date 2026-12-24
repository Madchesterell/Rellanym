import Video, { asset } from './Video'
// Showreel mengikuti aturan autoplay saat terlihat dan pause saat keluar layar.
export default function Showreel() {
  if (!__SHOWREEL__) return <div className="frame empty">Showreel segera hadir.</div>
  return <div className="reel"><div className="frame">
    <Video id="showreel" poster={asset('images/showreel.webp')} />
  </div></div>
}
