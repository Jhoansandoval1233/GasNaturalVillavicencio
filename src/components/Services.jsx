import React from 'react'
import ServiceCard from './ServiceCard.jsx'
import { services } from '../data/services.js'

export default function Services() {
  return (
    <section id="servicios" className="section section--tint" aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title" className="section__title">Nuestros servicios</h2>
        <p className="section__intro">
          Cada solicitud se coordina previamente. Escríbenos por WhatsApp y cuéntanos qué necesitas.
        </p>
        <div className="services__grid">
          {services.map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
      </div>
    </section>
  )
}
