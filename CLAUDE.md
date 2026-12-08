# VYA Training: sitio web muestra

## Qué es este proyecto
Sitio muestra (primera idea) para **VYA Training**, escuela de audio y video en Xalapa, Veracruz.
Se lo voy a mandar al cliente como propuesta, así que tiene que verse profesional y funcionar bien en celular.
También es pieza de mi portafolio como desarrollador: el código debe ser limpio, ordenado y fácil de leer.

Desarrollador: Manuel Aguilera (estudiante full stack). Háblame en español, directo y sencillo.
Explícame brevemente lo que haces y por qué, porque también estoy aprendiendo.

## Stack
- **React + Vite + TypeScript + Tailwind CSS**, una sola página (landing). Es el stack que estoy aprendiendo.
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
- Logo circular: "VYA · Training Center · Audio · Video" (rosa sobre negro).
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

## Estructura de la página
1. Header fijo con logo y menú (Cursos, Certificación, Renta, Contacto), más botón de WhatsApp
2. Hero: "Aprende audio profesional con validez oficial". Avales SEP/CONOCER/STPS y CTA a WhatsApp
3. Curso Profesional de Audio: 3 tarjetas de módulo, horarios y precios de promoción
4. Certificación EC1202
5. Renta de equipo audiovisual, con CTA "Cotiza ahora"
6. Sala de ensayos y venta de equipo (bloque corto)
7. Reseñas, con la calificación de Google 4.5 ★
8. Ubicación: mapa embebido de Google Maps, dirección y horarios
9. Footer con redes, teléfonos y botón flotante de WhatsApp

## Reglas de código
- Un componente de React por sección en `src/components/` (Hero.tsx, Curso.tsx, etc.).
- Los datos del negocio van en un solo archivo, `src/data/vya.ts`, no repetidos en el HTML.
- Mobile-first, HTML semántico, accesible (alt en imágenes, contraste suficiente). Pon title, meta description y Open Graph en index.html.
- Explícame los conceptos de React que uses si no son básicos (estoy aprendiendo).
- Nada de librerías innecesarias.
- Antes de cambios grandes, explícame el plan en 3–5 líneas.

## Pendientes / dudas con el cliente
- La inscripción aparece en $2,000 en un post y en $2,200 en otro (por ahora se usa $2,000).
- Fotos en alta resolución y logo en vector (SVG/PNG sin fondo).
- Precios de sala de ensayos y catálogo de venta de equipo.
- ¿Dominio propio? (p. ej. vyatraining.com.mx)
- Las imágenes de `referencias/` son flyers con texto, no fotos reutilizables: el sitio usa por ahora solo gráficos (logo SVG recreado en `Logo.tsx`, brillos e íconos). Faltan fotos del estudio, clases y eventos.
- Imagen Open Graph: `public/og-image.svg` es provisional. WhatsApp/Facebook necesitan PNG/JPG de 1200×630, con URL absoluta cuando haya dominio.
- Horario de atención de la oficina (en Ubicación se muestran los horarios de clases).
- Textos de apoyo redactados por mí (beneficios de la certificación, sala de ensayos, venta de equipo): validarlos con el cliente.
