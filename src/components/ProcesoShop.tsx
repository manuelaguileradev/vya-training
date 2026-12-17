import { mensajes, negocio, shop } from '../data/vya'
import WhatsAppButton from './WhatsAppButton'

/** Por qué conviene asesorarse antes de comprar y cómo es el proceso, paso a paso. */
export default function ProcesoShop() {
  return (
    <section className="border-y border-line bg-ink-soft">
      <div className="section">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow">Asesoría gratuita · {shop.asesoria.modalidades}</p>
            <h2 className="heading mt-3">
              Primero te asesoramos, <span className="text-neon text-glow">luego compras</span>
            </h2>
          </div>
          <p className="text-lg text-neutral-300">{shop.asesoria.porque}</p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {shop.proceso.map((paso, i) => (
            <li key={paso.titulo} className="card bg-ink">
              <span className="font-display text-4xl leading-none text-neon">0{i + 1}</span>
              <h3 className="mt-3 font-display text-3xl leading-none tracking-wide text-white">{paso.titulo}</h3>
              <p className="mt-3 text-neutral-400">{paso.texto}</p>
            </li>
          ))}
        </ol>

        <WhatsAppButton numero={negocio.whatsapp.cursos} mensaje={mensajes.shop} className="mt-10 text-base">
          Pedir asesoría gratuita
        </WhatsAppButton>
      </div>
    </section>
  )
}
