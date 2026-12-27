import { mensajes, negocio, shop } from '../data/vya'
import { CheckIcon } from './Icons'
import WhatsAppButton from './WhatsAppButton'

/** Las dos formas de contratar un estudio o cabina: instalación completa o proyecto con equipo. */
export default function InstalacionShop() {
  return (
    <section id="instalacion" className="section">
      <div className="max-w-2xl">
        <p className="eyebrow">Proyectos e instalación</p>
        <h2 className="heading mt-3">Tú decides quién lo instala</h2>
        <p className="mt-4 text-neutral-300">
          Para estudios de grabación, de televisión y cabinas de radio. {shop.instalacion.cobertura}
        </p>
      </div>

      <ul className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8">
        {shop.instalacion.opciones.map((opcion) => (
          <li key={opcion.titulo} className="border-t border-neon/60 pt-5">
            <h3 className="font-display text-4xl leading-none tracking-wide text-white">{opcion.titulo}</h3>
            <p className="mt-3 text-neutral-400">{opcion.texto}</p>
            <ul className="mt-5 space-y-2">
              {opcion.incluye.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-neon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <WhatsAppButton numero={negocio.whatsapp.cursos} mensaje={mensajes.instalacion} className="mt-10 text-base">
        Cuéntanos tu proyecto
      </WhatsAppButton>
    </section>
  )
}
