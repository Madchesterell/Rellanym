import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle, Mail, Instagram, ArrowUp } from 'lucide-react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import Cursor from './Cursor'
import { nav, social } from '../data/content'
export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' }); setOpen(false)
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('main section:not(.timeline):not(.hero), main .pop, .pop-footer').forEach(el => { el.classList.add('reveal'); io.observe(el) })
    return () => io.disconnect()
  }, [pathname])
  return (<>
    <Cursor />
    <header><Link to="/">Hallo, Kamu!</Link><button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><nav className={open ? 'open' : ''}>{nav.map(([to, t]) => <NavLink key={to} to={to} end>{t}</NavLink>)}</nav></header>
    <main key={pathname}><Outlet /></main>
    <footer className="pop-footer">
      <div className="cols">
        <div><strong>Abyant</strong><p>Portofolio 3D Animator dan Graphic Designer.</p></div>
        <nav aria-label="Footer"><h3>Halaman</h3>{nav.map(([to, t]) => <Link key={to} to={to}>{t}</Link>)}</nav>
        <div><h3>Kontak</h3><a href={social.gmail}>{social.gmail.replace('mailto:', '')}</a>
          <div className="icons">{[[social.instagram, 'Instagram', Instagram], [social.whatsapp, 'WhatsApp', MessageCircle]].map(([href, label, Icon]) => <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer"><Icon /></a>)}<a href={social.gmail} aria-label="Email"><Mail /></a></div></div>
      </div>
      <div className="base"><span>Abyantara © 2026</span><button className="btn" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>Ke atas <ArrowUp size={16} /></button></div>
    </footer>
  </>)
}
