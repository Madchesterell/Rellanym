import { useEffect } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { nav, social } from '../data/content'
export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return (<>
    <header><Link to="/">Hallo, Kamu!</Link><nav>{nav.map(([to, t]) => <NavLink key={to} to={to} end>{t}</NavLink>)}</nav></header>
    <main><Outlet /></main>
    <footer><span>Abyantara © 2026</span><a href={social.whatsapp}>WhatsApp</a><a href={social.instagram}>Instagram</a></footer>
  </>)
}
