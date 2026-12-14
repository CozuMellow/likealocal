# Cozumel Like a Local · CozuMellow (app web)

La guía **Cozumel Like a Local** como app instalable desde el navegador:
**https://cozumellow.github.io/likealocal/**

- Android (Chrome): abre el link y toca **📲 Instalar app** (o menú ⋮ → *Instalar app*).
- iPhone (Safari): Compartir → *Agregar a inicio*.

<img src="qr-likealocal.png" alt="QR de la app" width="220">

Funciona sin internet después de abrirla una vez y se actualiza sola cuando se publica una guía nueva.

| Archivo | Para qué |
|---|---|
| `index.html` | La guía (no editar a mano: se publica desde el repositorio privado con `herramientas/publicar_guia.py`). |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Nombre e ícono de la app. |
| `sw.js` | Permite instalarla y abrirla sin internet (red primero; si no hay, la última copia guardada). |

Las alarmas ⏰ solo existen en la app de Android (APK); en la versión web ese botón no aparece.
