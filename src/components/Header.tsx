import { useState } from 'react'
import { mensajes, navegacion, negocio, whatsappLink } from '../data/vya'
import Logo from './Logo'
import { CloseIcon, MenuIcon, WhatsAppIcon } from './Icons'

export default function Header() {
  // useState guarda si el menú móvil está abierto. Al cambiarlo, React vuelve a dibujar el componente.
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" className="flex items-center gap-3" onClick={cerrar}>
          <Logo className="h-10 w-10" />
          <span className="font-display text-2xl tracking-wide text-white">{negocio.nombre}</span>
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navegacion.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm font-medium text-neutral-300 transition-colors hover:text-neon">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(negocio.whatsapp.cursos, mensajes.cursos)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-neon px-4 py-2 text-sm font-semibold text-white shadow-glow-sm transition-colors hover:bg-neon-deep sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            type="button"
            className="rounded-lg p-2 text-white md:hidden"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            onClick={() => setAbierto(!abierto)}
          >
            {abierto ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Renderizado condicional: el menú solo existe en el DOM cuando "abierto" es true */}
      {abierto && (
        <nav id="menu-movil" aria-label="Móvil" className="border-t border-line bg-ink md:hidden">
          <ul className="flex flex-col px-5 py-4">
            {navegacion.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={cerrar} className="block py-3 font-display text-2xl tracking-wide text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
