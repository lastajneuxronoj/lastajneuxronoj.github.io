# Lastaj Neŭronoj

**Lastaj Neŭronoj** es un sitio estático multilingüe de divulgación, idiomas, traducciones y textos personales. Sitio: https://lastajneuxronoj.github.io/

El repositorio contiene las fuentes editoriales en Markdown, los metadatos y el generador que transforma esos archivos en HTML. No utiliza Jekyll: la construcción se realiza con scripts propios de Node.js.

## Flujo general

1. Los artículos y páginas se mantienen en `posts/`.
2. Los metadatos y traducciones se mantienen en `json/`.
3. `npm run build` genera páginas y recursos derivados.
4. Los cambios se versionan con Git y se publican mediante la configuración de GitHub Pages.

Los HTML de `blog/` son resultados generados, no la fuente editorial principal.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `posts/` | Artículos, páginas y proyectos en Markdown |
| `json/` | Catálogos editoriales, páginas, traducciones y datos de interfaz |
| `scripts/` | Generador Node.js y utilidades |
| `templates/` | Plantillas HTML |
| `components/` | Fragmentos compartidos de interfaz |
| `css/`, `js/` | Estilos y scripts del sitio |
| `blog/` | HTML generado |
| `covers/`, `images/`, `svg/`, `fonts/` | Recursos estáticos |
| `search/` | Índices de búsqueda generados |
| `analytics/` | Dashboard y análisis R/Shiny |
| `data/` | Datos usados en análisis |
| `push-worker/` | Worker de Cloudflare para notificaciones |
| `docs/` | Documentación |

## Requisitos y comandos

Instala Node.js/npm y, desde la raíz, ejecuta:

```bash
npm install
npm run build       # Generar el sitio
npm test            # Pruebas del sistema de citas APA
npm run sitemap     # Regenerar sitemap.xml
npm run stats       # Estadísticas editoriales
npm run newsletter  # Newsletter más reciente
npm run dashboard  # Aplicación R/Shiny
```

## Documentación

- [Flujo editorial y publicación](docs/flujo-de-trabajo.md)
- [Arquitectura del sitio](docs/arquitectura.md)
- [Dashboard de estadísticas](docs/estadisticas.md)
- [Citas APA en el margen](docs/citas-apa.md)

No guardes tokens, claves privadas ni credenciales en el repositorio. Algunos procesos de analítica y servicios externos requieren configuración local.
