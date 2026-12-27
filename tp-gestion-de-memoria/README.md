# TP Gestión de memoria — Sistemas Operativos

<img src="assets/icon.png" alt="" width="64" align="right">

Sitio web (HTML, CSS y JavaScript, sin dependencias ni instalación) con los enunciados del TP de Gestión de memoria de la materia Sistemas Operativos (UNAHUR) y herramientas interactivas para entender paginación y segmentación.

## Uso

Descargá este repositorio y ejecutá `index.html`.

## Qué incluye

**Tres vistas**

- **Por ejercicio:** una barra de pestañas con los 15 ejercicios. Los ejercicios marcados "NO HACER" (8, 9 y 10) se ven en ámbar.
- **A lo largo:** todos los enunciados en una sola página, con ejercicios plegables ("Desplegar todo" y "Plegar todo").
- **Herramientas:** cuatro herramientas visuales, cada una en su subpestaña.

**Herramientas**

| Herramienta | Qué muestra |
|---|---|
| Anatomía de las direcciones | Dirección lógica (p + d) y física (m + d) divididas en bloques de bits que se arrastran, con la cantidad de páginas o marcos y los tamaños. |
| Traductor de direcciones | Tabla de 4 páginas y memoria de 8 frames. Una línea arrastrable marca la dirección física; la dirección lógica se habilita solo si cae en un frame con página. Las páginas se mueven eligiendo la fila y el frame nuevo. |
| Páginas contra frames | Un proceso que crece hasta 16 páginas contra una memoria de 8 frames, con ubicación al azar y las páginas sin frame en rojo. |
| Traductor de segmentos | Tabla de segmentos con base, límite y permisos; el desplazamiento se mueve sobre cada segmento (ratón, dedo o flechas ↑ ↓, con aceleración al mantener presionada la tecla) hasta el caso borde. |

## Estructura

```
assets/
  icon.png                              Ícono de la aplicación
css/
  base.css                              Colores, diseño general y enunciados
  herramientas.css                      Estilos de las herramientas
js/
  datos/
    ejercicios.js                       Enunciados del TP
  herramientas/
    anatomia.js                         Anatomía de las direcciones
    paginas-frames.js                   Páginas contra frames
    registro.js                         Registro de herramientas y subpestañas
    traductor-direcciones.js            Traductor de direcciones
    traductor-segmentos.js              Traductor de segmentos
  vistas/
    enunciados.js                       Vistas "Por ejercicio" y "A lo largo"
  app.js                                Navegación entre vistas
  utils.js                              Funciones compartidas
index.html                              Página principal
```

Cada herramienta vive en su propio archivo y se registra con `registrarHerramienta({ nombre, html, init })`; para sumar una nueva alcanza con crear su archivo en `js/herramientas/` y agregar su `<script>` en `index.html`.

## Hoja de ruta

### Herramientas: versiones 2

- **Anatomía de las direcciones:** ampliar los rangos (hoy cada bloque llega a 8 bits) y las unidades (hasta GiB y más, y palabras para el ejercicio 14); valores por defecto que ejemplifiquen relaciones entre ejercicios; escenarios aleatorios; varias vistas según los datos que falten (por ejemplo, conocer el tamaño de los marcos, o los bits de desplazamiento, o la cantidad de páginas direccionables).
- **Páginas contra frames:** tamaño de página y cantidad de frames configurables; modo en bytes para mostrar la fragmentación interna (la última página parcialmente llena).
- **Traductor de direcciones:** tamaños configurables; páginas ausentes con fallo de página; dirección ingresada en decimal, hexadecimal o binario; varios procesos sobre una misma memoria; modo de tabla grande (por ejemplo, 2²⁰ entradas) con filas "…".
- **Traductor de segmentos:** tabla de segmentos editable; modo con segmento y desplazamiento en decimal.

### Herramientas nuevas

- **Tabla de páginas:** formato de una entrada (bits del frame, presente, modificada, referenciada, protección, dirección en disco), tamaño de la tabla y cuántas páginas ocupa, paginación multinivel y mapa de bits de memoria libre u ocupada.

### Transversal

- Datos estructurados por ejercicio (tamaño de página, cantidad de frames, bits de dirección) para que las herramientas lean de ahí.
- Abrir los datos de un ejercicio en la herramienta correspondiente, o mostrar una versión mínima de la herramienta dentro de la vista "Por ejercicio".
- Añadir las resoluciones a la página, con un modo práctica que oculte los resultados hasta que el estudiante lo intente.
- Código más abierto hacia abajo: menos instrucciones en una misma línea (inline) y más líneas cortas y legibles.

### Cobertura de ejercicios por herramienta

| Ejercicio | Cubierto por |
|---|---|
| 1 | Anatomía, Traductor de direcciones, Páginas contra frames |
| 3, 4, 13 | Traductor de segmentos (a ampliar con una tabla editable y el modo decimal) |
| 2, 5, 6a, 11D, 12 (1–3), 14, 15 (a–d) | Anatomía, una vez ampliados rangos y unidades |
| 6c, 7, 14 (esquema), 15e | Traductor de direcciones v2 |
| 2b | Páginas contra frames v2 |
| 6b, 11 (A–C), 12 (4–6), 15d | Herramienta nueva: tabla de páginas |

## Créditos

Los enunciados provienen de los ejercicios de la cátedra de Sistemas Operativos de UNAHUR.
