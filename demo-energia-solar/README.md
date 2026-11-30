# Solvera Energía: web demo de placas solares

Landing page estática (HTML + CSS + JS), sin build. Lista para GitHub y Vercel.

- **Hero 3D** con Three.js: campo de placas al atardecer, parallax con ratón y dedo, cámara ligada al scroll.
- **"Del sol a tu enchufe"**: sección fijada (pin) en la que, al hacer scroll, sale el sol, se colocan las placas, la energía pasa al inversor, se carga la batería y se enciende la casa.
- GSAP + ScrollTrigger (reveals, textos por línea, contadores, línea del proceso), Lenis (scroll suave).
- Carrusel táctil, calculadora de ahorro, FAQ, formulario y botón flotante que abren WhatsApp.
- Respeta `prefers-reduced-motion`, tiene fallback si no hay WebGL y el 3D se pausa fuera de pantalla.

## Publicar en Vercel
Framework: **Other**, sin comando de build, directorio de salida `.`.

## Cambiar el WhatsApp
En `main.js`, constante `WA_NUMBER`.

## Fotos (opcional)
La web ya funciona con ilustraciones. Si añades fotos en `img/` con estos nombres, sustituyen a las ilustraciones automáticamente:

| Archivo | Prompt sugerido (ChatGPT / generador de imágenes) |
|---|---|
| `img/casa.jpg` | Fotografía realista de una casa mediterránea blanca en Valencia con placas solares en el tejado, al atardecer, luz dorada, montañas al fondo, formato horizontal 16:10 |
| `img/campo.jpg` | Fotografía realista de un campo de placas solares en hileras, cielo azul con nubes suaves, colinas verdes, formato horizontal 2:1 |
| `img/instalador.jpg` | Fotografía realista de un técnico con casco amarillo instalando placas solares en un tejado, cielo azul, formato horizontal 2:1 |
| `img/proyecto-1.jpg` | Vivienda unifamiliar moderna con placas solares y batería, atardecer, formato 4:3 |
| `img/proyecto-2.jpg` | Nave industrial con el tejado cubierto de placas solares, vista aérea, formato 4:3 |
| `img/proyecto-3.jpg` | Chalet con piscina en la costa con placas solares y cargador de coche eléctrico, formato 4:3 |
| `img/proyecto-4.jpg` | Fachada de restaurante urbano con placas solares en la azotea, ambiente cálido, formato 16:9 |

Empresa, datos y opiniones son ficticios (web de demostración).
