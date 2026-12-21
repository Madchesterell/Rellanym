import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle, Mail, Instagram, ArrowUp } from 'lucide-react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { nav, social } from '../data/content'
export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0); setOpen(false)
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('main section:not(.timeline):not(.hero), main .pop, .pop-footer').forEach(el => { el.classList.add('reveal'); io.observe(el) })
    return () => io.disconnect()
  }, [pathname])
  return (<>
    <header><Link to="/">Hallo, Kamu!</Link><button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><nav className={open ? 'open' : ''}>{nav.map(([to, t]) => <NavLink key={to} to={to} end>{t}</NavLink>)}</nav></header>
    <main key={pathname}><Outlet /></main>
    <footer className="pop-footer">
      <div><strong>Abyant</strong><p>3D Animator dan Graphic Designer.</p></div>
      <nav aria-label="Footer">{nav.map(([to, t]) => <Link key={to} to={to}>{t}</Link>)}</nav>
      <div className="icons"><a href={social.instagram} aria-label="Instagram"><Instagram /></a><a href={social.gmail} aria-label="Email"><Mail /></a><a href={social.whatsapp} aria-label="WhatsApp"><MessageCircle /></a></div>
      <span>Abyantara © 2026</span>
      <button className="btn" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>Ke atas <ArrowUp size={16} /></button>
    </footer>
  </>)
}
