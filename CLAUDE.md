# VYA Training: sitio web muestra

## Qué es este proyecto
Sitio muestra (primera idea) para **VYA**, en Xalapa, Veracruz. Contacto del cliente: Ceci.
VYA tiene 3 divisiones; el enfoque principal es **VYA Training**:
- **VYA Training** (`/training`): escuela de ingeniería en audio, producción musical y producción de música electrónica.
- **VYA Show** (`/show`): renta de equipo, siempre con el personal que lo instala y lo opera. Incluye la sala de ensayos.
- **VYA Shop** (`/shop`): venta de equipo. Sin tienda en línea: solo un catálogo informativo de pocos productos que invita a pedir asesoría gratuita antes de comprar.
Se lo voy a mandar al cliente como propuesta, así que tiene que verse profesional y funcionar bien en celular.
También es pieza de mi portafolio como desarrollador: el código debe ser limpio, ordenado y fácil de leer.

Desarrollador: Manuel Aguilera (estudiante full stack). Háblame en español, directo y sencillo.
Explícame brevemente lo que haces y por qué, porque también estoy aprendiendo.

## Stack
- **React + Vite + TypeScript + Tailwind CSS**, con **React Router** para las páginas (en Cloudflare lo respalda `not_found_handling` en `wrangler.jsonc`). Es el stack que estoy aprendiendo.
- Sin backend por ahora. Los botones de contacto abren WhatsApp (`https://wa.me/52...`).
- Deploy: Cloudflare Workers, sirviendo `dist` (configuración en `wrangler.jsonc`).
- Más adelante (venta extra): formulario de inscripción o de cotización de renta con Supabase.

