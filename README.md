# Bitácora de Fuerza

App de rutinas de gimnasio para Miguel y Ana, reconstruida a partir de las rutinas del entrenador. Funciona sin conexión y guarda todo en el propio celular.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa: rutinas, catálogo de ejercicios, siluetas, registro y nutrición |
| `manifest.webmanifest` | Permite instalarla como app en la pantalla de inicio |
| `sw.js` | Service worker: guarda la app en el celular para usarla sin señal |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Iconos de la app |

Los cinco archivos van en la raíz del repositorio, al mismo nivel. No los metas en subcarpetas o las rutas relativas se rompen.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo, por ejemplo `bitacora-fuerza`, y súbelo con estos archivos en la raíz.
2. Entra a **Settings → Pages**.
3. En *Source* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. En un par de minutos queda en `https://TU-USUARIO.github.io/bitacora-fuerza/`.

Si prefieres que quede en la raíz de tu usuario sin subcarpeta, nombra el repositorio `TU-USUARIO.github.io`.

## Instalar en el celular

**iPhone:** abre la liga en Safari (tiene que ser Safari, no Chrome), toca Compartir y luego *Agregar a pantalla de inicio*.

**Android:** ábrela en Chrome, menú de tres puntos, *Instalar aplicación* o *Agregar a pantalla principal*.

Una vez instalada abre a pantalla completa, sin barra del navegador, y funciona aunque el gimnasio no tenga señal.

## Dónde se guardan los datos

Todo vive en el `localStorage` del navegador de ese celular: no hay servidor ni cuenta. Implicaciones:

- Los datos de Miguel y los de Ana están separados y son independientes.
- Si abres la app en otro celular, empieza en blanco.
- Si borras los datos del navegador o desinstalas la app, se pierde el historial.

Por eso conviene usar de vez en cuando el botón **Descargar respaldo** de la pestaña Plan, que exporta un `.json` con el historial completo.

## Actualizar la app

Cuando cambies `index.html`, sube también `sw.js` con el número de versión incrementado:

```js
const VERSION = "v2";   // antes v1
```

Sin ese cambio los celulares que ya la tienen instalada seguirán viendo la versión vieja del caché.

## Contenido actual

- **Miguel:** 10 sesiones en rotación (pecho/bíceps, espalda/tríceps y su versión 2, pierna en tres variantes, hombro, espalda/hombro, brazo completo).
- **Ana:** 5 sesiones (pecho/bíceps, espalda/brazo, pierna en dos variantes, hombro/brazo/pecho).
- **Catálogo:** 65 ejercicios con aparato, músculos trabajados y nota de ejecución.

Para agregar o cambiar rutinas se editan los arreglos `PLAN_M` y `PLAN_A` dentro de `index.html`; el catálogo de ejercicios es el objeto `EX` justo arriba.
