import React from 'react'
import { whatsappLink, EMAIL, PHONE_DISPLAY } from '../utils/whatsapp.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <div className="footer__brand">
            <img src="/images/logo-gas-natural.png" alt="Logotipo de Gas Natural Villavicencio" width="56" height="56" />
            <strong>Gas Natural Villavicencio</strong>
          </div>
          <p>Prestación de servicios relacionados con gas natural para clientes residenciales, comerciales e industriales.</p>
        </div>
        <nav aria-label="Enlaces del pie de página">
          <h3>Navegación</h3>
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#nosotros">Nosotros</a></li>
            <li><a href="#servicios">Servicios</a></li>
            <li><a href="#certificaciones">Certificaciones</a></li>
            <li><a href="#proceso">Cómo trabajamos</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </nav>
        <div>
          <h3>Servicios principales</h3>
          <ul>
            <li>Construcción de redes</li>
            <li>Instalaciones y gasodomésticos</li>
            <li>Reparación de fugas</li>
            <li>Mantenimiento y revisiones</li>
          </ul>
        </div>
        <div>
          <h3>Contacto</h3>
          <ul>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {PHONE_DISPLAY}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <p className="footer__legal">© {new Date().getFullYear()} Gas Natural Villavicencio. Todos los derechos reservados.</p>
    </footer>
  )
}
