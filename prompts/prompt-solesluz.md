Crea una web PREMIUM, CINEMATOGRÁFICA y MUY DINÁMICA, 100% responsive (mobile-first), para **Solesluz Soluciones Solares SL** (Albacete): asesoría energética e instalación de placas solares para empresas y particulares, con más de 20 años de experiencia y +200 instalaciones en toda España. Debe superar claramente a su web actual (WordPress/Elementor genérico) y transmitir confianza, cercanía y tecnología. Es una PROPUESTA DE DISEÑO: aviso discreto "Propuesta de diseño · Web no oficial" y `<meta name="robots" content="noindex, nofollow">`. Todo el texto en español de España.

Te adjunto: `logo-solesluz.png` (logo oficial) y 35 fotos reales de sus obras (`obra-01.jpg` … `obra-35.jpg`): tejados de teja con paneles, cubiertas planas de grava, naves industriales con cubierta de chapa, pérgolas/marquesinas solares en finca, inversores y baterías. USA ESTAS FOTOS REALES en hero, galería y servicios (no uses fotos de stock salvo para rellenar huecos, y márcalas como ejemplo).

## Stack
React + Vite + TypeScript + Tailwind CSS. GSAP + ScrollTrigger (pin, scrub, batch) y Lenis para scroll suave (conectado a ScrollTrigger). Imágenes convertidas a WebP con `srcset` y lazy loading. Multipágina con React Router: Inicio, Empresas, Particulares, Simulador, Contacto, y páginas legales (Aviso legal, Privacidad, Cookies, Accesibilidad). Todos los botones y enlaces funcionan.

## Identidad visual
- Naranja sol Solesluz: **#F9A210** (principal: botones, acentos, cifras, rayos del logo)
- Naranja intenso: **#FF6900** (hover, degradados) · Amarillo luz: **#FCB900** (brillos)
- Negro carbón: **#111111** (textos, el "LUZ" del logo, secciones oscuras **#0D0D0D**)
- Gris cálido **#5C5C5C** (textos secundarios) · Crema **#FFF8EC** (secciones claras) · Blanco **#FFFFFF** · WhatsApp **#25D366**
- Degradado firma: **#FCB900 → #F9A210 → #FF6900**.
- Tipografía: títulos en **Montserrat 800** (mayúsculas en titulares grandes, como el logo); textos en **Inter**. Esquinas 18–24 px. Sombras suaves cálidas.
- Logo: sol naranja de rayos dibujados a mano con una espiral "C" y el texto "SOLES" en naranja + "LUZ" en negro, debajo "SOLUCIONES SOLARES". Recréalo en SVG para que se vea nítido y pueda animarse (rayos que giran lentamente y la espiral que se dibuja).

## Secciones de INICIO (en este orden)

1. **Intro (2 s)**: fondo crema; la espiral del logo se dibuja con stroke-dashoffset, los rayos aparecen uno a uno girando, entra "SOLESLUZ" letra a letra; el sol hace zoom hasta un destello naranja que revela la web. Entra sola.

2. **Hero cinematográfico**: carrusel de 4 fotos reales a pantalla completa (tejado de teja al sol, nave industrial, pérgola solar en finca, cubierta plana) con fundido cruzado, Ken Burns y barras de progreso tipo stories. Overlay oscuro degradado.
   - Eyebrow: "Asesoría energética e instalación de placas solares · Albacete y toda España"
   - Titular (entrada por líneas con máscara): **"Soluciones energéticas adaptadas a ti."**
   - Subtítulo: "Placas solares, acumuladores, puntos de carga para vehículos, aerotermia y eficiencia energética para empresas y particulares."
   - Botones: "Pide tu presupuesto" (naranja con brillo que recorre) y "Calcula tu ahorro" (cristal esmerilado → Simulador).
   - Contadores con icono: **+20** años de experiencia · **+200** instalaciones · **40–70 %** de ahorro en factura.
   - Rayos de sol girando lentamente detrás del titular y partículas doradas.

3. **Cinta infinita inclinada** (degradado firma): Placas solares · Acumuladores · Puntos de carga VE · Aerotermia · Asesoría energética · Optimización de factura · Mantenimiento · Instalaciones eléctricas.

4. **Para quién** (dos tarjetas gigantes con foto real, hover con zoom y giro 3D suave):
   - **Empresas y pymes** → "Reduce costes, aumenta tu eficiencia y mejora tu sostenibilidad." Botón "Soluciones para empresas".
   - **Hogares** → "Ahorra energía y paga menos en tu factura con soluciones adaptadas a tu vivienda." Botón "Soluciones para particulares".

5. **Quiénes somos** (texto con palabras clave que se iluminan en naranja al hacer scroll, una tras otra):
   "En Solesluz llevamos **más de 20 años** ayudando a pymes de todos los sectores a ser más eficientes energéticamente. Nuestro objetivo es claro: **reducir su gasto energético al mínimo** y convertir la energía en una aliada para la rentabilidad del negocio. **No existen soluciones estándar**: diseñamos **planes de trabajo totalmente personalizados**, estudiando el consumo de cada cliente. Nuestro trabajo es **constante y continuado**: monitorizamos resultados y **nos adelantamos a las fluctuaciones de precios**."
   Al lado, collage de 3 fotos reales con parallax a distinta velocidad. Frase destacada: *"La eficiencia no es una meta, sino un camino."*
   3 valores con icono: Trato cercano y personalizado para pymes · Soluciones energéticas eficientes · +20 años de experiencia.

