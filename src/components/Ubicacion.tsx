import { formatoTelefono, horarios, negocio } from '../data/vya'
import { ClockIcon, PinIcon, WhatsAppIcon } from './Icons'

export default function Ubicacion() {
  const { direccion, whatsapp } = negocio

  return (
    <section id="contacto" className="section">
      <p className="eyebrow">Ubicación y contacto</p>
      <h2 className="heading mt-3">Visítanos en Xalapa</h2>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <div className="card space-y-6">
          <div className="flex gap-3">
            <PinIcon className="h-6 w-6 shrink-0 text-neon" />
            <address className="not-italic">
              <span className="block font-semibold text-white">{direccion.calle}</span>
              {direccion.colonia}
              <br />
              {direccion.cp}
              <a
                href={negocio.mapaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm font-semibold text-neon hover:underline"
              >
                Cómo llegar →
              </a>
            </address>
          </div>

          <div className="flex gap-3">
            <ClockIcon className="h-6 w-6 shrink-0 text-neon" />
            <div>
              <p className="font-semibold text-white">Horarios de clases</p>
              <ul className="mt-1 space-y-1 text-sm">
                {horarios.map((h) => (
                  <li key={`${h.dias} ${h.hora}`}>
                    {h.dias}: {h.hora}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex gap-3">
            <WhatsAppIcon className="h-6 w-6 shrink-0 text-neon" />
            <ul className="space-y-1 text-sm">
              <li>
                Cursos:{' '}
                <a href={`https://wa.me/52${whatsapp.cursos}`} className="font-semibold text-white hover:text-neon">
                  {formatoTelefono(whatsapp.cursos)}
                </a>
              </li>
              <li>
                Renta de equipo:{' '}
                <a href={`https://wa.me/52${whatsapp.renta}`} className="font-semibold text-white hover:text-neon">
                  {formatoTelefono(whatsapp.renta)}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line">
          <iframe
            title={`Mapa de ${negocio.nombre} en Google Maps`}
            src={negocio.mapaEmbed}
            className="h-80 w-full grayscale invert-[0.9] hue-rotate-180 lg:h-full lg:min-h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