## Comandos
- `npm install`: instalar dependencias
- `npm run dev`: servidor local (http://localhost:5173)
- `npm run build`: compilar para producción

## Identidad visual (respetar, debe parecerse a su Instagram)
- Fondo negro o casi negro (#0a0a0a); acento rosa/magenta neón (aprox. #e0218a / #ff2d95) con brillos (glow).
- Tipografía de títulos condensada y en negritas (p. ej. Bebas Neue u Oswald); texto en Inter o similar.
- Un logo circular por división (rosa sobre negro). Originales en `referencias/logos/`; versiones optimizadas en `src/assets/logos/`, que usa `Logo.tsx`.
- Estilo: estudio de grabación, consolas, luces de escenario. Moderno y con energía, sin saturar.
- Las imágenes de referencia están en `referencias/`. Si falta una foto, usa un placeholder claro y anótalo en la sección "Pendientes".

## Datos del negocio
- **Nombre:** VYA Training (Training Center Audio·Video)
- **Avales:** Centro Evaluador CONOCER de la SEP (cédula CE0161-ECE089-12) y Agente Capacitador Externo de la STPS (registro VTR 120321EQ0-0013), ambos con matrículas vigentes (números confirmados por Ceci, dic. 2026). Es su mayor argumento de venta: debe verse arriba.
- **Dirección:** C. Gob. Antonio Nava 58, Col. Juan de la Luz Enríquez, 91140 Xalapa-Enríquez, Ver.
- **WhatsApp cursos:** 228 603 8086
- **WhatsApp renta de equipo:** 228 234 0094
- **Redes:** Instagram @vya.training · Facebook facebook.com/vyatrainingxalapa
- **Google:** 4.5 ★ (10 reseñas). Se identifica como mujer empresaria y es amigable con LGBTQ+.

### VYA Training (confirmado por Ceci, dic. 2026; detalle en `src/data/vya.ts`)
- Desde 2010: nació porque sus clientes le pedían que les enseñara audio profesional.
- Diferenciadores: prácticas en eventos reales (con público, artistas y operadores) y trabajo con artistas.
- Sin conocimientos previos: de las conexiones de un escenario a mezclar un concierto o una grabación.
- Oferta: Ingeniería en Audio, Producción Musical, Producción de Música Electrónica, cursos personalizados y master classes con ingenieros reconocidos.
- Modelo híbrido: clases en línea y presenciales, con fechas para practicar en sus instalaciones.
- Campo laboral: estudios de grabación y de televisión, cabinas de radio, conciertos y eventos masivos.
- Becas para quien ya trabaja en audio profesional; meses sin intereses.
- Inscripción: pagar inscripción y primera mensualidad, y enviar en digital INE, comprobante de domicilio y comprobante del último grado de estudios (secundaria o preparatoria).
- La EC1202 la puede solicitar cualquiera con conocimientos, aunque no haya estudiado con ellos.

### Servicios
1. **Ingeniería en Audio** (en los flyers: "Curso de Audio Profesional"; 3 módulos, 1 año 8 meses, grupos de máximo 6 personas; al terminar, certificado con validez oficial de CONOCER-SEP)
   - Módulo 1, Tronco común: audio básico, micrófonos, procesadores, amplificadores y bocinas. Complementarias: MIDI, audio digital, lenguaje, electricidad. 40 h de prácticas, 8 meses, 192 h en total.
   - Módulo 2, Audio en vivo: mezcladoras analógicas y digitales, diseño de sistemas, sonorización. Complementarias: Super Rack Performer de Waves, Optimización 1 y 2. 30 h de prácticas, 6 meses, 144 h en total.
   - Módulo 3, Grabación: grabación, técnicas de mezcla, mastering. Complementarias: Pro Tools 1 y 2, DAWs for mastering. 30 h de prácticas, 6 meses, 144 h en total.
   - **Precios de promoción (grupo de enero 2027):** inscripción $2,200 y mensualidad $2,300.
   - **Horarios:** L-Ma-Mi 10:00–12:00 · L-Ma-Mi 16:00–18:00 · Sábados 9:00–14:00.
   - **Próximo inicio:** 18 de enero de 2027. El aviso cambia solo según la fecha (`INICIO_CLASES` en `vya.ts`): anuncia la fecha, durante 2 semanas dice que aún te puedes incorporar y después pasa a "Próximo inicio: pregúntanos por WhatsApp". Para un grupo nuevo, cambiar `INICIO_CLASES` y pedir a Ceci los precios.
2. **Certificación EC1202** (Operación de estudios de grabación y transmisión, nombre confirmado), aval SEP/CONOCER. "Certifícate en solo 2 días": avala tu experiencia, abre más oportunidades y dale validez a tu talento.
3. **Renta de equipo (VYA Show, confirmado por Ceci, dic. 2026):** audio, video, iluminación y backline para artistas, eventos sociales y audiovisuales en Xalapa, Veracruz y alrededores. Desde un café o bar hasta conciertos de 10,000 personas. Hace scouting en el lugar, traslado, montaje y operación con su propio personal (ingenieros de audio, iluminación y video). Tiene paquetes por aforo (no se publican por ahora) y cotizaciones a la medida. El equipo sale de su rider 2026 (Manuel lo tiene; no está en `referencias/`). Decidido con Ceci: solo una selección de lo más relevante, sin fotos por ahora y sin paquetes. La pantalla LED es de 6 × 3 m. El correo de Gmail del rider NO se publica. Lema: "Tu evento, nuestro compromiso". Botón "Cotiza ahora" (WhatsApp de renta).
4. **Sala de ensayos** (no hay precios publicados).
5. **Venta de equipo (VYA Shop, confirmado por Ceci, dic. 2026):** instrumentos musicales y audio profesional. Asesoría gratuita antes de comprar, en persona o por WhatsApp, para evitar errores de selección y problemas de garantía. También asesoría integral e instalación para estudios de grabación, televisión y radio. Proceso: pedir asesoría → recomendaciones → compra informada → instalación y soporte. Instalación: la hacen ellos completa (cableado, canaletas, todo) o venden solo el proyecto (plano) junto con el equipo; atienden normalmente el sureste del país. Garantía según la marca: en general 3 meses directo con la tienda y hasta 1 año con el fabricante en algunas marcas, a través de VYA. Aún sin catálogo de productos.

### Reseñas reales de Google (usar tal cual)
- Carlos Pérez: "El único lugar que hay para aprender audio profesional con gente que realmente sabe, también tienen equipo en renta."
- Atzin Bravo: "Escuela de audio de buen nivel, tienen buenos profesores y equipo bueno para hacer prácticas... Tienen grabaciones de buen nivel."

## Estructura del sitio
Una página por archivo en `src/pages/`. `Layout.tsx` pone en todas el Header, la Ubicación/contacto, el Footer y el botón flotante de WhatsApp.
- **Menú:** Inicio, VYA Show, VYA Training, VYA Shop, Contacto, más botón de WhatsApp (usa el número de la división abierta).
- **Inicio (`/`):** Hero con 3 paneles clicables (Show a la izquierda, Training al centro y destacado, Shop a la derecha), avales, curso, certificación, renta, sala de ensayos y venta, reseñas.
- **Training (`/training`):** portada "Aprende audio profesional con validez oficial", avales, por qué VYA, oferta educativa, curso (módulos, horarios y precios), campo laboral e inscripción, certificación EC1202 y reseñas.
- **Show (`/show`):** portada, renta de equipo con CTA "Cotiza ahora", proceso (scouting a operación) con capacidad, selección del equipo por categoría y sala de ensayos.
- **Shop (`/shop`):** portada con asesoría gratuita, qué vende (instrumentos, audio profesional, proyectos e instalación) y proceso de asesoría en 4 pasos, opciones de instalación y garantías; falta el catálogo.

## Reglas de código
- Un componente de React por sección en `src/components/` (Hero.tsx, Curso.tsx, etc.).
- Los datos del negocio van en un solo archivo, `src/data/vya.ts`, no repetidos en el HTML.
- Mobile-first, HTML semántico, accesible (alt en imágenes, contraste suficiente). Pon title, meta description y Open Graph en index.html.
- Explícame los conceptos de React que uses si no son básicos (estoy aprendiendo).
- Nada de librerías innecesarias.
- Antes de cambios grandes, explícame el plan en 3–5 líneas.

## Pendientes / dudas con el cliente
- Fotos en alta resolución.
- Logos: los tres usan el rosa del sitio (#ff2d95) por decisión nuestra, para que resalten sobre el negro. Training llegó en blanco y negro; Show y Shop, en magenta más oscuro (aprox. #b80070 y #c80088). Confirmar con Ceci el color oficial. Show llegó en JPG: pedir el original en vector. ¿Hay un logo general de VYA? (el Inicio usa el de Training).
- Precios de sala de ensayos.
- VYA Training: Producción Musical y Producción de Música Electrónica solo se mencionan (sin temario, duración ni precio) hasta que Ceci actualice el temario y saque nueva convocatoria. Las descripciones cortas de cada programa las redacté yo: validarlas.
- VYA Shop: productos del catálogo (marcas, fotos) y número de WhatsApp (por ahora usa el de cursos). Las descripciones cortas de "Qué encuentras" las redacté yo: validarlas. Ceci no ha dicho si hay política de cambios y devoluciones.
- Definir qué contenido del Inicio se pasa a las otras páginas o se elimina (por ahora está repetido a propósito).
- ¿Dominio propio? (p. ej. vyatraining.com.mx)
- Las imágenes de `referencias/` son flyers con texto, no fotos reutilizables: el sitio usa por ahora solo gráficos (logos, brillos e íconos). Faltan fotos del estudio, clases y eventos.
- Imagen Open Graph: `public/og-image.svg` es provisional. WhatsApp/Facebook necesitan PNG/JPG de 1200×630, con URL absoluta cuando haya dominio.
- Horario de atención de la oficina (en Ubicación se muestran los horarios de clases).
- Textos de apoyo redactados por mí (beneficios de la certificación, sala de ensayos, venta de equipo): validarlos con el cliente.
