import React from 'react'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../utils/whatsapp.js'

const steps = [
  { title: 'Cuéntanos tu necesidad', text: 'Escríbenos por WhatsApp o diligencia el formulario indicando el servicio que requieres.' },
  { title: 'Coordinamos la visita', text: 'Acordamos con el cliente la fecha y las condiciones para atender el servicio en el sitio.' },
  { title: 'Ejecutamos el trabajo', text: 'Nuestra cuadrilla técnica realiza la instalación, reparación, mantenimiento o revisión solicitada.' },
  { title: 'Revisión y certificación', text: 'Cuando aplica, te orientamos en el proceso de certificación, realizado por GSS Natural Villavicencio.' },
]

export default function Process() {
  return (
    <section id="proceso" className="section" aria-labelledby="process-title">
      <div className="container">
        <h2 id="process-title" className="section__title">Cómo trabajamos</h2>
        <p className="section__intro">Un proceso claro, desde tu solicitud hasta la entrega del trabajo.</p>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="steps__n" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="center">
          <a className="btn btn--primary" href={whatsappLink('Hola, quiero coordinar una visita con Gas Natural Villavicencio.')} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" /> Coordinar una visita por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
