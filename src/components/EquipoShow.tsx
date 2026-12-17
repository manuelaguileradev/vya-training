import { mensajes, negocio, show } from '../data/vya'
import { CheckIcon } from './Icons'
import WhatsAppButton from './WhatsAppButton'

/** Selección del equipo disponible para renta, agrupado por categoría. */
export default function EquipoShow() {
  return (
    <section id="equipo" className="section">
      <div className="max-w-2xl">
        <p className="eyebrow">Nuestro equipo</p>
        <h2 className="heading mt-3">Las marcas que piden los riders profesionales</h2>
        <p className="mt-4 text-neutral-300">
          Una muestra de lo que tenemos disponible, desde la consola hasta el backline.
        </p>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {show.equipo.map((grupo) => (
          <li key={grupo.categoria} className="card">
            <h3 className="font-display text-3xl leading-none tracking-wide text-white">{grupo.categoria}</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {grupo.marcas.map((marca) => (
                <li key={marca} className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-neon" />
                  <span>{marca}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-neon/50 bg-ink-soft p-6 md:flex-row md:items-center md:p-8">
        <p className="text-neutral-300">
          <strong className="text-white">¿Tu rider pide algo más?</strong> Mándanoslo y te decimos cómo lo cubrimos.
        </p>
        <WhatsAppButton numero={negocio.whatsapp.renta} mensaje={mensajes.renta} className="shrink-0">
          Envíanos tu rider
        </WhatsAppButton>
      </div>
    </section>
  )
}
