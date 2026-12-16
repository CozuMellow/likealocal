# Imágenes compartidas de ensayo

El catálogo define el original en la guía y su destino local en Tours. Edita la imagen en la ruta indicada por `guia`. Cada aplicación conserva su propia copia para funcionar sin señal. La clave `sn` reutiliza la imagen de `mb` mientras sean iguales. Para separarlas, quita el alias y añade una entrada propia.

Con las dos ramas de ensayo en carpetas hermanas, ejecuta desde la guía con Node 20 o posterior

```sh
node scripts/sincronizar-graficos.cjs . ../cozumel-route --aplicar
node scripts/sincronizar-graficos.cjs . ../cozumel-route
```

El segundo comando comprueba sin escribir y falla si hay diferencias. El primero reemplaza las copias locales, genera ambos archivos js/datos/graficos.js y actualiza la revisión de las cachés según el contenido. Si añades una ruta, inclúyela también en la lista de descarga sin conexión de cada aplicación y usa su clave en la vista correspondiente.

Antes de publicar, repite la comprobación con las dos carpetas dist de ensayo como argumentos. Revisa los cambios y publica ambas compilaciones. Editar un original por sí solo no actualiza las instalaciones. Mantén las fotos personalizadas de los usuarios fuera del catálogo.
