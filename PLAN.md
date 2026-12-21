# Plan e historial del proyecto HIDDEN LANDS

## Estado actual

- Tipo: sitio estático multipágina.
- Alcance: cinco páginas HTML enlazadas, CSS compartido, JavaScript vanilla y recursos gráficos locales.
- Estilo: referencia bio-industrial oscura con verde de señal, terracota, tipografía técnica y cuadrículas densas.
- Estado general: prototipo avanzado con múltiples interacciones; varios datos siguen siendo demostrativos o deben confirmarse antes de publicación.

## Objetivo

Crear una implementación web cercana a las capturas de diseño facilitadas dentro de `proyecto-con-ia`, con navegación común, páginas responsive y componentes interactivos, sin incorporar backend ni servicios reales de venta/reserva.

## Arquitectura

```text
base-ia/
├── index.html
├── line-up.html
├── llegar-alojamiento.html
├── entorno-espacios.html
├── aviso-legal.html
├── css/styles.css
├── js/main.js
├── assets/images/
├── proyecto-con-ia/
├── README.md
├── PLAN.md
└── TASK.md
```

## Historial resumido

### 1. Análisis inicial y creación base

- Se analizaron las carpetas de diseño, capturas y documentos de sistema visual disponibles en el workspace.
- Se creó la estructura base de cinco páginas HTML y navegación compartida.
- Se añadió CSS compartido y JavaScript inicial.
- Se establecieron semántica, BEM en bloques principales, `h1` por página y navegación accesible.
- Se dejaron marcados datos no facilitados para evitar inventar información oficial.

### 2. Organización de recursos

- Las carpetas `css` y `js` se colocaron en la raíz del proyecto.
- Las imágenes se conservaron bajo `assets/images/`.
- Se incorporó una imagen local de escenario a la portada.
- Se generaron recortes de capturas para Entorno y Line-up.

### 3. Ajuste visual principal

- Inicio: portada con marco técnico, metadatos, claim y acciones.
- Line-up: banda superior técnica, métricas, filtros, tarjetas y matriz temporal.
- Entorno: cabecera editorial, filtros por categoría y rejilla de espacios.
- Cabeceras: navegación compacta y CTA de entradas/tickets.
- Se añadieron adaptaciones responsive para escritorio, tablet y móvil.

### 4. Interacciones

- Menú móvil con apertura/cierre, enlace activo, Escape y sincronización responsive.
- Filtros de Entorno por categoría.
- Filtro por día y búsqueda en Line-up.
- Lightbox para las imágenes de Entorno.
- Fichas de artistas en Line-up mediante diálogos.
- Mapa esquemático interactivo en Llegar y alojamiento con puntos, información y zoom.
- Cursor pointer en controles interactivos.

### 5. Line-up

- Se sustituyeron nombres ficticios por artistas reales de techno.
- Derrick May, Robert Hood y Gary Beck sustituyen a tres nombres anteriores.
- El listado se amplió a 15 artistas.
- El contador “TODOS” pasó a reflejar 15 tarjetas.
- Cada tarjeta dispone de origen, estilo e información en una ficha.
- Se añadió una advertencia de que el cartel es una propuesta demostrativa y no oficial.

### 6. Entorno

- Las seis tarjetas utilizan recortes disponibles.
- Se incorporó el lightbox sobre las imágenes.
- Se mantiene el filtrado por todos, escenarios, descanso y arte/paisaje.

### 7. Aviso legal

- Se sustituyó el contenido provisional por una normativa ficticia de demostración.
- Se aproximó la estructura a la referencia: título, metadatos, descarga de demostración y bloques de titularidad, entradas, cashless y entorno.
- Se añadió una sección ficticia de privacidad.

### 8. Llegar y alojamiento

- Se ajustó la página a la composición de la referencia de la carpeta 03.
- Se incorporaron lanzaderas, estación ferroviaria, rutas vehiculares, eco-parking y alojamiento.
- Se creó un mapa SVG esquemático interactivo con tres puntos.
- Se añadieron tarjetas de bio-domos/red hotelera y detalles de precios de demostración.

### 9. Footers

- Las cinco páginas recibieron un footer unificado.
- Incluye identidad, navegación estructurada, transmisión/contacto, nodos/señales y línea legal inferior.

### 10. Documentación

- Se creó `README.md` con estructura, ejecución, tecnologías, recursos, interacciones, responsive y validaciones pendientes.

## Estado por página

| Página | Estado | Observaciones |
|---|---|---|
| `index.html` | Avanzada | Hero y composición técnica implementados. |
| `line-up.html` | Avanzada | 15 tarjetas reales, fichas, filtros y matriz temporal. |
| `llegar-alojamiento.html` | Avanzada | Contenido ajustado a referencia y mapa interactivo. |
| `entorno-espacios.html` | Avanzada | Filtros y lightbox implementados. |
| `aviso-legal.html` | Avanzada | Normativa ficticia, no válida como documento legal real. |

## Decisiones visuales

- Paleta casi negra: superficies oscuras y líneas verdes/terracota.
- Tipografía técnica monoespaciada para títulos y etiquetas.
- Bordes rectos y rejillas densas.
- Estados hover/focus visibles y cursor pointer en controles.
- Navegación responsive y menú móvil.

## Pendientes y riesgos

- Confirmar datos reales: ubicación, fechas, horarios, rutas, precios y alojamiento.
- Sustituir datos ficticios y mostrarlos claramente mientras no estén confirmados.
- Validar procedencia y derechos de imágenes y referencias.
- Revisar si existen fotografías individuales de artistas.
- Comparación visual píxel a píxel y pruebas automatizadas no disponibles.
- Node.js/Python no estuvieron disponibles en varias comprobaciones.
- No existe backend, venta de entradas, reservas reales, pagos ni sistema cashless funcional.
- El mapa es esquemático y no debe considerarse navegación geográfica real.
- La normativa ficticia no constituye asesoramiento jurídico ni texto oficial.

## Criterios de aceptación pendientes

- Comprobación visual en navegador a 320, 390, 768, 1024 y 1440 px.
- Prueba de teclado, foco y lectores de pantalla.
- Validación HTML/CSS/JavaScript.
- Comprobación de todos los enlaces internos y externos.
- Sustitución o autorización de recursos gráficos.
- Revisión jurídica y confirmación de datos reales.
- Confirmar que cada contenido demostrativo está claramente identificado.
