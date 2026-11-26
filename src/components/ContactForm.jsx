import React, { useState } from 'react'
import { Send } from 'lucide-react'
import { services } from '../data/services.js'
import { whatsappLink } from '../utils/whatsapp.js'

const initial = { nombre: '', telefono: '', servicio: '', inmueble: '', ciudad: '', sector: '', descripcion: '' }
const inmuebles = ['Vivienda', 'Local comercial', 'Establecimiento comercial', 'Proyecto industrial', 'Otro']

function validate(v) {
  const e = {}
  if (v.nombre.trim().length < 3) e.nombre = 'Escribe tu nombre completo.'
  if (!/^[0-9+\s-]{7,15}$/.test(v.telefono.trim())) e.telefono = 'Escribe un número de teléfono válido.'
  if (!v.servicio) e.servicio = 'Selecciona un servicio.'
  if (!v.inmueble) e.inmueble = 'Selecciona el tipo de inmueble o proyecto.'
  if (v.ciudad.trim().length < 2) e.ciudad = 'Indica la ciudad o municipio.'
  if (v.sector.trim().length < 3) e.sector = 'Indica el barrio o sector.'
  if (v.descripcion.trim().length < 10) e.descripcion = 'Describe tu solicitud (mínimo 10 caracteres).'
  return e
}

export default function ContactForm() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const onChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
    setSent(false)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    const msg = [
      'Hola, quiero solicitar un servicio de Gas Natural Villavicencio.',
      `Nombre: ${values.nombre.trim()}`,
      `Teléfono: ${values.telefono.trim()}`,
      `Servicio: ${values.servicio}`,
      `Tipo de inmueble o proyecto: ${values.inmueble}`,
      `Ciudad o municipio: ${values.ciudad.trim()}`,
      `Barrio o sector: ${values.sector.trim()}`,
      `Descripción: ${values.descripcion.trim()}`,
    ].join('\n')
    window.open(whatsappLink(msg), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const field = (name, label, input) => (
    <div className={`field ${errors[name] ? 'field--error' : ''}`}>
      <label htmlFor={`f-${name}`}>{label}</label>
      {input}
      {errors[name] && <span className="field__error" role="alert">{errors[name]}</span>}
    </div>
  )
  const common = (name) => ({ id: `f-${name}`, name, value: values[name], onChange, 'aria-invalid': !!errors[name] })

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <h3>Solicita tu servicio</h3>
      {field('nombre', 'Nombre completo', <input type="text" autoComplete="name" {...common('nombre')} />)}
      {field('telefono', 'Número de teléfono', <input type="tel" autoComplete="tel" {...common('telefono')} />)}
      {field('servicio', 'Tipo de servicio',
        <select {...common('servicio')}>
          <option value="">Selecciona un servicio</option>
          {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
        </select>)}
      {field('inmueble', 'Tipo de inmueble o proyecto',
        <select {...common('inmueble')}>
          <option value="">Selecciona una opción</option>
          {inmuebles.map((i) => <option key={i} value={i}>{i}</option>)}
        </select>)}
      {field('ciudad', 'Ciudad o municipio donde requiere el servicio', <input type="text" {...common('ciudad')} />)}
      {field('sector', 'Barrio o sector del servicio', <input type="text" {...common('sector')} />)}
      {field('descripcion', 'Descripción de la solicitud', <textarea rows="4" {...common('descripcion')} />)}
      <button className="btn btn--accent btn--block" type="submit"><Send size={18} aria-hidden="true" /> Enviar por WhatsApp</button>
      <p className="form__note" aria-live="polite">
        {sent
          ? 'Abrimos WhatsApp con tu solicitud. Envía el mensaje desde allí para que podamos atenderte.'
          : 'Al enviar, se abrirá WhatsApp con tu solicitud ya redactada. Esta página no guarda tus datos.'}
      </p>
    </form>
  )
}
