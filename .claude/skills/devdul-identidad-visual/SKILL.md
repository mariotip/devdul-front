---
name: devdul-identidad-visual
description: Úsala antes de crear o cambiar cualquier sección, componente, color, tipografía o estilo de la landing de DevDul (devdul-front), para que se vea propia y futurista, no como plantilla de agencia.
---

# Identidad visual de DevDul

DevDul vende ERP, CRM, apps a la medida e IA integrada. La página debe sentirse como
**la consola de un sistema vivo**, no como otra landing oscura con brillo azul.
Concepto rector: **"Sistema operativo para tu negocio"**: interfaces, señales, datos
en movimiento, precisión de ingeniería.

## Marca (no negociable)

- Logo: laptop + `< ✦ >` (`public/brand/`, `components/Logo.tsx`). No inventar otro.
- Gradiente de marca: `#1FB6E8` (cian) → `#7B5CE6` (violeta) → `#E0368C` (magenta).
  Es la firma visual. Hoy `globals.css` usa un azul genérico (`#2b7bff`) como `brand-*`:
  al tocar estilos, migrar hacia estos tres tonos en `@theme`:
  ```css
  --color-signal: #1FB6E8;  /* cian: datos, enlaces, foco */
  --color-pulse:  #7B5CE6;  /* violeta: IA, estados activos */
  --color-spark:  #E0368C;  /* magenta: acento escaso, CTA secundario, ✦ */
  --color-void:   #05060d;  /* fondo casi negro con tinte violeta, no navy */
  --color-panel:  #0b0d1a;
  ```
- El gradiente completo se usa **poco**: logo, una palabra clave del titular, bordes
  activos, la chispa ✦. Nunca como fondo de bloques grandes.
- Magenta ≤ 5 % de la pantalla. Si todo brilla, nada brilla.

## Tipografía

- Titulares: una display geométrica/técnica con carácter (p. ej. `Space Grotesk`,
  `Sora`, `Unbounded` para palabras sueltas). Cuerpo: `Inter`. Datos, etiquetas y
  "código": mono (`JetBrains Mono` o `Geist Mono`). Cargar con `next/font/google`.
- La mono es el sello: etiquetas tipo `// 01 — ERP`, `status: online`, `v2.6`,
  coordenadas, contadores. Úsala para metadatos, no para párrafos.
- Titulares grandes, interletrado negativo, y **una** palabra con gradiente o
  efecto (scramble/glitch), no la frase entera.

## Motivos visuales propios (elegir 2–3 por página, no todos)

1. **Corchetes `< >` y chispa ✦** del logo como elementos de UI: marcos de tarjetas
   en las esquinas, viñetas, separadores, cursor.
2. **Retícula técnica**: líneas finas con marcas de medida, números de sección en
   mono, crucetas `+` en intersecciones. Reemplaza el `grid-pattern` genérico.
3. **Terminal / consola**: bloques que se "escriben", prompts `devdul@os:~$`,
   logs de despliegue, respuestas de IA en streaming.
4. **Flujos de datos**: líneas SVG que conectan módulos (ERP ↔ CRM ↔ IA) con
   pulsos de luz que viajan por ellas.
5. **Ruido/grano** sutil sobre el fondo (SVG `feTurbulence` a 3–5 % de opacidad)
   para quitar el look plano de "plantilla".

## Composición

- Romper la simetría centrada: titular alineado a la izquierda con un elemento
  vivo a la derecha, secciones con anchos y ritmos distintos, bento asimétrico.
- Cada sección debe tener **una** idea visual distinta; no repetir "título
  centrado + 3/6 tarjetas iguales" sección tras sección.
- Numerar secciones (`01 / Servicios`) en mono, como capítulos de un manual técnico.
- Contenido real > relleno: nada de testimonios, logos o cifras inventadas
  ("50+ equipos", "98 %"). Si no hay dato real, mostrar el producto, no un número.

## Restricciones técnicas

- Next.js 16 + Tailwind 4, **export estático** a Cloudflare Pages: nada que
  requiera servidor. Efectos en CSS/SVG o `"use client"` ligeros.
- Sin librerías pesadas por defecto (three.js, GSAP) salvo que el usuario lo pida;
  si hace falta, carga diferida y fallback estático.
- Contraste AA en texto sobre fondos con brillo; foco visible con color `signal`.
- Copy en español de México, directo, sin "soluciones innovadoras de vanguardia".

Antes de entregar, aplicar la skill `devdul-revision-anti-plantilla`.
