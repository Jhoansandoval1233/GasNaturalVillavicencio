import React from 'react'
import { MessageCircle, Network, Home, Flame, ShieldAlert, ClipboardCheck, Wrench, Hammer, BadgeCheck } from 'lucide-react'
import { whatsappLink, serviceMessage } from '../utils/whatsapp.js'

const ICONS = { Network, Home, Flame, ShieldAlert, ClipboardCheck, Wrench, Hammer, BadgeCheck }

export default function ServiceCard({ service }) {
  const Icon = ICONS[service.icon] || Flame
  return (
    <article className="service-card">
      <span className="icon-bubble icon-bubble--lg"><Icon size={30} aria-hidden="true" /></span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <a
        className="btn btn--outline"
        href={whatsappLink(serviceMessage(service.title))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Solicitar información sobre ${service.title} por WhatsApp`}
      >
        <MessageCircle size={18} aria-hidden="true" /> Solicitar información
      </a>
    </article>
  )
}
