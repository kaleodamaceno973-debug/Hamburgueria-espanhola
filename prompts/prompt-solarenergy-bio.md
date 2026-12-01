Crea una landing page premium, cinematográfica y 100% responsive (mobile-first) para la empresa de energía solar **SolarEnergy.bio** (Málaga y la Costa del Sol). Es una PROPUESTA DE DISEÑO: añade un aviso pequeño y discreto "Propuesta de diseño · Web no oficial" y la etiqueta `<meta name="robots" content="noindex, nofollow">`. Todo el texto de la web en español de España.

## Stack
React + Vite + TypeScript + Tailwind CSS. Animaciones con GSAP + ScrollTrigger y scroll suave con Lenis. Imágenes optimizadas (WebP, lazy loading). Todos los botones y enlaces deben funcionar.

## Identidad visual (colores EXACTOS de la marca)
- Amarillo solar principal (botones, acentos, cifras): **#FDB813**
- Dorado del logo (degradado de "SOLAR"): **#F5B317 → #FCC02A**
- Negro de "ENERGY" y títulos: **#131313**
- Verde confianza (botones de Google y WhatsApp del equipo, etiquetas "Opiniones reales"): **#0B6B45**, hover **#137D4D**, fondo suave **#E4F3EC**
- Verde éxito ("Objetivo: respuesta en un día laborable"): **#137D4D**
- Fondo claro: **#FFFFFF** y **#F7F8F9**; secciones oscuras: **#141414**
- Botón flotante de WhatsApp: verde WhatsApp **#25D366**
- NO usar morado, azul ni otros colores fuera de esta paleta.
- Tipografía: Inter (texto) y Sora o Manrope extrabold (títulos). Esquinas redondeadas 16–24 px, sombras suaves.

## Logo
Texto "SOLAR" en amarillo/dorado degradado (peso fino-medio) + "ENERGY" en negro #131313 (peso medio), todo en mayúsculas, sin espacio visual grande. En el header: logo a la izquierda y menú hamburguesa a la derecha.

## Secciones (en este orden)

1. **Pantalla de entrada (2 s)**: logo SOLAR ENERGY que aparece con un brillo dorado de sol y entra solo, sin botones.

2. **Hero** con vídeo/foto de fondo de una villa de la Costa del Sol con placas solares y el mar al atardecer (overlay oscuro degradado).
   - H1: "Ingeniería e instalación de placas solares"
   - Subtítulo: "en Málaga y la Costa del Sol"
   - Texto en negrita: "Diseño, instalación, legalización y monitorización para viviendas, comunidades y empresas."
   - "Descubre en 1 minuto si la energía solar encaja en tu proyecto."
   - **Tarjeta-formulario blanca** encima del hero: select "🏡 ¿Qué tipo de vivienda es?" (Casa / Chalet / Adosado · Comunidad de Vecinos · Nave / Empresa), campos "Código Postal" y "Teléfono móvil", botón amarillo grande **"QUE ME DIGÁIS SI COMPENSA"**. Debajo: "🔒 Sin factura • Sin compromiso • **Para empezar: tipo de vivienda, CP y teléfono de contacto**" y en verde "⚡ Objetivo: respuesta en un día laborable". Al enviar, abrir WhatsApp con los datos rellenados.

