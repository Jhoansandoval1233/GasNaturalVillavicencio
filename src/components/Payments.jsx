import React from 'react'
import { Banknote, CircleOff } from 'lucide-react'

export default function Payments() {
  return (
    <section id="pagos" className="section section--tint" aria-labelledby="pay-title">
      <div className="container">
        <h2 id="pay-title" className="section__title">Información sobre nuestros pagos</h2>
        <div className="pay__grid">
          <div className="pay-card pay-card--yes">
            <Banknote size={36} aria-hidden="true" />
            <h3>Pago de contado</h3>
            <p>Todos los servicios se manejan mediante pago de contado, conforme a las condiciones acordadas antes de realizar el trabajo.</p>
          </div>
          <div className="pay-card pay-card--no">
            <CircleOff size={36} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
