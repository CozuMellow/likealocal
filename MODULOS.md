# Cozumel Like a Local · Guía de mantenimiento

La portada está en `index.html`. Sus etiquetas conservan el orden de carga de los scripts clásicos y de las hojas de estilo. Se puede servir el proyecto como sitio estático, sin instalar paquetes.

| Para cambiar | Carpeta o archivo |
|---|---|
| Fichas bilingües, títulos, fotografías, datos de visita y cartografía | `js/datos/` |
| Idioma activo, filtros, tarjetas, contacto, Mi lista y visor | `js/guia/` |
| Lectura de fichas y música | `js/audio/voz.js` y `js/audio/musica.js` |
| Animaciones de portada y pie | `js/escenas/` |
| Herramientas, búsqueda de herramientas, cruceros y trivia | `js/herramientas/` |
| Instalación, versión, compartir, reloj y ventanas | `js/app/` |
| Apariencia | `css/` |
| Miniaturas numeradas y recursos gráficos de la interfaz | `fotos/` e `img/` |
| Instalación y caché | `manifest.webmanifest` y `sw.js` |

## Dependencias

Las fichas usan el texto de la posición 2 como clave de relación con títulos, fotos y marcas guardadas. Al modificarla revisa las referencias y la migración de favoritos. Los scripts de idioma y datos se cargan antes de dibujar las tarjetas. El buscador de herramientas se conecta cuando termina de cargar el menú.

Cada herramienta con panel se crea en su propio archivo y recibe las utilidades que necesita de `js/herramientas/menu.js`. Las respuestas de red comprueban si sigue abierta la herramienta correspondiente antes de actualizar la pantalla. Los mapas comparten GPS y cartografía. Los botones y el orden del menú se definen en la lista TOOLS.

## Publicar una compilación de ensayo

1. Actualiza la compilación en `js/app/version.js`, el valor de version en `sw.js` y los parámetros de versión de los scripts y estilos en `index.html`.
2. Si cambian rutas, revisa el listado de archivos locales de `sw.js`. Las miniaturas se guardan al consultarlas. Los datos de servicios externos y las fotos de alta resolución mantienen sus cachés separadas del programa.
3. Ejecuta `node tests/guia.cjs` y `node tests/sin-senal.cjs` desde la raíz con Node 20 o posterior. Estas pruebas simulan el navegador y la red.
4. Revisa en móvil el buscador, el cambio de idioma, Mi lista, voz, música, herramientas y el arranque sin señal después de completar la primera carga con internet.
