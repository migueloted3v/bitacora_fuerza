 Bitácora de Fuerza

Aplicación web para seguir rutinas de gimnasio, registrar cargas y llevar el control de la progresión. Funciona sin conexión, se instala en el celular y no depende de ningún servidor.

Nació de un archivo de conversaciones de WhatsApp: dos años de rutinas escritas por un entrenador personal, que quedaron enterradas en el historial del chat. La app las estructura, las vuelve consultables desde el gimnasio y agrega el registro de cargas que faltaba.

---

## El método que codifica

Las rutinas no siguen el esquema clásico de series rectas. La estructura es consistente en las 15 sesiones incluidas:

- **Biseries, triseries y circuitos** de 4 o 5 vueltas. Los ejercicios de un bloque se encadenan sin descanso; el descanso viene al cerrar la vuelta.
- **Tempo explícito** en casi todos los movimientos: *aguantando 2 seg*, *bajando lento*, *fluidas*. El estímulo viene del tiempo bajo tensión, no de la carga máxima.
- **Pirámides descendentes** del tipo `20/18/16/14`: bajan las repeticiones porque sube el peso en cada vuelta.
- **Series 21's**: 7 repeticiones con pausa, 7 con bajada lenta, 7 completas.
- **Drop sets implícitos**: *máximo peso 10 reps, bajamos peso, 15 aguantando 2 seg*.
- **Finishers de alta densidad**: 150 repeticiones acumuladas con 30 segundos de descanso.

La app respeta esta lógica en lugar de reemplazarla por una plantilla genérica.

---

## Qué hace

**Sesión del día.** Cada bloque se muestra agrupado con una barra lateral que indica visualmente que sus ejercicios van encadenados. Cada ejercicio trae el aparato concreto ("máquina pec deck, asiento a la altura en que los codos queden a media altura del pecho"), el tempo y una nota de ejecución.

**Siluetas musculares.** Vista frontal y posterior en SVG, con el músculo primario resaltado y el secundario en tono apagado. Aparecen tanto para la sesión completa como para cada ejercicio.

**Registro por serie.** Peso, repeticiones logradas y esfuerzo percibido en cada vuelta. Los botones *Lo hice* y *No pude* arrastran automáticamente los ejercicios pendientes a la siguiente sesión.

**La vez pasada.** Cada ejercicio muestra el peso y las repeticiones de la última sesión, que también aparecen como guía en las casillas. El botón *Usar lo mismo* las copia de un toque.

**Sugerencia de carga.** Si la vez pasada cumpliste las repeticiones meta y marcaste el esfuerzo como *Fácil* o *Bien*, la app propone subir 2.5 kg por serie y el botón *Usar +2.5 kg* lo rellena.

**Progresión.** Volumen total en toneladas por sesión, gráfica de las últimas doce y mejores pesos por ejercicio. Al tocar un ejercicio se abre la línea de su mejor peso en el tiempo.

**Cronómetro de descanso.** Botón flotante de 30, 60 y 90 segundos, pensado para los descansos entre vueltas y para los finishers. Cuenta contra la hora de término, así que no se atrasa si bloqueas el celular, y avisa con un pitido (y vibración en Android).

**Pantalla encendida.** Mientras estás en la pestaña Sesión, la app le pide al celular que no apague la pantalla (iOS reciente y Android).

**Nutrición.** Macros calculados con Mifflin-St Jeor según sexo, edad, peso y estatura, con tres objetivos (recomposición, mantenimiento, volumen) y un día de comidas de ejemplo.

**Dos perfiles.** Planes, historiales y datos corporales completamente separados, con identidad de color propia.

---

## Contenido

| Perfil | Sesiones | Rotación |
|---|---|---|
| Miguel | 10 | Pecho/bíceps, espalda/tríceps y su variante, pierna en tres versiones, hombro, espalda/hombro, brazo completo |
| Ana | 5 | Pecho/bíceps, espalda/brazo, pierna en dos versiones, hombro/brazo/pecho |

Catálogo de **65 ejercicios**, cada uno con aparato, músculos primarios y secundarios, y nota de técnica.

---

## Instalación

### Publicar en GitHub Pages

