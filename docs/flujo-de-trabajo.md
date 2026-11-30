# Flujo de trabajo editorial y publicación

Esta guía describe cómo editar contenido, generar el sitio y preparar los cambios para publicación.

## Preparar el entorno

Trabaja desde la raíz del repositorio:

```bash
npm install
git switch main
git pull
git switch -c contenido/nombre-del-cambio
```

Usa una rama descriptiva para separar el trabajo en revisión.

## Crear o editar una entrada

Los artículos suelen organizarse por idioma en `posts/`, por ejemplo `posts/eo/NNN_eo.md` y `posts/es/NNN_es.md`. El número debe ser único y corresponder con el registro de `json/posts.json`; comprueba las entradas existentes antes de asignarlo.

El catálogo `json/posts.json` relaciona número, título, fecha, resumen, categoría, idiomas y archivos fuente. Las páginas estáticas se registran en `json/pages.json`; los textos de interfaz y traducciones están en `json/translations.json`. Los metadatos de categorías se encuentran en `json/categories-meta.json`.

Para añadir una traducción:
1. Crea el Markdown del idioma.
2. Registra su ruta e idioma en los metadatos de la entrada.
3. Completa los campos editoriales traducidos.
4. Revisa enlaces entre versiones y salida generada.

No edites directamente los HTML de `blog/` para corregir el contenido: se regeneran.

## Recursos y comprobaciones editoriales

- Revisa el patrón de portadas usado por artículos cercanos en `covers/`.
- Usa las carpetas existentes de imágenes y recursos.
- Verifica enlaces, fórmulas, Mermaid, referencias y bibliografía.
- Para el formato de citas, consulta [Citas APA](citas-apa.md).

## Generar y revisar

```bash
npm run build
npm test
```

El build principal es `scripts/build-posts.js`; también actualiza salidas derivadas. Según la tarea, puedes ejecutar `npm run sitemap`, `npm run stats` o `npm run newsletter`.

Antes de publicar:
- Confirma que el build y las pruebas terminan correctamente.
- Abre la página generada y comprueba escritorio y móvil.
- Revisa idioma, portada, fecha, navegación y enlaces.
- Comprueba `git status` y `git diff`.
- Excluye secretos y archivos locales.

Para probar rutas y funciones PWA, utiliza un servidor HTTP local; abrir HTML directamente puede no reproducir el entorno publicado.

## Git y publicación

```bash
git add posts/ json/ covers/ images/ blog/
git commit -m "Añadir o actualizar entrada"
git push -u origin nombre-de-la-rama
```

Abre un Pull Request hacia `main` y revisa el diff antes de integrarlo. La publicación depende de la configuración de GitHub Pages.

No añadas indiscriminadamente todos los archivos: selecciona los cambios relevantes tras revisar el estado de Git.

## Newsletter y notificaciones

`npm run newsletter` genera el newsletter más reciente; el script también admite `--all` para generar todos.

Las notificaciones se automatizan mediante GitHub Actions y el Worker de Cloudflare de `push-worker/`. Su funcionamiento requiere variables y secretos configurados fuera de los archivos versionados. Nunca publiques esos valores.

## Estadísticas

El dashboard está en `analytics/`. Consulta [Estadísticas](estadisticas.md) para ejecutarlo y actualizar sus datos.
