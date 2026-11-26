import React from 'react'
import { BadgeCheck, ClipboardList, FileSearch, MessageCircle, Info } from 'lucide-react'
import { whatsappLink } from '../utils/whatsapp.js'

const CERT_MESSAGE =
  'Hola, quiero consultar el proceso de revisión y certificación de mi instalación de gas natural con Gas Natural Villavicencio.'

export default function Certifications() {
  return (
    <section id="certificaciones" className="section certs" aria-labelledby="certs-title">
      <div className="container certs__grid">
        <div>
          <h2 id="certs-title" className="section__title section__title--light">Certificaciones y revisiones de gas natural</h2>
          <p>
            En Gas Natural Villavicencio ofrecemos orientación sobre los procesos de revisión y certificación de
            instalaciones de gas natural. Los servicios de certificación son realizados por GSS Natural Villavicencio.
          </p>
          <div className="certs__actions">
            <a className="btn btn--accent" href={whatsappLink(CERT_MESSAGE)} target="_blank" rel="noopener noreferrer">
              <Info size={18} aria-hidden="true" /> Consultar el proceso
            </a>
            <a className="btn btn--ghost" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> Escribir por WhatsApp
            </a>
          </div>
        </div>
        <ul className="certs__cards">
          <li><FileSearch size={28} aria-hidden="true" /><div><h3>Revisiones periódicas</h3><p>Revisión de las instalaciones para verificar sus condiciones y atender los requerimientos correspondientes.</p></div></li>
          <li><ClipboardList size={28} aria-hidden="true" /><div><h3>Orientación sobre requisitos</h3><p>Te explicamos qué debes tener en cuenta antes de iniciar el proceso.</p></div></li>
          <li><BadgeCheck size={28} aria-hidden="true" /><div><h3>Certificación por GSS Natural Villavicencio</h3><p>Coordinamos el proceso; la certificación la realiza GSS Natural Villavicencio.</p></div></li>
        </ul>
      </div>
    </section>
  )
}
