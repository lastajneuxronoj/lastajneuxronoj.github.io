# Arquitectura del sitio

Lastaj Neŭronoj es un sitio estático construido con scripts propios de Node.js. El repositorio no utiliza Jekyll: los archivos fuente se procesan localmente y el HTML resultante se versiona.

## Pipeline de generación

```text
Markdown (posts/) + metadatos (json/)
                 |
                 v
       scripts/build-posts.js
                 |
       procesamiento y plantillas
                 |
                 v
        HTML estático (blog/)
                 |
       +---------+----------+
       v         v          v
  Categorías   RSS      Búsqueda
                 |
                 v
              Sitemap
```

El pipeline prepara referencias y elementos especiales, convierte Markdown y aplica transformaciones como fórmulas, bibliografía, emojis y plantillas. El orden puede ser importante; consulta `scripts/build-posts.js` antes de modificarlo.

## Fuentes

- `posts/`: artículos, páginas y proyectos en Markdown.
- `json/posts.json`: catálogo de entradas y sus idiomas/archivos.
- `json/pages.json`: páginas estáticas.
- `json/translations.json`: textos traducidos de interfaz.
- `json/categories-meta.json`: metadatos de categorías.
- `templates/`: plantillas HTML.
- `components/`: fragmentos compartidos.

## Scripts relevantes

| Script | Responsabilidad |
| --- | --- |
| `build-posts.js` | Orquesta la construcción |
| `build-categories.js` | Índices y páginas de categorías |
| `build-rss.js` | Feeds RSS por idioma |
| `build-sitemap.js` | `sitemap.xml` |
| `build-search-index.js` | Índices de búsqueda |
| `build-newsletter.js` | Páginas de newsletter |
| `stats.js`, `build-stats.js` | Estadísticas editoriales |
| `citations.js` | Citas y bibliografía APA |

`scripts/config.js` centraliza rutas y parámetros compartidos.

## Frontend y servicios

- `css/`: estilos generales, de artículos y móviles.
- `js/`: navegación, contenido, búsqueda, traducciones y funciones offline.
- `sw.js`, `manifest.webmanifest`: service worker y configuración PWA.
- `covers/`, `images/`, `svg/`, `fonts/`: recursos visuales.
- `analytics/`: aplicación R/Shiny.
- `data/`: datos de origen para análisis.
- `push-worker/`: servicio de notificaciones push en Cloudflare.
- `.github/workflows/`: automatizaciones.

Edita preferentemente las fuentes y los componentes responsables. Los HTML de `blog/` son resultados y pueden regenerarse; revisa siempre el diff de las salidas.
