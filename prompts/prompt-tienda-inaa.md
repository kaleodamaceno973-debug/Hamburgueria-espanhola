Crea una TIENDA ONLINE premium, dinámica y 100% responsive (mobile-first) para **Tienda INAA** (Instalaciones Naturales Altea S.L., Alcoy – Alicante), que vende equipos solares térmicos e híbridos certificados. Es una PROPUESTA DE DISEÑO: aviso discreto "Propuesta de diseño · Web no oficial" y `<meta name="robots" content="noindex, nofollow">`. Todo el texto en español de España. No hay pasarela de pago real: el carrito envía el pedido por WhatsApp.

## Stack
React + Vite + TypeScript + Tailwind CSS. GSAP + ScrollTrigger y Lenis. Imágenes WebP con lazy loading. Estado del carrito guardado en localStorage. Todos los botones funcionan.

## Identidad visual
- Verde INAA **#0A3D2E** y **#06281E** (header, footer, secciones oscuras) · Verde natural **#15803D** (precios, checks, "añadido")
- Amarillo sol **#EAB308** (botón "Añadir al carrito", insignias, contador del carrito)
- Texto **#0F172A**, fondo **#F7F8F5**, tarjetas blancas, WhatsApp **#25D366**
- Tipografía: **Sora 800** para títulos y precios, **Inter** para textos. Esquinas 16–20 px.

## Secciones
1. **Header fijo** con logo INAA, buscador, enlace "inaa.eco ↗" y icono de carrito con contador que rebota al añadir productos.
2. **Hero** con foto de Alcoy/instalación solar y Ken Burns: "Equipos solares certificados, directos de fábrica" + "Solar Keymark · Cumplimiento CTE · Envío a toda España". Botón amarillo "Ver catálogo".
3. **Ventajas** (4 iconos animados): Calidad / precio directa – Equipos certificados Solar Keymark sin intermediarios innecesarios · Ahorro garantizado – Equipos solares híbridos y térmicos pensados para amortización rápida · Certificado CTE incluido – Documentación oficial de cumplimiento con el Código Técnico de Edificación · 5 € a Sumideros de Carbono – Cada pedido financia directamente plantaciones forestales con INAA.
4. **Catálogo** con filtros en píldoras animadas (Todos · Energía Solar Híbrida · Energía Solar Térmica · Captadores Solares); las tarjetas se reordenan con animación. Cada tarjeta: foto con zoom, insignia amarilla, nombre, descripción corta, certificación, rango de precio y botón "Ver producto". Productos:
   - **Panel Solar Híbrido HB600 | 600W eléctricos + energía térmica** – insignia "Novedad en España" – "Electricidad fotovoltaica y agua caliente simultáneas desde un solo captador PVT." – 699,33 € IVA incluido – Certificado Solar Keymark · Apto CTE. Opciones: 1 panel (699,33 €) · Pack 4 paneles 2,4 kWp (2.797,32 €) · Pack 6 paneles 3,6 kWp (4.195,98 €). Características: 600 W por módulo · Intercambiador térmico integrado · Mayor rendimiento al refrigerar las células.
   - **Captador Compacto con Tanque Integrado BN** – "Compacto ACS" – "Sistema térmico todo en uno con acumulador integrado para terrazas y cubiertas." – 150 L 1.976,05 € · 200 L 2.285,40 € · 300 L 2.595,30 €. Acumulador con aislamiento de alta densidad · Cubierta plana o inclinada · Documentación CTE.
   - **Captador de Tubos con Colector de Espejo Pulido CT** – "Espejo pulido" – "Alta captación térmica incluso en días nublados o climas fríos de invierno." – 12 tubos 920,81 € · 18 tubos 1.495,50 € · 24 tubos 2.097,90 €. Vidrio borosilicato resistente al granizo · Reflector parabólico de aluminio · Acoplable a acumuladores, calderas o piscinas.
   - **Termosifón de Tubos con Tanque Presurizado TR** – "Tanque presurizado" – "Agua caliente a presión de red con mínimo mantenimiento y máxima durabilidad." – 150 L 1.618,53 € · 200 L 2.410,00 € · 300 L 3.331,17 €. Circuito presurizado · Estructura anticorrosión apta para costa · Ahorro en gas, gasóleo o termo eléctrico.
5. **Ficha de producto** (modal a pantalla completa en móvil): galería, selector de opción que actualiza el precio con animación, cantidad (+/−), lista de características con checks verdes, certificación y botón amarillo "Añadir al carrito" que lanza una mini animación del producto volando al icono del carrito.
6. **Carrito lateral** (drawer): productos, opciones, cantidades editables, subtotal, línea "5 € donados a sumideros de carbono", botón verde "Enviar pedido por WhatsApp" que compone el mensaje con todo el pedido, y botón "Seguir comprando".
7. **Profesionales y distribuidores** (dos tarjetas oscuras): "¿Eres instalador?" y "¿Quieres distribuir INAA?" con botón que abre un formulario B2B (empresa, CIF, provincia, volumen) enviado por WhatsApp.
8. **Sumideros de carbono** (foto de bosque con parallax) explicando la aportación de 5 € por pedido.
9. **Contacto y footer** verde #06281E: **+34 646 420 507** · **info@inaa.es** · Polígono Industrial Cotes Baixes, Calle G, nº 17, 03804 Alcoy (Alicante); enlaces a Aviso legal, Privacidad y Política de envíos (modales); "© Instalaciones Naturales Altea S.L."

## Experiencia
- Botón flotante de WhatsApp, barra de progreso de scroll amarilla, toasts animados al añadir productos.
- Sonidos satisfactorios (Web Audio API, tras el primer toque): "pop" al añadir, "swipe" al filtrar, campanita al enviar pedido; botón de silencio.
- Precios en formato español (1.976,05 €) e "IVA incluido".
- `prefers-reduced-motion`, contraste AA, sin scroll horizontal en móvil, Lighthouse > 90.
