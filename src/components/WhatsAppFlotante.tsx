import { mensajes, negocio, whatsappLink } from '../data/vya'
import { WhatsAppIcon } from './Icons'

export default function WhatsAppFlotante() {
  return (
    <a
      href={whatsappLink(negocio.whatsapp.cursos, mensajes.cursos)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/50 transition-transform hover:scale-110"
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  )
}
