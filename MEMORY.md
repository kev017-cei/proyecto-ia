# Tareas

Cada agente añade sus tareas a su sección antes de ejecutarlas. Usa los estados `pendiente`, `en curso`, `completada` o `bloqueada`; anota dependencias, bloqueos y verificaciones cuando corresponda. Marca una tarea como completada solo después de comprobar el resultado.

## Emma

- [completada] Inspeccionar PLAN.md, TASK.md, instrucciones de Emma/Timmy/Pedro, estructura existente y las seis capturas. No hay código ni recursos de proyecto; las imágenes de referencia siguen intactas.
- [completada] Registrar alcance, análisis visual verificado, criterios estimados de accesibilidad/responsive, limitaciones de contenido y secuencia de dependencias en PLAN.md.
- [completada] Coordinar HTML con Timmy y después CSS con Pedro, secuenciando las escrituras compartidas; ambos agentes actualizaron sus propias entradas.
- [completada] Integrar y comprobar las seis vistas: hoja enlazada y cargada en navegador, enlaces locales existentes, un `h1` por vista y comprobación de overflow a tres anchos CSS efectivos. No había build ni test suite configurados. Limitaciones registradas en PLAN.md: fotografías originales ausentes y reserva/pago/carrito/carrusel inactivos.

## Timmy

- [completada] Crear y comprobar seis páginas HTML semánticas y BEM, con navegación y controles estáticos; documentar archivos y limitaciones para Pedro. Verificados idioma, encabezado principal, IDs, etiquetas, enlaces locales y formato BEM.

## Pedro

- [completada] Crear `styles.css` para las seis páginas y verificar selectores, sintaxis y adaptación responsive; hoja cargada en navegador, clases coincidentes, foco y desbordamiento comprobados. Fotografías originales y comparación visual directa no disponibles.

## Maria

## Kevin
# Memoria compartida del workspace

Este archivo contiene información duradera que necesitan varios agentes. Cada agente conserva las entradas existentes y añade solo información propia y relevante.

## Alcance

- Raíz de trabajo: la carpeta actual que contiene `PLAN.md`, `TASK.md`, `MEMORY.md` y `.github/agents/`.
- No usar ni asumir una carpeta `dia38`; si una ruta heredada aparece en instrucciones antiguas, resolverla desde la raíz actual o señalar la contradicción.

## Protocolo de memoria

- Leer `MEMORY.md`, `PLAN.md` y `TASK.md` antes de iniciar trabajo.
- Registrar decisiones duraderas, contratos compartidos, archivos/rutas relevantes, hallazgos confirmados, bloqueos y verificaciones.
- Mantener `TASK.md` para el seguimiento de tareas y `PLAN.md` para alcance y decisiones de plan.
- Evitar duplicar tareas transitorias en memoria y no borrar registros de otros agentes.
- Al entregar trabajo a otro agente, dejar rutas, selectores/clases/IDs, decisiones y pendientes necesarios para continuar.

## Relaciones operativas

- **Emma** analiza y coordina diseño e integración. Entrega a Timmy el análisis visual y requisitos, y a Pedro el diseño junto con el HTML real cuando esté disponible.
- **Timmy** es fuente del contrato HTML y BEM. Entrega a Pedro el HTML real y el inventario de clases y a Maria la estructura/los IDs/selectores de interacción.
- **Pedro** consume el análisis de Emma y el HTML de Timmy. Coordina con Maria cuando cambios de estado de JavaScript requieren clases o contenedores compartidos.
- **Maria** consume el DOM de Timmy y los contratos visuales/estados de Pedro. No modifica HTML/CSS salvo coordinación necesaria para mantener referencias compartidas.
- **Kevin** revisa la integración y coordina correcciones confirmadas: Timmy para HTML/BEM, Pedro para CSS y Maria para JavaScript. Emma puede aclarar decisiones visuales.
- La secuencia de dependencias debe respetarse: Emma/Timmy → Pedro y Maria según el alcance; Kevin revisa la integración y devuelve correcciones; los especialistas confirman la integración entre sí.

## Entradas de agentes

Añadir aquí entradas breves por agente. No sobrescribir las entradas de otros agentes.

### Timmy · 2026-12-21

