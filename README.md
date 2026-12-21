# HIDDEN LANDS

Sitio estático multipágina inspirado en las referencias de diseño de un festival electrónico/forestal. El proyecto reproduce una estética bio-industrial con navegación compartida, superficies oscuras, verde de señal, terracota, tipografía monoespaciada y componentes técnicos.

## Páginas

- `index.html`: portada principal con hero, marca, metadatos técnicos y acciones.
- `line-up.html`: programación, filtros por día y búsqueda, artistas destacados y matriz temporal.
- `llegar-alojamiento.html`: información de acceso y alojamiento.
- `entorno-espacios.html`: filtro por categorías y tarjetas de escenarios, descanso y paisaje.
- `aviso-legal.html`: contenido normativo y condiciones.

## Estructura

```text
base-ia/
├── index.html
├── line-up.html
├── llegar-alojamiento.html
├── entorno-espacios.html
├── aviso-legal.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── images/
├── proyecto-con-ia/
├── PLAN.md
├── TASK.md
└── README.md
```

## Tecnologías

- HTML5 semántico.
- CSS compartido con variables, rejillas y media queries.
- JavaScript vanilla sin dependencias.
- Recursos gráficos locales PNG.

No requiere compilación ni gestor de paquetes.

## Ejecución local

Desde la raíz del proyecto, puede utilizarse cualquier servidor estático. Por ejemplo:

```powershell
# Windows PowerShell
python -m http.server 8000
```

Después abrir `http://localhost:8000`.

Si Python no está disponible, el proyecto también puede servirse con extensiones de servidor estático del editor o mediante otro servidor HTTP local.

## Recursos gráficos

Las imágenes y recortes usados por las páginas están en `assets/images/`.

La carpeta `proyecto-con-ia/` contiene las referencias de diseño y capturas facilitadas dentro del workspace. Estos archivos sirven como material de comparación y no deben confundirse necesariamente con assets finales autorizados.

## Interacciones

`js/main.js` incluye:

- Menú móvil con `aria-expanded`, cierre por enlace y Escape.
- Estado activo de navegación.
- Filtros y búsqueda de Line-up.
- Filtro por categorías en Entorno y espacios.
- Soporte básico para acordeones personalizados.

## Responsive

La hoja de estilos incluye adaptaciones para escritorio, tablet y móvil. Los puntos principales cubren anchos inferiores a 1100, 768 y 620 píxeles.

## Estado y datos pendientes

- Parte del cartel, horarios, fechas, localización y datos legales puede ser representativo o pendiente de confirmación.
- Algunas fichas/artistas y textos ficticios deben identificarse claramente antes de publicar.
- Las imágenes deben comprobarse en cuanto a procedencia y autorización de uso.
- No se incluye backend, pagos, reservas reales ni gestión de entradas.
- La comparación píxel a píxel y las pruebas visuales automatizadas no están configuradas.

## Validación básica

Antes de publicar, conviene comprobar:

1. Los enlaces internos de las cinco páginas.
2. La carga de `css/styles.css`, `js/main.js` y las imágenes.
3. Navegación por teclado y estados de foco.
4. Visualización a 320, 390, 768, 1024 y 1440 píxeles.
5. Que todos los datos demostrativos tengan fuente o estén claramente marcados.
6. HTML, CSS y JavaScript con las herramientas de validación disponibles.
