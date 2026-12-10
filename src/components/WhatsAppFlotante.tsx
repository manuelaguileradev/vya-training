import { whatsappLink } from '../data/vya'
import { useDivisionActual } from '../hooks/useDivisionActual'
import { WhatsAppIcon } from './Icons'

export default function WhatsAppFlotante() {
  const division = useDivisionActual()

  return (
    <a
      href={whatsappLink(division.whatsapp, division.mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/50 transition-transform hover:scale-110"
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  )
}
