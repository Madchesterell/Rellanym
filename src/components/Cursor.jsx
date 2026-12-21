import { useEffect, useRef } from 'react'
// Lingkaran pengikut mouse. Cursor bawaan tetap ada; layar sentuh tidak memakainya.
export default function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const el = ref.current
    const move = e => {
      el.style.translate = `${e.clientX}px ${e.clientY}px`
      const t = e.target.closest('a, button')
      el.className = 'cursor on' + (t ? t.classList.contains('card') ? ' view' : ' link' : '')
    }
    const hide = () => { el.className = 'cursor' }
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', hide) }
  }, [])
  return <div ref={ref} className="cursor" aria-hidden="true"><span>Lihat Project</span></div>
}
