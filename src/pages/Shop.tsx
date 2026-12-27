import GarantiaShop from '../components/GarantiaShop'
import InstalacionShop from '../components/InstalacionShop'
import Logo from '../components/Logo'
import OfertaShop from '../components/OfertaShop'
import Portada from '../components/Portada'
import ProcesoShop from '../components/ProcesoShop'
import WhatsAppButton from '../components/WhatsAppButton'
import { mensajes, negocio, shop } from '../data/vya'
import { useTitulo } from '../hooks/useTitulo'

// Pendiente: catálogo informativo con pocos productos (sin tienda en línea).
export default function Shop() {
  useTitulo('VYA Shop | Instrumentos y audio profesional con asesoría gratuita en Xalapa')

  return (
    <>
      <Portada
        etiqueta="VYA Shop"
        titulo={
          <>
            Antes de comprar, <span className="text-neon text-glow">asesórate gratis</span>
          </>
        }
        lateral={<Logo division="shop" className="h-64 w-64 lg:h-80 lg:w-80" />}
      >
        <p className="font-semibold text-white">{shop.descripcion}</p>
        <p className="mt-2">
          Cuéntanos qué necesitas, en persona o por WhatsApp, y te ayudamos a elegir el equipo correcto para tu
          proyecto.
        </p>
        <WhatsAppButton numero={negocio.whatsapp.cursos} mensaje={mensajes.shop} className="mt-8 text-base">
          Pedir asesoría gratuita
        </WhatsAppButton>
      </Portada>
      <OfertaShop />
      <ProcesoShop />
      <InstalacionShop />
      <GarantiaShop />
    </>
  )
}
