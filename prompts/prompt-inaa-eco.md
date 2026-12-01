Crea una web corporativa PREMIUM, CINEMATOGRÁFICA y 100% responsive (mobile-first) para **INAA – Instalaciones Naturales Altea S.L.**, empresa de energía solar térmica, fotovoltaica híbrida y de concentración con sede en Alcoy (Alicante). Es una PROPUESTA DE DISEÑO: aviso discreto "Propuesta de diseño · Web no oficial" y `<meta name="robots" content="noindex, nofollow">`. Todo el texto en español de España.

## Stack
React + Vite + TypeScript + Tailwind CSS. GSAP + ScrollTrigger (pin, scrub) y Lenis. Imágenes WebP con lazy loading. Todos los botones funcionan.

## Identidad visual
- Verde bosque INAA: **#0A3D2E** (principal) y **#06281E** (secciones oscuras)
- Verde natural: **#15803D** (acentos, iconos, enlaces)
- Amarillo sol: **#EAB308** (botones principales, cifras, palabras destacadas)
- Texto oscuro **#0F172A**, fondo claro **#F7F8F5**, WhatsApp **#25D366**
- Tipografía: títulos en **Sora 800**, textos en **Inter**. Esquinas 16–24 px, sombras suaves, sensación ecológica y tecnológica.
- Logo "INAA" con una hoja/sol estilizado en verde y amarillo.

## Secciones
1. **Intro (2 s)**: fondo verde #06281E, un sol amarillo sale tras una línea de horizonte, el logo INAA aparece y el sol hace zoom hasta revelar la web.
2. **Hero** con foto de la sede/naturaleza de Alcoy a pantalla completa, Ken Burns y overlay verde. Titular palabra por palabra: "Energía solar para cada necesidad: electricidad, calor, agua y vapor". Subtítulo: "Ingeniería solar térmica, híbrida y de concentración desde Alcoy para viviendas, industria, hostelería y agricultura." Botones: "Hablar con un ingeniero" (amarillo) y "Ir a la tienda online ↗" (borde blanco, enlaza a tienda.inaa.eco).
3. **Lo que produce el sol** (rejilla de 6 tarjetas con icono, cifra grande amarilla animada y texto; entran escalonadas):
   - Electricidad – 100 % verde – Energía limpia para viviendas, explotaciones agrícolas, industrias y edificios públicos.
   - Agua viva pura – Sin conexión a red – Generación de agua potable en ubicaciones remotas o con escasez sin necesidad de red eléctrica.
   - Agua caliente (ACS) – 0 combustibles fósiles – Producción térmica eficiente para ACS, calefacción y procesos de lavado.
   - Vapor industrial – Hasta 30 bares – Generación directa de vapor solar para calderas, esterilización y cadenas productivas.
   - Aceite térmico caliente – Hasta 400 °C – Calor de media y alta temperatura para procesos industriales exigentes.
   - Hidrógeno verde – Uso industrial – Vector energético renovable alimentado por captación solar para descarbonización pesada.
4. **Tecnologías** (sección fijada con pin: al hacer scroll cambia la tecnología, la foto hace fundido cruzado y los textos entran con máscara; en móvil, tarjetas apiladas). Cada una con etiqueta, título, subtítulo, texto, 3 checks verdes y botón "Ver ficha técnica" que abre un modal:
   - *Alta eficiencia ACS y calefacción* · **Energía solar térmica** – Captadores compactos, tubos de vacío y termosifones presurizados. "Soluciones certificadas Solar Keymark pensadas para cubrir la demanda de agua caliente sanitaria, climatización de piscinas y apoyo a calefacción con amortización acelerada." ✓ Certificación europea Solar Keymark y cumplimiento CTE ✓ Colectores de espejo pulido y depósitos presurizados ✓ Aplicable en viviendas unifamiliares, hoteles y centros deportivos.
   - *Innovación 2 en 1* · **Energía solar fotovoltaica híbrida** – Electricidad y calor simultáneos desde la misma superficie de cubierta. "Paneles solares híbridos PVT que generan potencia eléctrica de alto rendimiento mientras recuperan la energía térmica sobrante para calentar agua y refrigerar la célula fotovoltaica." ✓ Hasta 600 W eléctricos + producción térmica simultánea por panel ✓ Mayor rendimiento eléctrico al disipar el calor mediante circuito hidráulico ✓ Máximo aprovechamiento cuando la superficie de tejado es limitada.
   - *Calor industrial de media-alta Tª* · **Energía solar de concentración** – Vapor de proceso, aceite térmico a 400 °C e hidrógeno renovable. "Campos solares de concentración diseñados para industrias agroalimentarias, textiles, químicas y papelera que precisan sustituir calderas de gas o fuel por calor solar limpio." ✓ Vapor saturado o sobrecalentado hasta 30 bares ✓ Circuitos de aceite térmico hasta 400 °C ✓ Integración directa sobre cubiertas industriales o suelo anexo.
5. **Animación "Del sol al proceso"** (SVG fijado con pin): rayos de sol llegan a un captador, el fluido se calienta (color de azul a naranja), recorre tuberías animadas y sale como electricidad, agua caliente y vapor.
6. **Sectores** (4 tarjetas con foto y zoom al pasar el ratón): Industria y procesos térmicos – Sustitución directa de gas natural en vapor, secado, lavado y aceite térmico · Residencial y arquitectura – Autoconsumo híbrido y cumplimiento normativo CTE · Hostelería, salud y deporte – Demanda continua de ACS en hoteles, residencias y piscinas climatizadas · Agricultura y zonas aisladas – Agua limpia, bombeo solar y energía autónoma sin red.
7. **Sumideros de carbono** (sección con foto de bosque y parallax): "Cada proyecto de INAA contribuye a plantaciones forestales que absorben CO₂." Contador animado de árboles/toneladas (marcado como ilustrativo).
8. **Banner tienda online** (fondo amarillo #EAB308): "Compra equipos solares certificados directamente" + botón verde "Visitar tienda.inaa.eco ↗".
9. **Contacto**: formulario (nombre, empresa, teléfono, email, sector, mensaje) con validación que abre WhatsApp relleno. Datos: **+34 646 420 507** · **info@inaa.eco** · Polígono Industrial Cotes Baixes, Calle G, nº 17, 03804 Alcoy (Alicante). Mapa embebido.
10. **Footer** verde #06281E con logo, tecnologías, sectores, Aviso legal y Privacidad (modales), "© INAA · Instalaciones Naturales Altea S.L."

## Experiencia
- Botón flotante de WhatsApp (+34 646 420 507), barra de progreso de scroll amarilla, header transparente que pasa a verde con desenfoque.
- Sonidos sutiles al pulsar (Web Audio API, tras el primer toque) con botón de silencio.
- Cursor personalizado en escritorio, botones magnéticos, revelado de secciones al hacer scroll.
- `prefers-reduced-motion`, contraste AA, sin scroll horizontal en móvil, Lighthouse > 90.
