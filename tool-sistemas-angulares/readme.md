# Sistemas angulares

Herramienta interactiva para comparar cuatro formas de medir la misma vuelta: **sexagesimal**, **centesimal**, **horario** y **radianes**.

Cada sistema tiene su propio círculo con dos puntos arrastrables:

- **A** (rojo): gira todo el ángulo.
- **B** (verde): abre o cierra el ángulo.

Los puntos saltan de a pasos fijos para que los valores sean limpios. Cada tarjeta muestra el ángulo entre A y B, la posición de A y B, y qué porcentaje de la vuelta representa.

## Tabla de conversión

Busca el sistema de origen en la fila y el de destino en la columna; multiplica el valor por el número del cruce.

|      **De / A**     | **Sexagesimal (°)** | **Centesimal (g)** | **Horario (h)** | **Radianes (rad)** |
| :-----------------: | :-----------------: | :----------------: | :-------------: | :----------------: |
| **Sexagesimal (°)** |          1          |        10/9        |       1/15      |      (1/180)·π     |
|  **Centesimal (g)** |         9/10        |          1         |       3/50      |      (1/200)·π     |
|   **Horario (h)**   |          15         |        50/3        |        1        |      (1/12)·π      |
|  **Radianes (rad)** |        180/π        |        200/π       |       12/π      |          1         |

Ejemplos: 90° × 10/9 = 100g, y 6 h × π/12 = π/2 rad.

## Estructura

| Archivo | Función |
| :-- | :-- |
| `index.html` | Página y textos explicativos |
| `styles.css` | Estilos (modo claro y oscuro automático) |
| `app.js` | Configuración de los cuatro círculos y armado de las tarjetas |
| `circulo.js` | Dibujo y arrastre de cada círculo |
| `conversiones.js` | Conversión, redondeo a pasos y formato de cada sistema |
| `favicon.png` | Ícono de la pestaña |

Los módulos ES (`type="module"`) no funcionan abriendo `index.html` con doble clic. Hace falta un servidor local o GitHub Pages.

## Créditos

- Favicon: [Magnific](https://www.flaticon.es/autores/magnific) en [Flaticon](https://www.flaticon.es/).