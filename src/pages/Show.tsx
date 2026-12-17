import EquipoShow from '../components/EquipoShow'
import Extras from '../components/Extras'
import Logo from '../components/Logo'
import Portada from '../components/Portada'
import ProcesoShow from '../components/ProcesoShow'
import Renta from '../components/Renta'
import WhatsAppButton from '../components/WhatsAppButton'
import { mensajes, negocio, renta, salaEnsayos, show } from '../data/vya'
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
        <p className="font-semibold text-white">{renta.descripcion}</p>
        <p className="mt-2">
          No solo rentamos el equipo: también va el personal que lo instala y lo opera. Atendemos {show.cobertura},
          desde {show.capacidad.desde.toLowerCase()} hasta {show.capacidad.hasta.toLowerCase()}.
        </p>
        <WhatsAppButton numero={negocio.whatsapp.renta} mensaje={mensajes.renta} className="mt-8 text-base">
          Cotiza tu evento
        </WhatsAppButton>
      </Portada>
      <Renta />
      <ProcesoShow />
      <EquipoShow />
      <Extras servicios={[salaEnsayos]} />
    </>
  )
}
