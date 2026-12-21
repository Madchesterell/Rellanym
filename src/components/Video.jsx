import { useEffect, useRef } from 'react'
export const asset = p => import.meta.env.BASE_URL + p
// Video baru diunduh saat terlihat, dan berhenti saat keluar layar.
export default function Video({ id, controls }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.controls = true; return }
    const io = new IntersectionObserver(([e]) => e.isIntersecting ? v.play().catch(() => {}) : v.pause())
    io.observe(v)
    return () => io.disconnect()
  }, [id])
  return <video ref={ref} src={asset(`videos/${id}.mp4`)} poster={asset(`images/${id}.webp`)} muted={!controls} loop playsInline preload="none" controls={controls} />
}
