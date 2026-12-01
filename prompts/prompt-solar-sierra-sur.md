Crea una landing page ESPECTACULAR, CINEMATOGRÁFICA y MUY DINÁMICA, 100% responsive (mobile-first), para **Solar Sierra Sur** – "Energías Renovables · Más de 18 años innovando" – en Alcalá la Real (Jaén). Debe sentirse como el tráiler de una película sobre el sol, el olivar y la tierra andaluza. Es una PROPUESTA DE DISEÑO: aviso discreto "Propuesta de diseño · Web no oficial" y `<meta name="robots" content="noindex, nofollow">`. Todo el texto en español de España.

## Stack
React + Vite + TypeScript + Tailwind CSS. **GSAP + ScrollTrigger** (pin, scrub, timelines, SplitText-style por letras), **Lenis** para scroll suave. Vídeos MP4 (H.264, muted, playsInline, loop, carga diferida). Imágenes WebP con lazy loading. Todos los botones funcionan.

## Identidad visual
- Ámbar sol: **#F59E0B** (botones, cifras, palabras clave) y naranja tierra **#D97706** (hover, degradados)
- Verde olivo oscuro: **#16261C** (secciones oscuras) y casi negro **#0E1712** (fondo cinematográfico)
- Gris oliva **#4A554E** (textos secundarios) · Crema **#FAF9F5** (secciones claras) · WhatsApp **#25D366**
- Degradado firma: atardecer **#F59E0B → #D97706 → #16261C**.
- Tipografía: títulos en **Clash Display** o **Sora 800** (enormes, tracking negativo); textos en **Inter**. Grano de película sutil (overlay de ruido al 4%) en las secciones oscuras.
- Logo "Solar Sierra Sur": sol ámbar naciendo detrás de la silueta de la sierra con líneas de olivar.

## Secuencia cinematográfica

1. **Intro "Amanecer en la Sierra Sur" (2,5 s)**: pantalla negra → silueta de montañas en capas (SVG) → el sol ámbar asciende detrás, el cielo pasa de azul noche a naranja, rayos de luz se abren en abanico, aparece el logo letra a letra y la cámara hace zoom dentro del sol hasta un destello que revela el hero. Entra sola, sin botones.

2. **Hero tráiler a pantalla completa**: vídeo con 4 escenas encadenadas (fundido cruzado + Ken Burns) y barras de progreso tipo stories arriba:
   olivar al amanecer con placas → bomba de pozo sacando agua → tejado de teja andaluza con paneles → cortijo iluminado de noche.
   Cada escena con rótulo animado abajo a la derecha. Titular gigante que entra por letras con máscara: **"El sol de Jaén, trabajando para ti."** Eyebrow: "Más de 18 años innovando en Alcalá la Real". Subtítulo: "Bombeo solar para olivar hasta 250 m, autoconsumo con paneles Clase A e instalaciones aisladas para cortijos." Botones magnéticos: "Pedir estudio gratuito" (ámbar con brillo que recorre) y "Calcular mi ahorro" (cristal esmerilado). Partículas de polvo dorado flotando, parallax con ratón/giroscopio, indicador "Desliza" animado.

3. **Cinta infinita doble** (dos filas en sentidos opuestos, inclinadas): "Bombeo solar · Riego de olivar · Pozos hasta 250 m · Autoconsumo Clase A · Compensación de excedentes · Instalaciones aisladas · Financiación sin intereses · Sierra Sur · Jaén · Córdoba · Granada". Acelera al hacer scroll rápido.

4. **"250 metros" – escena fijada (pin) de bombeo**: corte transversal del terreno en SVG. Al hacer scroll, la cámara baja por un pozo, un contador grande va de **0 a 250 m**, la bomba sumergida se enciende, el agua sube por la tubería animada hasta la superficie y riega un olivar que se vuelve verde. Texto lateral: "Capacidad técnica probada en pozos de hasta 250 metros de profundidad" · "Arranque progresivo mediante variador solar adaptado a tu bomba" · "Adiós al gasóleo y a los grupos electrógenos".

5. **Servicios – carrusel horizontal fijado (pin)**: el scroll vertical mueve las tarjetas en horizontal. Cada tarjeta gigante con foto/vídeo, etiqueta, título, subtítulo, texto, 3 checks y chips de aplicaciones; al tocar abre un modal con detalle:
   - *Especialidad Olivar · Hasta 250 m* · **Bombeo solar agrícola y para olivar** – Sistema para riego de olivar y consumo propio hasta 250 metros de profundidad. "Soluciones fotovoltaicas directas para pozos profundos de olivar, fincas agrícolas y comunidades de regantes en la comarca de Alcalá la Real, Priego y la Sierra Sur sin costes de gasóleo." ✓ Pozos de hasta 250 m ✓ Variador solar adaptado a la bomba existente ✓ Amortización rápida frente a diésel o contadores agrarios. Chips: Riego de olivar · Pozos profundos · Balsas y depósitos elevados.
   - *Placas Fotovoltaicas Clase A* · **Autoconsumo con compensación de excedentes** – Produce tu propia electricidad en tejado y compensa tus excedentes en factura. "Instalamos módulos fotovoltaicos de Clase A sobre cubiertas residenciales, naves y comercios garantizando el máximo rendimiento anual y con posibilidad de financiación sin intereses." ✓ Alto rendimiento incluso en verano extremo ✓ Legalización íntegra de excedentes ✓ Financiación sin intereses. Chips: Viviendas en Alcalá la Real · Comercios y pymes · Naves rurales.
   - *100 % Independiente de Red* · **Instalaciones aisladas con acumuladores** – Electricidad autónoma para iluminación, electrodomésticos y bombas de agua. "Paneles solares de alta captación y bancos de acumuladores dimensionados a medida para cortijos, casas de campo y explotaciones sin red eléctrica." ✓ Autonomía estable 24 h ✓ Inversores cargadores con apoyo por generador ✓ Sin costes de enganche a red. Chips: Cortijos y casas rurales · Casetas agrícolas · Explotaciones ganaderas.

