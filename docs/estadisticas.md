# Dashboard de estadísticas

El dashboard es una aplicación R/Shiny separada del generador web y se encuentra en `analytics/`.

## Ejecutar

Desde la raíz del repositorio:

```bash
npm run dashboard
```

El comando lanza `shiny::runApp('analytics', launch.browser=TRUE)` mediante Rscript. Necesitas R instalado y las bibliotecas requeridas por la aplicación.

## Organización

- `analytics/app.R`: interfaz y orquestación.
- `analytics/config.R`: configuración compartida.
- `analytics/combined_data.R`: preparación de datos combinados.
- `analytics/wordpress_*.R`: procesamiento de datos históricos de WordPress.
- `analytics/goatcounter*.R`: importación y análisis de GoatCounter.
- `analytics/modules/`: vistas del dashboard.
- `analytics/www/dashboard.css`: estilos.
- `analytics/www/dashboard.js`: JavaScript centralizado.

Al modificar la interfaz, conserva la separación por módulos y mantén el JavaScript en el archivo externo `analytics/www/dashboard.js`.

## Datos de tráfico

Los datos históricos de WordPress están en `data/wordpress/`. Las exportaciones de GoatCounter se guardan en `data/goatcounter/` y pueden estar excluidas de Git.

Para descargar una exportación, configura localmente `GOATCOUNTER_TOKEN` y `GOATCOUNTER_SITE_CODE`, y ejecuta:

```bash
npm run fetch:goatcounter
```

El script requiere credenciales válidas. No publiques el token ni exportaciones que deban mantenerse privadas.

## Corte de fuentes

Para las estadísticas combinadas, WordPress se contabiliza hasta julio de 2026 inclusive y GoatCounter desde el 1 de agosto de 2026. Se excluye el 31 de julio de GoatCounter para evitar duplicar el período de transición.

Antes de cambiar esta regla, revisa `analytics/combined_data.R` y los módulos que consumen los datos. Los filtros deben mantenerse coherentes en todas las vistas.

## Validación

1. Ejecuta `npm run dashboard`.
2. Revisa las pestañas y filtros afectados.
3. Comprueba selección y exclusión de períodos.
4. Confirma que la transición de fuentes no duplica visitas.
5. Evita incluir archivos locales o secretos en el commit.
