import Extras from '../components/Extras'
import Logo from '../components/Logo'
import Portada from '../components/Portada'
import Renta from '../components/Renta'
import WhatsAppButton from '../components/WhatsAppButton'
import { mensajes, negocio, salaEnsayos } from '../data/vya'
import { useTitulo } from '../hooks/useTitulo'

export default function Show() {
  useTitulo('VYA Show | Renta de equipo audiovisual con personal en Xalapa')

  return (
    <>
      <Portada
        etiqueta="VYA Show"
        titulo={
          <>
            Tu evento con equipo <span className="text-neon text-glow">y personal incluido</span>
          </>
        }
        lateral={<Logo division="show" className="h-64 w-64 lg:h-80 lg:w-80" />}
      >
        <p>No solo rentamos el equipo: también va el personal que lo instala y lo opera durante tu evento.</p>
        <WhatsAppButton numero={negocio.whatsapp.renta} mensaje={mensajes.renta} className="mt-8 text-base">
          Cotiza tu evento
        </WhatsAppButton>
      </Portada>
      <Renta />
      <Extras servicios={[salaEnsayos]} />
    </>
  )
}
