import React from 'react'
import { MessageCircle, ArrowDown, Network, Home, Flame, BadgeCheck } from 'lucide-react'
import { whatsappLink } from '../utils/whatsapp.js'

const chain = [
  { icon: Network, title: 'Redes de gas natural', text: 'Construcción de redes para proyectos residenciales, comerciales e industriales.' },
  { icon: Home, title: 'Instalaciones internas', text: 'Viviendas, locales y establecimientos comerciales.' },
  { icon: Flame, title: 'Gasodomésticos', text: 'Conexión según las condiciones técnicas de la instalación.' },
  { icon: BadgeCheck, title: 'Revisión y certificación', text: 'Revisiones periódicas y certificación por GSS Natural Villavicencio.' },
]

export default function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__tag">Firma instaladora de gas natural en Villavicencio</p>
          <h1 id="hero-title">Soluciones integrales en servicios de gas natural</h1>
          <p className="hero__lead">
            Seguridad, calidad y compromiso en cada servicio. Trabajamos para ofrecer soluciones en instalaciones,
            construcción de redes, mantenimiento, revisiones y certificaciones de gas natural.
          </p>
          <div className="hero__actions">
            <a className="btn btn--accent" href="#servicios"><ArrowDown size={18} aria-hidden="true" /> Conoce nuestros servicios</a>
            <a className="btn btn--ghost" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> Solicita información por WhatsApp
            </a>
          </div>
        </div>
        <aside className="hero__panel" aria-label="Alcance de nuestros servicios">
          <h2>De la red al gasodoméstico</h2>
          <ol className="chain">
            {chain.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="chain__icon"><Icon size={22} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  )
}