3. **Cifras de confianza** (contadores animados al hacer scroll, cifras en #FDB813):
   - "2025-03854-E-001" – Inscripción PSE en IDAE
   - "900.000 €" – Límite RC documentado por siniestro y anualidad
   - "26/03/2027" – Fin de vigencia de la copia de RC aportada
   - "4 años" – Garantía contractual de instalación
   - Nota pequeña: "IDAE y BORME son fuentes oficiales. La póliza de RC es documentación aportada por la empresa y la garantía es una condición contractual."
   - Cinta deslizante con iconos: "Garantía contractual de instalación: 4 años", "Trámites incluidos", etc.

4. **"¿Vale la pena poner placas en mi casa?"**: 3 píldoras amarillas suaves (💰 Si pagas > 80€/mes de luz · 🏠 Si tienes tejado propio · ☀️ Si vives en Málaga) que aparecen una a una. Texto: "Si cumples estas condiciones, merece la pena estudiar tu caso. Revisaremos consumo, tejado y costes antes de estimar el ahorro."

5. **"Antes de instalar nada, hacemos esto:"** 4 pasos con iconos animados y una línea de progreso que se dibuja al hacer scroll:
   1. 📡 Revisión Satélite – Miramos tu tejado por Google Earth para ver espacio y sombras.
   2. ⚡ Estimación Producción – Calculamos cuánto generarás con datos reales de tu zona.
   3. 💶 Cálculo Ahorro – Te decimos cuánto te vas a ahorrar al mes en tu factura.
   4. 🤝 Honestidad – Si no te compensa o es complicado, te lo decimos claro.
   Botón con borde amarillo: "Quiero que reviséis mi caso gratis".

6. **Calculadora "Diseña tu instalación en el acto"** (subtítulo naranja-dorado "La hacemos en 1 día"):
   - A) Potencia contratada (kW), ej. 4.6
   - B) O tipo de vivienda (si no sabes la potencia)
   - C) Batería opcional en tarjetas seleccionables: Sin batería 0€ · 5 kWh +30€/mes · 10 kWh +40€/mes · 16 kWh +50€/mes (*Cylex LFP Premium)
   - Resultado en tarjeta blanca: Energía anual estimada (kWh/año), Nº paneles recomendados, y con candado 🔒 difuminado: Precio instalación est., Valor energía anual, Amortización, Financiación (10 años).
   - Botón grande con degradado verde agua → amarillo: "🔒 DESBLOQUEAR PRECIO Y OFERTA" (abre el formulario). "*Oferta orientativa válida por 15 días".

7. **Opiniones reales de Google**: tarjeta "Google Maps · 4,8 ★★★★★ · 66 reseñas en Google" con botón verde "Ver todas en Google ↗". Título "Lo que dicen nuestros clientes" con carrusel deslizable (flechas + swipe) de reseñas:
   - Francisco Andrey periago (hace una semana, 5★): "Extraordinarios en los servicios, siempre atentos a cualquier duda sobre la instalación, recomendable 100%"
   - Javier Rodríguez Fernández (hace 8 meses, 5★): "Espectacular el tiempo de respuesta en una semana, cerramos presupuesto y la ejecución. Todo perfecto. Muy buenos profesionales muy atentos serios. los recomiendo 100%. Materiales de primera calidad…"
   - Victor Romo (hace 6 meses, 5★): "Me hicieron una instalación de placas solares y no puedo estar más satisfecho. Ha sido todo de 10, tanto la atención comercial de José Ramón como todas las explicaciones y detalles técnicos con Domingo…"
   - Jose Miguel (hace 2 meses, 5★): "Me hicieron una instalación fantástica, sigue funcionando perfecto tras años de uso, no es una empresa que se desentienda tras haberlo montado. Están ahí durante todo el proceso, me atendió Fran"
   Cada tarjeta con enlace "Leer esta reseña en Google". Nota: "Puntuación y reseñas obtenidas directamente de Google Maps."

