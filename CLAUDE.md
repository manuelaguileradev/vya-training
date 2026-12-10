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
- **React + Vite + TypeScript + Tailwind CSS**, con **React Router** para las páginas (en Netlify lo respalda `public/_redirects`). Es el stack que estoy aprendiendo.
- Sin backend por ahora. Los botones de contacto abren WhatsApp (`https://wa.me/52...`).
- Deploy previsto: Vercel o Netlify (plan gratis).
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
- **Avales:** Centro Evaluador CONOCER–SEP (CE0161-ECE089-12) y registro STPS (VTR 120321EQ0-0013). Es su mayor argumento de venta: debe verse arriba.
- **Dirección:** C. Gob. Antonio Nava 58, Col. Juan de la Luz Enríquez, 91140 Xalapa-Enríquez, Ver.
- **WhatsApp cursos:** 228 603 8086
- **WhatsApp renta de equipo:** 228 234 0094
- **Redes:** Instagram @vya.training · Facebook facebook.com/vyatrainingxalapa
- **Google:** 4.5 ★ (10 reseñas). Se identifica como mujer empresaria y es amigable con LGBTQ+.

### Servicios
1. **Curso Profesional de Audio** (3 módulos)
   - Módulo 1, Tronco común: audio básico, micrófonos, procesadores, amplificadores y bocinas. Complementarias: MIDI, audio digital, lenguaje, electricidad. 40 h de prácticas, 8 meses, 192 h en total.
   - Módulo 2, Audio en vivo: mezcladoras analógicas y digitales, diseño de sistemas, sonorización. Complementarias: Super Rack Performer de Waves, Optimización 1 y 2. 30 h de prácticas, 6 meses, 144 h en total.
   - Módulo 3, Grabación: grabación, técnicas de mezcla, mastering. Complementarias: Pro Tools 1 y 2, DAWs for mastering. 30 h de prácticas, 6 meses, 144 h en total.
   - **Precios de promoción:** inscripción $2,000 (antes $3,000) y mensualidad $2,300 (antes $2,800).
   - **Horarios:** L-Mi-V 12:00–14:00 · Ma-Mi-J 16:00–18:00 · Sábados 9:00–14:00.
   - **Próximo inicio:** NO pongas fechas (todas las publicadas ya pasaron). Usa "Próximo inicio: pregúntanos por WhatsApp".
2. **Certificación EC1202** (Operación de estudio de grabación y transmisión), aval SEP/CONOCER. "Certifícate en solo 2 días": avala tu experiencia, abre más oportunidades y dale validez a tu talento.
3. **Renta de equipo audiovisual:** sonido, iluminación, pantallas LED y equipo profesional. Entrega, instalación y soporte técnico incluidos. Para conciertos, eventos corporativos, fiestas, graduaciones y conferencias. Lema: "Tu evento, nuestro compromiso". Botón "Cotiza ahora" (WhatsApp de renta).
4. **Sala de ensayos** (no hay precios publicados).
5. **Venta de equipo** (no hay detalles publicados).

### Reseñas reales de Google (usar tal cual)
- Carlos Pérez: "El único lugar que hay para aprender audio profesional con gente que realmente sabe, también tienen equipo en renta."
- Atzin Bravo: "Escuela de audio de buen nivel, tienen buenos profesores y equipo bueno para hacer prácticas... Tienen grabaciones de buen nivel."

## Estructura del sitio
Una página por archivo en `src/pages/`. `Layout.tsx` pone en todas el Header, la Ubicación/contacto, el Footer y el botón flotante de WhatsApp.
- **Menú:** Inicio, VYA Show, VYA Training, VYA Shop, Contacto, más botón de WhatsApp (usa el número de la división abierta).
- **Inicio (`/`):** Hero con 3 paneles clicables (Show a la izquierda, Training al centro y destacado, Shop a la derecha), avales, curso, certificación, renta, sala de ensayos y venta, reseñas.
- **Training (`/training`):** portada "Aprende audio profesional con validez oficial", avales, curso (módulos, horarios y precios), certificación EC1202 y reseñas.
- **Show (`/show`):** portada, renta de equipo con CTA "Cotiza ahora" y sala de ensayos.
- **Shop (`/shop`):** página base con invitación a la asesoría gratuita; falta el catálogo.

## Reglas de código
- Un componente de React por sección en `src/components/` (Hero.tsx, Curso.tsx, etc.).
- Los datos del negocio van en un solo archivo, `src/data/vya.ts`, no repetidos en el HTML.
- Mobile-first, HTML semántico, accesible (alt en imágenes, contraste suficiente). Pon title, meta description y Open Graph en index.html.
- Explícame los conceptos de React que uses si no son básicos (estoy aprendiendo).
- Nada de librerías innecesarias.
- Antes de cambios grandes, explícame el plan en 3–5 líneas.

## Pendientes / dudas con el cliente
- La inscripción aparece en $2,000 en un post y en $2,200 en otro (por ahora se usa $2,000).
- Fotos en alta resolución.
- Logos: los tres usan el rosa del sitio (#ff2d95) por decisión nuestra, para que resalten sobre el negro. Training llegó en blanco y negro; Show y Shop, en magenta más oscuro (aprox. #b80070 y #c80088). Confirmar con Ceci el color oficial. Show llegó en JPG: pedir el original en vector. ¿Hay un logo general de VYA? (el Inicio usa el de Training).
- Precios de sala de ensayos y catálogo de venta de equipo.
- VYA Training: temario, duración, precios y avales de producción musical y de música electrónica (solo tenemos el Curso Profesional de Audio). Confirmar si "ingeniería en audio" es curso o carrera, para no prometer un título.
- VYA Show: confirmar si también se rentan instrumentos musicales.
- VYA Shop: productos del catálogo y número de WhatsApp (por ahora usa el de cursos).
- Definir qué contenido del Inicio se pasa a las otras páginas o se elimina (por ahora está repetido a propósito).
- ¿Dominio propio? (p. ej. vyatraining.com.mx)
- Las imágenes de `referencias/` son flyers con texto, no fotos reutilizables: el sitio usa por ahora solo gráficos (logos, brillos e íconos). Faltan fotos del estudio, clases y eventos.
- Imagen Open Graph: `public/og-image.svg` es provisional. WhatsApp/Facebook necesitan PNG/JPG de 1200×630, con URL absoluta cuando haya dominio.
- Horario de atención de la oficina (en Ubicación se muestran los horarios de clases).
- Textos de apoyo redactados por mí (beneficios de la certificación, sala de ensayos, venta de equipo): validarlos con el cliente.
