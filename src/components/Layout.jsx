import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle, Linkedin, Instagram } from 'lucide-react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { nav, social } from '../data/content'
export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0); setOpen(false)
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('main section:not(.timeline), main .pop').forEach(el => { el.classList.add('reveal'); io.observe(el) })
    return () => io.disconnect()
  }, [pathname])
  return (<>
    <header><Link to="/">Hallo, Kamu!</Link><button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><nav className={open ? 'open' : ''}>{nav.map(([to, t]) => <NavLink key={to} to={to} end>{t}</NavLink>)}</nav></header>
    <main key={pathname}><Outlet /></main>
    <footer><span>Abyantara © 2026</span><div className="icons"><a href={social.whatsapp} aria-label="WhatsApp"><MessageCircle /></a><span title="LinkedIn (belum ada tautan)"><Linkedin /></span><a href={social.instagram} aria-label="Instagram"><Instagram /></a></div></footer>
  </>)
}
