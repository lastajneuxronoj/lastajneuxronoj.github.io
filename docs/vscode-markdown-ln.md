# Resaltado Markdown LN en VS Code

La extensión local `tools/markdown-ln-vscode-extension` añade resaltado a la sintaxis editorial de Lastaj Neŭronoj sin sustituir Markdown: encabezados, enlaces, imágenes, tablas y énfasis siguen usando la gramática integrada de VS Code.

Reconoce la sintaxis editorial que se muestra en `posts/Prueba.md` y conserva el resaltado nativo de Markdown. Incluye:

- Referencias y atributos de figuras, tablas, ecuaciones, bloques de código y multimedia: `#fig:`, `#tbl:`, `#eq:`, `#code:`, `#media:` y `title`.
- Referencias en línea: `@fig:`, `@tbl:`, `@eq:` y `@code:`.
- Citas y bibliografía: `[texto de cita](#cite:...)`, `[](#cite:...)` y `[bib:...]`.
- Bloques `:::mermaid`, `:::media`, `:::note`, `:::warning`, `:::definition`, `:::tip`, `:::example` y `:::tokipona`, incluidos sus cierres `:::`.
- Toki pona en línea: `{{tp: ...}}`.

Ejemplos:

```markdown
![Imagen de ejemplo](https://example.com/linux.png){#fig:Linux title = "Linux"}

{#tbl:ejemplo2 title="Tabla de ejemplo 2"}

{#media:haSido title="Ha Sido - Los Blenders"}

:::tokipona
mi kama sona e toki pona.
:::

:::media Plurmedio
🎙️ Vi povas aŭskulti ĉi tiun blogaĵon kiel [podkastaĵon]().
:::

{{tp: jan pona mi li kama.}}

[](#cite:xu-garcia-2008)

[Xu & Garcia, 2008](#cite:xu-garcia-2008)
```

Los identificadores pueden usar caracteres Unicode, guiones bajos, guiones y espacios, como los que ya aparecen en los posts del repositorio.

## Probar la extensión

1. Abre `tools/markdown-ln-vscode-extension` como carpeta en VS Code.
2. Pulsa `F5`. VS Code abrirá una ventana **Extension Development Host**.
3. En esa ventana abre cualquier archivo `.md` de `posts/`. El selector de lenguaje debe seguir indicando **Markdown**.
4. Si ya había un archivo Markdown abierto, ejecuta `Developer: Reload Window` desde la paleta de comandos (`Ctrl+Shift+P`).

## Instalarla localmente

Desde la carpeta de la extensión, genera un paquete instalable:

```powershell
npx @vscode/vsce package
```

Se generará `markdown-ln-0.1.0.vsix`. Instálalo desde VS Code con `Extensions: Install from VSIX...`, o desde la terminal:

```powershell
code --install-extension .\markdown-ln-0.1.0.vsix
```

Recarga VS Code después de instalarla. Para eliminarla, ve a Extensiones, busca **Markdown LN** y elige **Uninstall**.

## Colores opcionales

La extensión usa los scopes que entiende tu tema actual. Si quieres elegir colores concretos, añade lo siguiente a `settings.json`:

```json
"editor.tokenColorCustomizations": {
  "textMateRules": [
    {
      "scope": "entity.name.tag.figure.lastaj-neuronoj.markdown",
      "settings": { "foreground": "#2AA198" }
    },
    {
      "scope": "entity.name.tag.table.lastaj-neuronoj.markdown",
      "settings": { "foreground": "#B48ECA" }
    },
    {
      "scope": "entity.name.tag.media.lastaj-neuronoj.markdown",
      "settings": { "foreground": "#E67E22" }
    },
    {
      "scope": "entity.name.tag.equation.lastaj-neuronoj.markdown",
      "settings": { "foreground": "#6C9EFF" }
    },
    {
      "scope": "entity.name.tag.code.lastaj-neuronoj.markdown",
      "settings": { "foreground": "#D16D9E" }
    },
    {
      "scope": "entity.other.attribute-name.title.lastaj-neuronoj.markdown",
      "settings": { "foreground": "#D4AC0D" }
    },
    {
      "scope": "entity.name.tag.citation.lastaj-neuronoj.markdown, entity.name.reference.citation.lastaj-neuronoj.markdown, entity.name.reference.bibliography.lastaj-neuronoj.markdown",
      "settings": { "foreground": "#569CD6" }
    },
    {
      "scope": "markup.underline.link.citation.lastaj-neuronoj.markdown",
      "settings": { "foreground": "#569CD6", "fontStyle": "underline" }
    },
    {
      "scope": "support.type.mermaid.lastaj-neuronoj.markdown",
      "settings": { "foreground": "#4EC9B0", "fontStyle": "bold" }
    },
    {
      "scope": "keyword.other.admonition.lastaj-neuronoj.markdown",
      "settings": { "foreground": "#C586C0", "fontStyle": "bold" }
    },
    {
      "scope": "support.type.tokipona.lastaj-neuronoj.markdown, string.unquoted.tokipona.lastaj-neuronoj.markdown",
      "settings": { "foreground": "#73C991" }
    }
  ]
}
```

Para comprobar el scope de cualquier fragmento, coloca el cursor sobre él y ejecuta `Developer: Inspect Editor Tokens and Scopes`.
