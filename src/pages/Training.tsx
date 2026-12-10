import Avales from '../components/Avales'
import Certificacion from '../components/Certificacion'
import Curso from '../components/Curso'
import Logo from '../components/Logo'
import Portada from '../components/Portada'
import Resenas from '../components/Resenas'
import SelloAvales from '../components/SelloAvales'
import WhatsAppButton from '../components/WhatsAppButton'
import { especialidades, mensajes, negocio, proximoInicio } from '../data/vya'
import { useTitulo } from '../hooks/useTitulo'

export default function Training() {
  useTitulo('VYA Training | Cursos de audio con validez oficial en Xalapa')

  return (
    <>
      <Portada
        etiqueta="VYA Training"
        titulo={
          <>
            Aprende audio profesional con <span className="text-neon text-glow">validez oficial</span>
          </>
        }
        lateral={<Logo division="training" className="h-64 w-64 rounded-full shadow-glow lg:h-80 lg:w-80" />}
      >
        <SelloAvales />
        <p className="mt-4 font-semibold text-white">Escuela de {especialidades}.</p>
        <p className="mt-2">
          Cursos y certificación en Xalapa. Clases prácticas con equipo real de estudio y de audio en vivo.
        </p>
        <div className="mt-8 flex flex-col gap-3 text-base sm:flex-row">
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
      </Portada>
      <Avales />
      <Curso />
      <Certificacion />
      <Resenas />
    </>
  )
}