6. **"Del día a la noche" – cortijo aislado (pin)**: ilustración de un cortijo; al hacer scroll el sol cruza el cielo, los paneles se cargan, la batería sube de 0 % a 100 % con brillo, llega la noche con estrellas y las ventanas se encienden una a una. Mensaje final: "Luz propia, sin depender de la red."

7. **Calculadora con 3 modos** (pestañas animadas con indicador deslizante):
   - Autoconsumo vivienda – slider "Factura mensual media" (€/mes) – "Dimensionado con módulos Clase A bajo irradiación solar de Alcalá la Real."
   - Bombeo olivar – slider "Potencia de la bomba" (CV) – "Válido para pozos de riego de olivar hasta 250 m de profundidad."
   - Cortijo aislado – slider "Consumo diario estimado" (kWh/día) – "Incluye banco de acumuladores solares."
   Resultados con números que ruedan (kWp, nº paneles, ahorro anual, amortización) y gráfico de barras animado. Botón "Enviar este estudio por WhatsApp" con el resultado relleno. Marcar como "estimación orientativa".

8. **Cifras de impacto** (fondo #0E1712 con grano): contadores gigantes que se disparan al entrar: **18+ años** · **250 m** de profundidad · **Clase A** · **0 %** intereses en financiación.

9. **Cómo trabajamos** (línea de tiempo vertical que se dibuja al hacer scroll, con iconos que se encienden):
   1. Asesoramiento cercano en Alcalá la Real – Revisamos tu factura, el pozo de riego o las necesidades del cortijo contigo, avalados por más de 18 años en la comarca.
   2. Diseño con paneles Clase A y financiación sin intereses – Propuesta técnica transparente con paneles de máximo rendimiento.
   3. Montaje propio certificado y garantía posventa – Instalación segura sobre teja o estructura hincada en olivar, tramitación de excedentes y seguimiento técnico real.

10. **Galería de proyectos tipo bento**: cada foto se revela con clip-path diagonal y zoom 1.3→1, una a una; al tocar se abre visor a pantalla completa con swipe y Esc. Si no hay fotos reales, marcar "Imágenes de ejemplo".

11. **Preguntas frecuentes** (acordeón con icono que rota y altura animada):
    - ¿Realmente alcanzáis hasta 250 metros en bombeo solar para olivar? – Sí. Dimensionamos campos fotovoltaicos dedicados y variadores solares preparados para bombas sumergibles en pozos de hasta 250 m, reduciendo a cero el gasto diario en gasóleo.
    - ¿Cómo funciona la financiación sin intereses? – Fórmulas adaptadas al ahorro mensual de tu instalación; consúltanos con tu última factura.
    - ¿Qué garantía tienen los paneles? – Trabajamos con paneles fotovoltaicos de Clase A certificados para un rendimiento óptimo durante décadas.
    - ¿Trabajáis solo en Alcalá la Real? – Atendemos toda la Sierra Sur, Jaén capital, Córdoba y Granada.

12. **CTA final cinematográfico**: vídeo de atardecer en el olivar a pantalla completa, titular gigante "¿Hablamos de tu finca, tu casa o tu cortijo?" y botones "Llamar al 622 24 16 80" y "Escribir por WhatsApp".

13. **Contacto**: formulario con validación en vivo (nombre, teléfono, municipio, tipo: vivienda / olivar-bombeo / cortijo aislado / empresa, mensaje) que abre WhatsApp relleno. Datos: **622 24 16 80** · **contacto@solarsierrasur.com** · Av. Iberoamérica, 46 (Local 2), 23680 Alcalá la Real, Jaén. Mapa OpenStreetMap embebido.

14. **Footer** #0E1712 con silueta de la sierra en SVG, logo grande, servicios, zonas, Aviso legal / Privacidad / Cookies en modales y "© Solar Sierra Sur".

## Detalles "wow"
- **Sonidos sintetizados** (Web Audio API, activados en el primer toque, botón de silencio): clic suave en botones, "whoosh" en revelados, gota de agua cuando el agua llega a la superficie en la escena de 250 m, campanita al enviar.
- **Cursor personalizado** en escritorio (círculo ámbar que crece sobre enlaces y muestra "Ver" sobre fotos).
- **Barra de progreso** de scroll con degradado atardecer y **header** transparente que pasa a #0E1712 con desenfoque.
- Transiciones de sección con **cortina diagonal** ámbar al navegar desde el menú.
- Botón flotante de WhatsApp con pulso suave y tooltip "¿Hablamos?".
- Rendimiento: animaciones solo con transform/opacity, vídeos que se pausan fuera de pantalla, `prefers-reduced-motion` respetado (versión estática elegante), contraste AA, sin scroll horizontal en móvil, Lighthouse > 90.
