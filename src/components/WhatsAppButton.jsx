import React from 'react'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../utils/whatsapp.js'

export default function WhatsAppButton() {
  return (
    <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp a Gas Natural Villavicencio">
      <MessageCircle size={30} aria-hidden="true" />
    </a>
  )
}