1. Sube estos archivos a la raíz de un repositorio. No los metas en subcarpetas: las rutas son relativas.
2. **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En un par de minutos queda disponible en `https://usuario.github.io/repositorio/`.

Para que quede sin subcarpeta, nombra el repositorio `usuario.github.io`.

### Instalar en el celular

**iPhone.** Abrir en Safari (tiene que ser Safari), botón Compartir, *Agregar a pantalla de inicio*.

**Android.** Abrir en Chrome, menú de tres puntos, *Instalar aplicación*.

Una vez instalada abre a pantalla completa y funciona aunque no haya señal, que es la condición normal dentro de un gimnasio.

---

## Estructura

```
.
├── index.html                 App completa: datos, lógica y estilos en un solo archivo
├── sw.js                      Service worker (caché para uso sin conexión)
├── manifest.webmanifest       Metadatos de instalación
├── icon-192.png
├── icon-512.png
├── icon-maskable-512.png
└── README.md
```

Sin build, sin dependencias, sin `node_modules`. HTML, CSS y JavaScript en un archivo de unos 50 KB. La única petición externa es la tipografía de Google Fonts, que el service worker cachea en la primera visita.

---

## Editar las rutinas

Todo el contenido vive en `index.html`, en dos estructuras.

**Catálogo de ejercicios** (objeto `EX`):

```js
peck_fly: {
  n:  "Peck fly (aperturas en máquina)",
  eq: "Máquina pec deck. Asiento a la altura en que los codos queden a media altura del pecho",
  m:  ["pecho"],            // músculos primarios, resaltados en la silueta
  s:  ["hombro_ant"],       // secundarios
  t:  "Controla el regreso, no sueltes de golpe."
}
```

**Planes** (arreglos `PLAN_M` y `PLAN_A`). La función `P(id, reps, tempo)` define un ejercicio dentro de un bloque:

```js
{ id:"m1", dia:"Pecho y bíceps", sem:"A", bloques:[
  { tipo:"Triserie", vueltas:4, ex:[
      P("peck_fly", [20,18,16,14], "Mitad de las reps aguantando, mitad fluidas"),
      P("press_incl_manc", [15,15,15,15], "Controla la bajada"),
      P("press_articulado", [15,15,15,15], "")
  ]}
]}
```

El arreglo de `reps` debe tener tantos elementos como `vueltas`. Los tipos `Calentamiento` y `Finisher` son la excepción: se renderizan con una sola fila de captura.

Músculos válidos para las siluetas: `pecho`, `hombro_ant`, `hombro_lat`, `hombro_post`, `biceps`, `triceps`, `antebrazo`, `abdomen`, `trapecio`, `dorsal`, `lumbar`, `gluteo`, `cuadriceps`, `femoral`, `aductor`, `pantorrilla`.

---

## Datos y privacidad

No hay backend, no hay cuentas, no hay analítica. Todo se guarda en el `localStorage` del navegador, bajo claves con prefijo `bf2:<perfil>:`. Consecuencias prácticas:

- Los datos no salen del dispositivo.
- Abrir la app en otro celular la muestra en blanco.
- Borrar los datos del navegador o desinstalar la app borra el historial.

En la pestaña Plan, **Guardar respaldo** genera un `.json` con todo lo que guarda la app (los dos perfiles y sus datos corporales). En el iPhone abre el menú de compartir para mandarlo a Archivos, iCloud o WhatsApp. **Restaurar un respaldo** carga ese archivo y reemplaza los datos actuales; también acepta los respaldos del formato anterior, de un solo perfil. Si el celular no puede guardar algo, la app avisa con un mensaje arriba.

---

## Actualizar

Al cambiar `index.html`, incrementa la versión en `sw.js`:

```js
const VERSION = "v4";   // antes "v3"
```

Sin ese cambio, los dispositivos que ya tienen la app instalada siguen sirviendo la copia en caché y el cambio parece no haberse subido.

---

## Pendientes

- Sustituciones cuando el aparato está ocupado

---

## Aviso

Las rutinas provienen de un entrenador personal y están adaptadas a dos personas concretas. La información nutricional se apoya en la literatura general sobre entrenamiento de fuerza y no sustituye la valoración de un profesional. Antes de empezar un programa de entrenamiento o un cambio sostenido de alimentación, conviene una revisión médica.