8. **Nuestros Proyectos Reales** (sección oscura #141414): "Selección de obras y casos publicados en Málaga, la Costa del Sol y Granada. No constituye un inventario completo ni una cifra auditada de proyectos."
   - Tarjeta destacada blanca: foto de pérgola solar, etiqueta "INSTALACIÓN REAL · ARMILLA, GRANADA", título "Una pérgola solar integrada en la terraza", texto "Estructura blanca, paneles de doble vidrio y un espacio exterior que conserva la luz. Recorre esta instalación de SolarEnergy.bio en una galería de fotografías reales." y botón amarillo "Ver el proyecto y sus fotografías".
   - Debajo, **carrusel de casos** (foto grande, flechas redondas semitransparentes, puntos de paginación con el activo en forma de píldora amarilla, swipe táctil). Cada slide: título blanco, línea de datos y botón amarillo:
     - Detalle Construcción – Calidad en cada detalle • Acabado premium – "Ver Más →"
     - Villa Unifamiliar - Marbella – 20 kWp • 83% ahorro anual estimado • Trina Full Black – "Ver Caso Completo →"
     - Casa Atrio - Elviria – 20 kW Híbrido • Pérgola BIPV • Solitek Frameless – "Ver Caso Completo →"
     - Pérgola Ático - Mijas – 6,63 kWp • Diseño BIPV • Solitek Vidrio-Vidrio – "Ver Caso Completo →"
     - Gran Villa - Sotogrande – 23.4 kWp • Integración Total – "Ver Caso Completo →"
     - Proceso de Instalación – Estructura a medida • Ingeniería propia – "Ver Proceso →"
     - Resultado Final - Ático Mijas – Estética + Energía • Valor añadido – "Ver Proyecto →"
   - Revelado de cada foto con clip-path y zoom suave (Ken Burns) al cambiar de slide.

9. **Nuestro equipo – "Personas a tu lado"**: "Conoce a las personas que te acompañan en tu proyecto solar. Elige con quién hablar sobre el estudio inicial, tus dudas o los siguientes pasos." Tarjetas con foto redonda, nombre, "Asesor energético" y botón verde WhatsApp:
   - Rodolfo Mansilla – WhatsApp +34 681 88 96 46
   - Julien – WhatsApp +34 633 37 47 39

10. **"Pero es que…" (Dudas habituales)** con ❌ y respuesta:
    - "No tengo factura a mano" → No pasa nada. No hace falta para decirte si encaja o no en una primera valoración.
    - "No sé cuánto consumo" → Lo estimamos por el tamaño de tu vivienda y personas. Es suficiente para empezar.
    - "No quiero perder tiempo" → Objetivo: respuesta en un día laborable. Sin compromiso.

11. **Deducciones IRPF para tu instalación solar** (bloque con borde izquierdo amarillo): "En 2026 existen deducciones IRPF por autoconsumo y por mejoras de eficiencia energética, con requisitos y límites diferentes. Revisamos la documentación técnica de tu proyecto para que puedas valorar con tu asesor fiscal la opción aplicable, sin contar con subvenciones no confirmadas."

12. **Solicita tu Estudio Solar Gratuito**: "Nuestro objetivo es responder en un día laborable (lunes a viernes)." Campos: Nombre completo, Teléfono, Correo electrónico, Dirección o Municipio; desplegable opcional "⊕ ¿Quieres una oferta más profesional? Añade más datos aquí (OPCIONAL)"; checkbox "Acepto la política de privacidad"; botón amarillo "Pedir Estudio Ahora". Validación y mensaje de éxito con animación.

13. **Cobertura, diseño y trámites de tu instalación**: acordeón amarillo "Ver detalles de cobertura y trámites".

14. **Guía 2026 del Autoconsumo Solar en Málaga** (sección de fondo amarillo #FDB813 → #F2A900): etiquetas "📖 GUÍA COMPLETA" (píldora negra) y "Gratis · 2026" (píldora dorada). Título blanco grande. Texto: "Todo lo que necesitas saber sobre instalaciones fotovoltaicas en Andalucía: trámites, subvenciones, compensación de excedentes y buenas prácticas para maximizar tu ahorro." Caja "ⓘ Contenidos de la guía:" con checks: Dimensionado preciso y simulación anual (PVGIS) · Incentivos municipales vigentes y ayudas aplicables · Legalización y compensación de excedentes · Inscripción PSE en IDAE nº 2025-03854-E-001 y recursos oficiales · FAQ completo sobre autoconsumo solar. Botones: negro "📖 Leer Guía Completa" y dorado con borde "💬 Pedir Asesoramiento". Portada de la guía ("Guía para el fomento del autoconsumo en los municipios andaluces", Junta de Andalucía) en tarjeta con borde negro y ligera inclinación 3D al hacer scroll. Nota: "🔄 Actualizada para 2026 · Gratis y sin registro".

15. **Incentivos municipales: solo cuando sigan vigentes** (tarjeta con borde izquierdo amarillo): "Algunos ayuntamientos mantienen bonificaciones de IBI o ICIO para instalaciones solares. Cambian con frecuencia y dependen de la ordenanza municipal; comprobamos su vigencia para tu dirección antes de incluirlas en el estudio." Enlace "Consultar información municipal" · Zonas habituales: Málaga, Marbella, Fuengirola, Mijas, Estepona y Sotogrande.

16. **Por qué confiar en SolarEnergy.bio**: 4 tarjetas grises con borde izquierdo amarillo que entran una a una:
    - Ingeniería vs Comercial – No enviamos comerciales agresivos. Te atiende un técnico que dimensiona según tu curva de carga real.
    - Garantía y SAT Local – 4 años de garantía en instalación (doble legal). Si surge un problema, estamos aquí, no en un call center.
    - Componentes Tier-1 – Solo trabajamos con Huawei, Fronius, Victron, Aiko y marcas de primera línea. Nada de "marca blanca".
    - Transparencia Total – Legalización incluida. Sin sorpresas. El precio del presupuesto es el precio final.

17. **Datos solares en Málaga – Radiación, ahorro y amortización** ("Sobre esta estimación (Fuente PVGIS) ⓘ"): desplegables en amarillo "ⓘ Ver Resumen rápido (Málaga)" y "Ver Supuestos del cálculo (ilustrativo)". Tabla "Escenarios de rentabilidad (ejemplo ilustrativo)" con cabecera amarilla y scroll horizontal en móvil:
    | Nº placas (600W) | Producción anual ilustrativa | Inversión aprox.* |
    | 6 placas | 5,94 MWh | ~4.500 € |
    | 10 placas | 9,90 MWh | ~6.500 € |
    | 14 placas | 13,86 MWh | ~8.900 € |
    Enlaces: "Ver notas sobre el cálculo (*)", "? ¿Qué significan estos términos? (Glosario)", "▶ Ver metodología y fuentes oficiales".

18. **Preguntas Frecuentes**: "Resolvemos tus dudas sobre coste, ahorro, trámites y legalización. Elige tu perfil para ver respuestas personalizadas." Buscador redondeado "🔍 Buscar duda (ej: precio, baterías, subvenciones)" que filtra en vivo. Filtros en píldoras (activa en negro): 🏡 Residencial · 🏭 Industrial / Empresa · 🏢 Comunidades · 🔋 Baterías. Acordeones blancos con "+" amarillo, agrupados con títulos amarillos:
    - A. Coste y Rentabilidad: ¿Cuánto cuesta una instalación de placas solares? · ¿Cuánto puedo ahorrar con fotovoltaica? · ¿En cuánto tiempo se amortiza la inversión? · ¿Puedo llegar a 'factura 0€'?
    - B. Subvenciones e Incentivos: ¿Están disponibles las ayudas INEA e INCEA? · ¿Gestionáis vosotros las subvenciones? · ¿Qué deducción IRPF puede tener una instalación solar? · ¿Hay bonificación de IBI en mi pueblo?
    - C. Permisos y Trámites: ¿Es legal el autoconsumo en España? · ¿Qué permisos necesito? · ¿Cuánto tardan los trámites?
    - D. Diseño e Instalación: ¿Mi tejado es apto para solar? · ¿Qué pasa si tengo sombras? · ¿Cuántas placas necesito?
    - E. Baterías y Excedentes: ¿Qué son los excedentes? · ¿Cómo funciona la compensación?
    - F. Ejecución y Obra: ¿Cuánto tarda la obra? · ¿Se corta la luz al instalar?
    - G. Mantenimiento y Garantías: ¿Qué mantenimiento requiere? · ¿Hay que limpiar las placas? · ¿Puedo ver la producción en el móvil? · ¿Qué garantías tienen?
    Escribe respuestas breves, prudentes y sin prometer cifras exactas.
    Caja final crema con borde amarillo: "¿No encuentras tu respuesta? Nuestros ingenieros analizan tu caso gratis." Botones "Solicitar Estudio Gratuito" (amarillo) y "💬 WhatsApp Directo" (verde #25D366).

19. **Visítanos en Fuengirola**: "**Solarenergy.bio** (Solarenergy Sur SL) · CIF: B01955145 · Calle Isla Gomera, locales 2–3, 29640 Fuengirola, Málaga, España". Teléfono **+34 687 177 127** | **info@solarenergy.bio** (ambos en amarillo y clicables). "Lunes a viernes: 09:00 – 19:00". Botón amarillo "Ver en Google Maps" y debajo un mapa de Google embebido (vista satélite, esquinas redondeadas, botón "Abrir en Maps ↗") con el pin "SolarEnergy.bio – Instalación de placas solares" en esa dirección.

20. **Solicita tu Estudio Gratuito** (fondo degradado gris-azulado muy suave, tarjeta blanca): "Sin compromiso. Objetivo: respuesta en un día laborable (lunes a viernes)." Campos con etiqueta encima: Nombre completo * (Ej: Juan García) · Email * (tu@email.com) · Teléfono * (600 000 000) · "Cuéntanos sobre tu proyecto" (textarea: Consumo mensual, ubicación…). Caja con borde verde discontinuo "⊕ ¿Quieres una oferta más profesional? Añade más datos aquí" + píldora amarilla "OPCIONAL" que despliega campos extra (potencia, tipo de tejado, factura). Casilla en caja crema con borde amarillo "Acepto la política de privacidad". Botón ancho con degradado amarillo → verde oliva (#FDB813 → #6FA12A) "Enviar Solicitud". Validación en vivo y mensaje de éxito animado.

21. **Adiós Eléctricas** (sección negra #111111): etiqueta verde lima "UNA SOLUCIÓN ESPECIALIZADA DE SOLARENERGY.BIO", título blanco "¿Tu objetivo no es solo ahorrar, sino depender menos?", texto "Para viviendas con grandes baterías, respaldo ante cortes o desconexión total de la red, hemos creado **Adiós Eléctricas**: nuestra línea de autonomía energética y sistemas off-grid." Botón píldora verde lima **#7CF500** con texto negro "Descubre Adiós Eléctricas →". Nota pequeña gris: "Ingeniería e instalación respaldadas por SolarEnergy.bio". (El verde lima SOLO se usa en esta sección.)

22. **Footer** negro #111111, columnas (apiladas en móvil):
    - "> DATOS DE CONTACTO" (">" amarillo): 📍 SolarEnergy Sur S.L. · Calle Isla Gomera, locales 2–3 · 29640 Fuengirola, Málaga · España / ✉️ info@solarenergy.bio / 📞 +34 687 177 127 / 🆔 VAT ESB01955145 / botón Instagram.
    - SERVICIOS: Residencial · Industrial · Precios y rentabilidad · Calculadora solar · Off-grid · Adiós Eléctricas (en amarillo).
    - TECNOLOGÍA: Inversores Huawei · Paneles Trina Vertex · SoliTek BIPV · Aerotermia.
    - RECURSOS: Guía solar · Certificaciones Oficiales · Ayudas y requisitos · Baterías · Contacto.
    - LEGAL & EMPRESA: Aviso Legal · Política de Privacidad · Política de Cookies · Términos y Condiciones.
    - Línea fina y "Copyright © 2026 SolarEnergy.bio. Todos los derechos reservados. SolarEnergy.bio es una marca comercial operada por Solarenergy Sur, S.L."
    - Selector de idioma en píldora: **ES** (activo en amarillo) | EN | SV | DE | FI.
    - Enlace fijo pequeño abajo a la izquierda "Configurar cookies" con banner de cookies.

## Efectos y experiencia
- Botón flotante de WhatsApp (#25D366) siempre visible abajo a la derecha, que abre WhatsApp al +34 687 177 127.
- Sonidos sutiles y satisfactorios al pulsar botones (Web Audio API, activados tras el primer toque) con botón para silenciar.
- Animaciones de entrada por sección (fade + slide), contadores animados, carruseles con swipe táctil, parallax suave en el hero.
- Header fijo que se vuelve blanco con sombra al hacer scroll.
- Accesible (contraste AA, foco visible), rápido (Lighthouse > 90) y sin scroll horizontal en móvil.
