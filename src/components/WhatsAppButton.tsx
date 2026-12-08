import type { ReactNode } from 'react'
import { whatsappLink } from '../data/vya'
import { WhatsAppIcon } from './Icons'

interface WhatsAppButtonProps {
  numero: string
  mensaje: string
  children: ReactNode
  variante?: 'solido' | 'contorno'
  className?: string
}

/** Botón reutilizable que abre WhatsApp con un mensaje ya escrito. */
export default function WhatsAppButton({
  numero,
  mensaje,
  children,
  variante = 'solido',
  className = '',
}: WhatsAppButtonProps) {
  const estilos =
    variante === 'solido'
      ? 'bg-neon text-white shadow-glow hover:bg-neon-deep'
      : 'border border-neon text-neon hover:bg-neon hover:text-white'

  return (
    <a
      href={whatsappLink(numero, mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors ${estilos} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {children}
    </a>
  )
}
