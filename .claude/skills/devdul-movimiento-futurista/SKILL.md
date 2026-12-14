---
name: devdul-movimiento-futurista
description: Úsala al añadir animaciones, efectos hover, transiciones, scroll o interactividad a la landing de DevDul, para que el movimiento se sienta de sistema vivo, sea rápido y respete accesibilidad.
---

# Movimiento futurista para DevDul

El movimiento cuenta que **el sistema está encendido y procesando**. No decorar por
decorar: cada animación representa datos, IA o conexión.

## Lenguaje de movimiento

| Intención | Efecto | Implementación sugerida |
|---|---|---|
| Arranque del sistema | Secuencia de "boot" en el hero: líneas mono que aparecen, logo que se enciende | CSS `@keyframes` + `animation-delay` escalonado, < 1.2 s total |
| IA pensando | Texto que se escribe en streaming, cursor parpadeante, ✦ que pulsa | componente cliente con `setInterval`, sin librerías |
| Datos fluyendo | Pulsos que recorren líneas SVG entre módulos | `stroke-dasharray` + `stroke-dashoffset` animado |
| Precisión | Texto "scramble" que se resuelve en la palabra final | client component, una sola vez al entrar en vista |
| Respuesta al usuario | Brillo que sigue al cursor en tarjetas (spotlight), borde con gradiente que gira | variables CSS `--x/--y` con `pointermove`; `@property` + `conic-gradient` |
| Profundidad | Paralaje sutil por scroll | `animation-timeline: view()` (CSS scroll-driven) con fallback estático |

## Reglas

- Curvas: entrada `cubic-bezier(0.22, 1, 0.36, 1)`; nada de `ease` por defecto ni rebotes.
- Duraciones: micro 150–250 ms, revelados 500–800 ms, ambientales ≥ 6 s.
- Animar solo `transform`, `opacity`, `filter`, `clip-path` y propiedades
  registradas con `@property`. Nunca `width/height/top/left`.
- Máximo **un** movimiento ambiental continuo visible a la vez por pantalla.
  Las tarjetas flotantes que suben y bajan (`animate-float`) son cliché: evitarlas.
- Reemplazar el "fade-up" genérico (`Reveal`) en al menos el hero por algo propio:
  máscara que se abre como escáner, líneas que se trazan, texto que se decodifica.
- `prefers-reduced-motion: reduce` → todo estático y legible, sin perder contenido.
  Añadir cada clase nueva al bloque de `globals.css` que ya existe para esto.
- Pausar animaciones fuera de pantalla (`IntersectionObserver`) y en pestañas ocultas.
- Interacciones de puntero solo con `(hover: hover)`; en móvil, versión estática.
- Presupuesto: sin jank en un móvil medio; LCP no debe depender de una animación
  (el titular se ve aunque JS no cargue).

## Verificación

1. `npm run build` pasa (export estático).
2. Revisar en 390 px y 1440 px, y con reducción de movimiento activada.
3. Captura o GIF del efecto para mostrar al usuario antes de cerrar.
