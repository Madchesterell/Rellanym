import { useEffect, useRef } from 'react'
export const asset = p => import.meta.env.BASE_URL + p

// Video diputar tanpa suara saat terlihat, dijeda saat keluar dari viewport, dan selalu loop.
export default function Video({ id, poster, className = '' }) {
  const ref = useRef(null)
  const extension = typeof __VIDEOS__ !== 'undefined' && __VIDEOS__[id] || 'mp4'
  useEffect(() => {
    const video = ref.current
    if (!video) return
    video.muted = true
    const play = () => {
      if (document.visibilityState === 'visible') video.play().catch(() => {})
    }
    const pause = () => video.pause()
    if (!('IntersectionObserver' in window)) {
      play()
      return () => pause()
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) play()
        else pause()
      }
    }, { threshold: [0, 0.2] })
    observer.observe(video)
    const onVisibility = () => document.visibilityState === 'visible' ? play() : pause()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      pause()
    }
  }, [id])
  return <video ref={ref} className={className} src={asset(`videos/${id}.${extension}`)}
    poster={poster || asset(`images/${id}.webp`)} controls muted loop playsInline preload="metadata" />
}
