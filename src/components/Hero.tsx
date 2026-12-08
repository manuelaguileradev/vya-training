import { avales, mensajes, negocio, proximoInicio } from '../data/vya'
import { ShieldIcon } from './Icons'
import Logo from './Logo'
import WhatsAppButton from './WhatsAppButton'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-16">
      {/* Fondo decorativo: brillos rosas tipo luces de escenario */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-neon/20 blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-80 w-80 rounded-full bg-neon-deep/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-20 md:grid-cols-[1.4fr_1fr] md:pt-24 md:pb-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-neon/50 bg-neon/10 px-3 py-1 text-xs font-semibold text-white">
            <ShieldIcon className="h-4 w-4 text-neon" />
            Avalados por {avales.map((a) => a.siglas).join(' · ')}
          </p>
          <p className="eyebrow mt-5">{negocio.subtitulo} · {negocio.ciudad}</p>
          <h1 className="mt-3font-display text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl lg:text-8xl">
            Aprende audio profesional con <span className="text-neon text-glow">validez oficial</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-neutral-300">
            Cursos, certificación y renta de equipo audiovisual en Xalapa. Clases prácticas con equipo real de estudio y
            de audio en vivo.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton numero={negocio.whatsapp.cursos} mensaje={mensajes.cursos}>
              Quiero inscribirme
            </WhatsAppButton>
            <a
              href="#cursos"
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 font-semibold text-white transition-colors hover:border-neon hover:text-neon"
            >
              Ver el curso
            </a>
          </div>
          <p className="mt-4 text-sm text-neutral-400">{proximoInicio}</p>
        </div>

        <div className="mx-auto hidden md:block">
          <Logo className="h-72 w-72 drop-shadow-[0_0_40px_rgba(255,45,149,0.45)] lg:h-80 lg:w-80" />
        </div>
      </div>

      {/* Avales: el mayor argumento de venta, visible desde el primer pantallazo */}
      <div className="relative border-y border-line bg-ink-soft/80">
        <ul className="mx-auto grid max-w-6xl gap-px sm:grid-cols-3">
          {avales.map((aval) => (
            <li key={aval.siglas} className="flex items-center gap-4 px-5 py-5">
              <ShieldIcon className="h-9 w-9 shrink-0 text-neon" />
              <div>
                <p className="font-display text-2xl leading-none tracking-wide text-white">{aval.siglas}</p>
                <p className="text-sm text-neutral-400">
                  {aval.nombre} · <span className="text-neutral-300">{aval.detalle}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
