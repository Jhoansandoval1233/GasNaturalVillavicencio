import React from 'react'
import { MessageCircle, Mail, MapPin, Phone } from 'lucide-react'
import ContactForm from './ContactForm.jsx'
import { whatsappLink, EMAIL, PHONE_DISPLAY } from '../utils/whatsapp.js'

export default function Contact() {
  return (
    <section id="contacto" className="section section--tint" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__info">
          <h2 id="contact-title" className="section__title">Contacto</h2>
          <p className="contact__name">Gas Natural Villavicencio</p>
          <ul className="contact__list">
            <li><Phone size={22} aria-hidden="true" /><span>WhatsApp: <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{PHONE_DISPLAY}</a></span></li>
            <li><Mail size={22} aria-hidden="true" /><span>Correo: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></span></li>
            <li><MapPin size={22} aria-hidden="true" /><span>Cobertura: Villavicencio y los lugares donde se solicite el servicio, según cobertura y coordinación.</span></li>
          </ul>
          <a className="btn btn--accent" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" /> Escribir por WhatsApp
          </a>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