- Creadas: `index.html`, `line-up.html`, `llegar-alojamiento.html`, `entorno-espacios.html`, `aviso-legal.html`.
- Placeholders creados: `css/styles.css`, `js/main.js`; no existían recursos previos en esas rutas.
- Contrato principal: bloques `cabecera`, `navegacion`, `pagina`, `portada`, `cabecera-pagina`, `seccion`, `tarjetas`, `tarjeta`, `programacion`, `aviso`, `pie` y `salto-contenido`.
- IDs principales por página: `contenido`; `titulo-principal`; secciones con IDs `bienvenida`, `destacados`, `cartel`, `como-llegar`, `alojamiento`, `espacios`, `entorno`, `titular`, `condiciones`, `privacidad`.
- Navegación común con `aria-current="page"` en la página activa.
- Datos legales, fechas, ubicación, artistas y horarios no facilitados: se dejaron marcadores explícitamente pendientes y no se inventaron.
- Entrega a Pedro: las clases reales están en los cinco HTML; puede implementar el placeholder CSS.
- Entrega a Maria: enlaces y anclas comunes; no hay interacción propia definida; `js/main.js` es placeholder.

### Pedro · 2026-12-21

- Implementada `css/styles.css` para las cinco páginas con paleta casi negra/verde señal/terracota, cuadrícula técnica, componentes BEM, responsive y estados.
- Tipografía sin dependencias: Sansation/Arial Narrow y Space Mono/Courier New como fallbacks locales.
- En los cinco HTML se añadió un botón de navegación móvil asociado con `aria-controls` a `navegacion-principal`; `js/main.js` gestiona apertura/cierre.
- `line-up.html` incorpora una tabla de referencia pendiente; `entorno-espacios.html` y `aviso-legal.html` incorporan acordeones nativos.
- Selectores principales comprobados contra el HTML: `.cabecera`, `.navegacion`, `.pagina`, `.portada`, `.cabecera-pagina`, `.seccion`, `.tarjetas`, `.tarjeta`, `.programacion`, `.tabla-contenedor`, `.tabla`, `.acordeon`, `.aviso`, `.pie`.
- Pendiente de comprobar visualmente en navegador: viewport efectivos 1440, 1024, 768, 390 y 320 px y ausencia de overflow; no se dispone de un navegador integrado en la comprobación realizada.

### Maria · 2026-12-21

- Actualizado `js/main.js` con IIFE estricta y funciones flecha. Contrato de navegación: `.navegacion__alternador`, `#navegacion-principal`, `.navegacion__enlace` y breakpoint `768px`; el script sincroniza `aria-expanded`, `aria-hidden`, clase abierta y cierre por Escape/enlace.
- Estado activo: el script sincroniza `.navegacion__enlace--activo` y `aria-current="page"` según el nombre del archivo actual.
- Acordeones personalizados: el script procesa `.acordeon:not(details)` con disparadores `[data-acordeon-disparador]`, `button[aria-controls]` o `.acordeon__resumen`, y no altera `details/summary`.
- Filtros opcionales line-up: el script reconoce `#filtro-dia`, `[data-filtro-dia]`, `[name="dia"]`/`[name="día"]`, `#buscar-line-up`, `[data-busqueda-lineup]`, `[name="buscar"]` y `.line-up__busqueda`; filtra `.programacion__dia` y filas de `.tabla tbody`.
- Los HTML actuales no contienen controles de filtros ni acordeones personalizados, por lo que no fue necesario modificar HTML/CSS. No se pudo ejecutar `node --check` porque Node.js no está disponible en el entorno.

### Kevin · 2026-12-21

- Auditoría de la raíz contra las capturas y códigos de `C:\Users\kevin\Downloads\proyecto-con-ia`. Capturas disponibles: 1600×1343, 1600×2425, 748×1600, 1600×1647 y 1600×1965; el proyecto local no contiene las imágenes/fotografías ni otros assets visuales de las referencias.
- Las cinco páginas y los dos assets principales respondieron HTTP 200 en servidor local HttpListener; no se pudo usar el servidor solicitado vía Python (el ejecutable disponible es el alias de Microsoft Store) ni validar con Node (no instalado).
- Cambio seguro realizado: los botones `.navegacion__alternador` de las cinco páginas tienen `aria-label`/`title` iniciales y `js/main.js` los sincroniza a "Abrir menú"/"Cerrar menú" al cambiar el estado.
- Hallazgos principales pendientes: diferencias importantes frente a la referencia (cabecera/datos/año/tickets/imagen hero/estructura visual), placeholders y datos no confirmados, ausencia de assets locales, uso de `!important` en CSS (incluido reduced-motion), y validaciones visuales/Lighthouse no disponibles.
