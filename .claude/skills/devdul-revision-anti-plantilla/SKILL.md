---
name: devdul-revision-anti-plantilla
description: Úsala antes de entregar o abrir un PR con cambios visuales en la landing de DevDul, o cuando el usuario pida revisar si la página se ve genérica, para detectar clichés de plantilla y proponer alternativas propias.
---

# Revisión anti-plantilla de DevDul

El usuario no quiere que DevDul se parezca a otras landings de agencias o de IA.
Esta revisión se hace **antes de dar por terminado** cualquier cambio visual.

## Paso 1: ver la página

Construir (`npm run build`) y tomar capturas a 1440 px y 390 px de las secciones
tocadas. Juzgar la captura, no el código.

## Paso 2: buscar clichés

Marcar cada uno que aparezca. Más de 3 = rehacer esa sección.

- [ ] Fondo azul marino con mancha de brillo azul arriba al centro.
- [ ] Píldora "badge" con punto pulsante encima del titular.
- [ ] Titular centrado de dos líneas con la segunda en gradiente.
- [ ] Dos botones redondos: primario sólido + secundario fantasma.
- [ ] Fila de avatares de iniciales + "X+ equipos confían en nosotros".
- [ ] Mockup de dashboard genérico con KPIs, gráfica de área y dona.
- [ ] Tarjetas de estadística flotando a los lados que suben y bajan.
- [ ] Marquee de logos de "empresas que confían" (si no son clientes reales).
- [ ] Cuadrícula de 6 tarjetas iguales: icono en cuadro, título, párrafo.
- [ ] Cifras redondas sin fuente ("98 % satisfacción", "10+ años").
- [ ] Testimonios con nombres inventados.
- [ ] Glassmorphism (`backdrop-blur` + borde blanco 10 %) en todo.
- [ ] Toda la página centrada y simétrica, secciones con el mismo ritmo.
- [ ] Solo Inter, sin una tipografía con personalidad ni mono.
- [ ] Azul genérico (`#2b7bff`) en lugar del gradiente cian → violeta → magenta.
- [ ] Copy vacío: "soluciones innovadoras", "llevamos tu negocio al siguiente nivel".

## Paso 3: prueba de sustitución

Tapar el logo y preguntarse: **¿podría ser la página de otra agencia?** Si sí,
falta identidad. Cada sección debe tener al menos un elemento que solo tenga
sentido en DevDul (corchetes `< ✦ >`, consola, flujos ERP ↔ CRM ↔ IA, el cotizador
real, proyectos reales del usuario).

## Paso 4: checklist técnica

- [ ] Paleta y tipografía según `devdul-identidad-visual`.
- [ ] Movimiento según `devdul-movimiento-futurista`; funciona con reducción de movimiento.
- [ ] Contraste AA; foco visible; textos alternativos.
- [ ] `npm run build` y `npm run lint` pasan.
- [ ] Sin datos inventados presentados como reales.

## Paso 5: reporte

Al usuario (en español): qué clichés quedaban, qué se cambió y por qué es más
propio, con capturas antes/después. Si quedan clichés por falta de contenido real
(p. ej. testimonios), pedir el dato en lugar de inventarlo.
