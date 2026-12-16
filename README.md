# Cozumel Like a Local · PWA

Esta rama contiene la guía web independiente. Edita directamente `index.html` en develop. Conserva `main` para la publicación oficial. El publicador de Android puede sobrescribir el HTML y ya no forma parte de este flujo.

## Ensayo local

Desde la raíz del repositorio, ejecuta `python3 -m http.server 8765 --bind 127.0.0.1` y abre http://127.0.0.1:8765/ en un perfil de prueba. Los enlaces de compartir y el cartel QR apuntan a la guía oficial. Las herramientas pueden hacer solicitudes externas.

## Pruebas

Con Node 18 o posterior ejecuta `node tests/offline.cjs`. Prueba la caché con y sin cartel QR, una descarga de HTML fallida, navegación sin señal, datos y aislamiento de rutas. Comprueba además en el teléfono la primera carga, el cambio de idioma y la reapertura sin red.

La guía solo guarda fotos HD y datos externos después de consultarlos. Las funciones de voz dependen del navegador. Las alarmas nativas pertenecen al proyecto anterior.

## Fotografías

Las 162 fotos de las fichas se cargan bajo demanda. Para guardarlas antes de perder señal, abre el número de versión y pulsa **Guardar fotos sin conexión**. La descarga ocupa hasta 4.4 MB en archivos y puede reanudarse. Las fotos HD son independientes. Si cambias el contenido de una ruta de foto, actualiza la versión de la caché de fotos en index.html y sw.js. Ejecuta también `node tests/photos.cjs`.
