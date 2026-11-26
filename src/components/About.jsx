import React from 'react'
import { Home, Store, Factory } from 'lucide-react'

const sectors = [
  { icon: Home, label: 'Residencial', text: 'Redes internas y conexión de gasodomésticos en viviendas.' },
  { icon: Store, label: 'Comercial', text: 'Instalaciones para locales y establecimientos comerciales.' },
  { icon: Factory, label: 'Industrial', text: 'Construcción de redes para proyectos industriales.' },
]

export default function About() {
  return (
    <section id="nosotros" className="section" aria-labelledby="about-title">
      <div className="container about">
        <div>
          <h2 id="about-title" className="section__title">Firma instaladora de gas natural</h2>
          <p>
            En Gas Natural Villavicencio nos dedicamos a la prestación de servicios relacionados con gas natural,
            ofreciendo soluciones para clientes residenciales, comerciales e industriales.
          </p>
          <p>
            Trabajamos junto a Llanogas, distribuidor de gas natural en el Meta, Cundinamarca y Guaviare, con sede
            principal en Villavicencio. Nuestro rol es la instalación, la construcción de redes y la atención técnica
            de las instalaciones.
          </p>
          <p>
            Nuestro compromiso es brindar atención responsable, soluciones técnicas y acompañamiento durante cada
            trabajo solicitado.
          </p>
        </div>
        <ul className="sectors">
          {sectors.map(({ icon: Icon, label, text }) => (
            <li key={label}>
              <span className="icon-bubble"><Icon size={24} aria-hidden="true" /></span>
              <div><h3>{label}</h3><p>{text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