6. **Servicios** (carrusel horizontal fijado con pin: el scroll vertical desplaza las tarjetas; en móvil, swipe). Cada tarjeta con foto real, icono animado, título, texto y botón "Quiero información" (abre modal con detalle + WhatsApp):
   - **Asesoría energética** – Optimización de potencias, contratos y compra de energía (luz y gas). Detectamos ineficiencias y proponemos un plan personalizado.
   - **Instalación de placas solares** – Proyectos a medida para particulares, empresas y explotaciones agrícolas: diseño, instalación, legalización y monitorización.
   - **Acumuladores / baterías** – Guarda tus excedentes y consume tu propia energía de noche.
   - **Aerotermia** – Climatización y agua caliente aprovechando la energía del aire; reduce el consumo eléctrico hasta un 70 %.
   - **Puntos de carga para vehículos eléctricos** – En viviendas, garajes comunitarios, naves y empresas; asesoramiento, instalación y configuración.
   - **Optimización de instalaciones eléctricas** – Ajuste de potencias, sustitución de equipos obsoletos, corrección de desequilibrios y reparto de cargas.
   - **Mantenimiento y postventa** – Acompañamiento continuo para asegurar el máximo rendimiento y ahorro.

7. **Escena "Tu factura, convertida en ahorro"** (pin + scrub): una factura de la luz en papel aparece en pantalla; al hacer scroll los paneles solares "absorben" luz, las cifras de la factura bajan (por ejemplo de 180 € a 72 €) con números que ruedan, se tachan los conceptos caros y aparece un sello naranja "-60 %". Marca las cifras como ejemplo ilustrativo.

8. **Proceso en 4 pasos** (línea que se dibuja con el scroll, iconos que se encienden): 1 Estudio de tu consumo y tu factura · 2 Propuesta personalizada y presupuesto · 3 Instalación y legalización · 4 Monitorización y seguimiento continuo.

9. **Nuestras instalaciones** (galería bento con las 35 fotos reales): filtros en píldoras animadas (Todas · Viviendas · Naves e industria · Fincas y pérgolas · Equipos e inversores). Cada foto se revela con clip-path de abajo arriba y zoom 1.3 → 1, una a una (ScrollTrigger.batch). Al tocar se abre visor a pantalla completa con flechas, swipe, contador "12 / 35" y tecla Esc. Botón "Ver todas".

10. **Opiniones de clientes** (carrusel con avatares, 5 estrellas y texto). Si no tienes reseñas reales, márcalas claramente como "Opiniones de ejemplo".

11. **CTA "Da el paso hacia el ahorro energético"** (fondo oscuro con foto real de nave al atardecer, parallax): "En Solesluz convertimos tu factura de luz en ahorro real. Con más de 200 instalaciones realizadas en toda España y un trato cercano de principio a fin." Botones "Llamar al 644 052 704" y "WhatsApp".

12. **Footer** #0D0D0D con logo animado, menú, servicios, enlaces legales (Accesibilidad, Protección de datos, Cookies, Aviso legal, Privacidad), datos de contacto y "© Solesluz Soluciones Solares SL".

## Páginas internas
- **Empresas**: hero con foto de nave industrial + los 5 servicios para empresas (Asesoría energética, Placas solares, Aerotermia, Optimización de instalaciones eléctricas, Puntos de carga VE) en bloques alternos foto/texto con revelado al hacer scroll + CTA.
- **Particulares**: hero con tejado de teja + Optimización de la factura energética, Puntos de carga en casa, Aerotermia, Placas solares ("Con la energía solar puedes reducir tu factura eléctrica entre un 40 % y un 70 %, además de revalorizar tu propiedad") + CTA.
- **Simulador**: tipo de cliente (vivienda / empresa), factura mensual (slider 30–2.000 €), provincia y tipo de cubierta (teja / plana / chapa). Resultados en vivo con números que ruedan: potencia recomendada (kWp), nº de paneles, ahorro anual, amortización, CO₂ evitado y gráfico de barras animado de ahorro en 25 años. Botón "Enviar mi simulación por WhatsApp" con el resultado relleno. Marcado como "estimación orientativa".
- **Contacto**: "¡Llámanos ahora!" **+34 644 052 704** · **info@solesluz.com** · **Polígono Campollano, 4ª Avenida, 81, 02007 Albacete**, con mapa embebido. Formulario (nombre, teléfono, email, tipo de cliente, mensaje) con validación en vivo y casilla "He leído y acepto el Aviso Legal y la Política de Privacidad"; al enviar abre WhatsApp con el mensaje relleno y muestra animación de éxito.

## Experiencia "wow"
- Header transparente sobre el hero que pasa a blanco con desenfoque al bajar; se oculta al bajar rápido y vuelve al subir. Botón "Llámanos" siempre visible.
- Barra de progreso de scroll con el degradado firma.
- Botón flotante de WhatsApp (+34 644 052 704) con pulso suave y tooltip "¿Te ayudamos?".
- Sonidos sintetizados satisfactorios (Web Audio API, activados en el primer toque, con botón de silencio): clic en botones, "whoosh" en revelados, campanita al enviar.
- Cursor personalizado en escritorio (círculo naranja que crece sobre enlaces y muestra "Ver" sobre fotos). Botones magnéticos.
- Transición entre páginas con cortina naranja diagonal y el sol del logo girando.
- Rendimiento: animaciones solo con transform/opacity/clip-path, imágenes WebP comprimidas, vídeos/carruseles que se pausan fuera de pantalla, `prefers-reduced-motion` respetado, contraste AA, sin scroll horizontal en móvil, Lighthouse > 90. Prueba en iPhone 390×844 y escritorio 1440×900.
