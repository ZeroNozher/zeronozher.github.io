# Simulador de Karnaugh

Herramienta web pedagógica para relacionar tablas de verdad, formas canónicas y mapas de Karnaugh (en tabla y sobre un toroide). No requiere instalación ni dependencias.

## Funciones

- Tabla de verdad de 8 filas (A, B, C) o 16 filas (A, B, C, D), con salida S. Cada modo conserva su función.
- Minitérminos (FDN) y maxitérminos (FCN), con botones `→` / `←` para pasar una fila de un lado al otro.
- Uno o dos mapas de Karnaugh: separados para 1 y 0, o combinados.
- Grupos marcados con colores y expresiones de S simplificadas (se pueden ocultar).
- Toroide interactivo. **Girar** con deslizador (Sliders) o arrastrando (Freestyle). **Rotar** siempre con deslizador: 270° con 16 filas, 180° con 8.
- Escenarios: `1`, `0`, AND, OR, XOR, NAND, NOR y XNOR.
- Se puede cambiar S desde la tabla, los términos, los mapas o el toroide.
- Distribución adaptable a pantallas grandes, medianas y chicas.

## Convenciones

- A es el bit más significativo.
- El número de fila es el valor decimal de ABC o ABCD.
- Columnas y filas de los mapas en código Gray (00, 01, 11, 10).
- La barra superior indica negación.
- XOR vale 1 con una cantidad impar de unos; XNOR, con una cantidad par (incluido cero).

## Criterio de agrupamiento

- Grupos rectangulares de 1, 2, 4, 8 o 16 casillas (hasta 8 con tres variables).
- Los bordes opuestos son adyacentes.
- Menor cantidad de grupos y, ante un empate, menor cantidad de literales.
- Los grupos pueden superponerse.
- Si hay varias soluciones mínimas, se muestra una sola.
- Los 1 dan una suma de productos; los 0, un producto de sumas.

## Estructura

```
index.html              Estructura de la página
assets/favicon.svg      Ícono
css/estilos.css         Colores (claro y oscuro) y componentes
css/distribucion.css    Disposición de paneles y pantallas chicas
js/datos.js             Estado, constantes y compuertas
js/logica.js            Agrupamiento y expresiones
js/vistas.js            Tabla, términos, mapas y botones
js/toroide.js           Dibujo del toroide en canvas
js/eventos.js           Clics, arrastre, deslizadores e inicio
```

Los scripts son clásicos (no módulos ES) para que la página funcione al abrirla como archivo. Comparten el ámbito global, así que **el orden de carga en `index.html` importa**.

## Dónde modificar

- Criterio de agrupamiento: `grupos()` en `js/logica.js`.
- Nuevas compuertas: `PUERTAS` en `js/datos.js` y la lista de botones de `render()` en `js/vistas.js`.
- Colores de los grupos: `COL` en `js/datos.js`.

## Limitaciones

- Solo 3 o 4 variables.
- No admite condiciones de no importa (X).
- No permite ingresar una expresión como entrada.
- El estado no se guarda al recargar.
- En pantallas de celular el texto de los términos es muy chico.
