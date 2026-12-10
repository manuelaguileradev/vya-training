import Logo from '../components/Logo'
import Portada from '../components/Portada'
import WhatsAppButton from '../components/WhatsAppButton'
import { mensajes, negocio } from '../data/vya'
import { useTitulo } from '../hooks/useTitulo'

// Página base. Pendiente: catálogo informativo con pocos productos (sin tienda en línea).
export default function Shop() {
  useTitulo('VYA Shop | Venta de equipo con asesoría gratuita en Xalapa')

  return (
    <Portada
      etiqueta="VYA Shop"
      titulo={
        <>
          Antes de comprar, <span className="text-neon text-glow">asesórate gratis</span>
        </>
      }
      lateral={<Logo division="shop" className="h-64 w-64 lg:h-80 lg:w-80" />}
    >
      <p>Cuéntanos qué necesitas y te ayudamos a elegir tu equipo.</p>
      <WhatsAppButton numero={negocio.whatsapp.cursos} mensaje={mensajes.shop} className="mt-8 text-base">
        Pedir asesoría gratuita
      </WhatsAppButton>
    </Portada>
  )
}
