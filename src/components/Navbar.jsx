import React, { useEffect, useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { whatsappLink } from '../utils/whatsapp.js'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#certificaciones', label: 'Certificaciones' },
  { href: '#proceso', label: 'Cómo trabajamos' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#inicio" className="navbar__brand" aria-label="Gas Natural Villavicencio, inicio">
          <img src="/images/logo-gas-natural.png" alt="Logotipo de Gas Natural Villavicencio" width="48" height="48" />
          <span>Gas Natural <small>Villavicencio</small></span>
        </a>
        <nav id="menu-principal" className={`navbar__links ${open ? 'is-open' : ''}`} aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a className="btn btn--accent navbar__cta" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" /> Solicitar asesoría
          </a>
        </nav>
        <button
          className="navbar__toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  )
}
