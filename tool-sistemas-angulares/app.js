import { Circulo, VIEWBOX } from "./circulo.js";
import { Sistemas } from "./conversiones.js";

// Mismo orden que la tabla de equivalencias
const configuraciones = [
  {
    sistema: Sistemas.SEXAGESIMAL,
    nombre: "Sexagesimal",
    unidad: "grados (°)",
    vuelta: "360°",
    recto: "90°",
    pasoA: 1,
    pasoB: 45
  }, {
    sistema: Sistemas.CENTESIMAL,
    nombre: "Centesimal",
    unidad: "grados (g)",
    vuelta: "400g",
    recto: "100g",
    pasoA: 1,
    pasoB: 50
  }, {
    sistema: Sistemas.HORARIO,
    nombre: "Horario",
    unidad: "horas (h)",
    vuelta: "24 h",
    recto: "6 h",
    pasoA: 1 / 3600,
    pasoB: 1 / 15
  }, {
    sistema: Sistemas.PI_RADIANES,
    nombre: "Radianes",
    unidad: "múltiplos de π",
    vuelta: "2π",
    recto: "π/2",
    pasoA: 0.01,
    pasoB: 0.25
  }
];

const contenedor = document.getElementById("circulos");

function crearTarjeta(c) {

  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta";

  tarjeta.innerHTML = `
    <header class="tarjeta-cab">
      <h3>${c.nombre}</h3>
      <span class="unidad">${c.unidad}</span>
    </header>

    <svg class="dial"
         viewBox="${-VIEWBOX} ${-VIEWBOX} ${VIEWBOX * 2} ${VIEWBOX * 2}"
         role="img"></svg>

    <div class="info">
      <p class="dif" data-dif></p>
      <p class="pos">
        <span><i class="pt a"></i>A <b data-a></b></span>
        <span><i class="pt b"></i>B <b data-b></b></span>
      </p>
      <p class="frac" data-frac></p>
      <p class="ref">Vuelta: ${c.vuelta}<br>Recto: ${c.recto}</p>
    </div>
  `;

  contenedor.appendChild(tarjeta);

  return {
    svg: tarjeta.querySelector("svg"),
    salida: {
      dif: tarjeta.querySelector("[data-dif]"),
      a: tarjeta.querySelector("[data-a]"),
      b: tarjeta.querySelector("[data-b]"),
      frac: tarjeta.querySelector("[data-frac]")
    }
  };
}

const circulos = configuraciones.map((config) => {

  const { svg, salida } = crearTarjeta(config);

  return new Circulo(svg, {
    sistema: config.sistema,
    pasoA: config.pasoA,
    pasoB: config.pasoB,
    salida
  });
});