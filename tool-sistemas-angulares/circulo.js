import {
  Sistemas,
  formatear,
  marcas,
  normalizar,
  snap
} from "./conversiones.js";

const NS = "http://www.w3.org/2000/svg";

// Medidas en unidades del viewBox (el SVG escala solo)
const R = 100;          // radio del círculo
const R_ARCO = 38;      // radio del sector que marca el ángulo
const R_MARCAS = 68;    // distancia de los rótulos de cuadrante
const R_PUNTO = 10;     // punto visible
const R_HALO = 19;      // aro tenue que sugiere dónde tocar
const R_TOQUE = 30;     // zona real de agarre (cómoda para un dedo)

export const VIEWBOX = 116;

export class Circulo {

  constructor(
    svg,
    {
      sistema = Sistemas.SEXAGESIMAL,
      pasoA = 1,
      pasoB = 1,
      salida = {}
    }
  ) {

    this.svg = svg;
    this.sistema = sistema;
    this.pasoA = pasoA;
    this.pasoB = pasoB;
    this.salida = salida;

    // Los ángulos siempre se guardan en grados sexagesimales
    this.anguloA = 0;
    this.anguloB = 90;

    this.arrastrando = null;

    this.crearElementos();
    this.registrarEventos();
    this.actualizar();
  }

  /*==========================================
      Utilidades
  ==========================================*/

  // Punto del mundo (y hacia arriba) → coordenadas del SVG (y hacia abajo)
  punto(grados, radio = R) {
    const r = grados * Math.PI / 180;

    return {
      x: radio * Math.cos(r),
      y: -radio * Math.sin(r)
    };
  }

  crear(nombre, atributos = {}) {
    const el = document.createElementNS(NS, nombre);

    for (const [k, v] of Object.entries(atributos)) {
      el.setAttribute(k, v);
    }

    return el;
  }

  /*==========================================
      SVG
  ==========================================*/

  crearElementos() {

    const guias = this.crear("g", { class: "guias" });

    for (let a = 0; a < 360; a += 45) {
      const p = this.punto(a);

      guias.appendChild(this.crear("line", {
        class: "guia",
        x1: 0, y1: 0, x2: p.x, y2: p.y
      }));
    }

    this.sector = this.crear("path", { class: "sector" });
    this.arco = this.crear("path", { class: "arco" });

    this.radioA = this.crear("line", { class: "radio radio-a", x1: 0, y1: 0 });
    this.radioB = this.crear("line", { class: "radio radio-b", x1: 0, y1: 0 });

    this.mangoA = this.crearMango("A");
    this.mangoB = this.crearMango("B");

    const anillo = this.crear("circle", { class: "anillo", cx: 0, cy: 0, r: R });

    this.svg.append(anillo, guias, this.sector, this.arco);

    // Rótulos de cuadrante, en la unidad de cada sistema
    marcas(this.sistema).forEach((texto, i) => {
      const p = this.punto(i * 90, R_MARCAS);

      const t = this.crear("text", { class: "marca", x: p.x, y: p.y });
      t.textContent = texto;

      this.svg.appendChild(t);
    });

    // B va último para quedar arriba si los puntos se superponen
    this.svg.append(this.radioA, this.radioB, this.mangoA, this.mangoB);
  }

  crearMango(letra) {

    const g = this.crear("g", { class: `mango mango-${letra.toLowerCase()}` });

    const halo = this.crear("circle", { class: "halo", r: R_HALO });
    const punto = this.crear("circle", { class: "punto", r: R_PUNTO });

    const texto = this.crear("text", { class: "letra" });
    texto.textContent = letra;

    g.append(halo, punto, texto);

    return g;
  }

  /*==========================================
      Dibujo
  ==========================================*/

  colocar(mango, grados) {
    const p = this.punto(grados);
    mango.setAttribute("transform", `translate(${p.x} ${p.y})`);
  }

  dibujarRadio(linea, grados) {
    const p = this.punto(grados);

    linea.setAttribute("x2", p.x);
    linea.setAttribute("y2", p.y);
  }

  dibujarSector(dif) {

    const p1 = this.punto(this.anguloA, R_ARCO);
    const p2 = this.punto(this.anguloB, R_ARCO);

    const grande = dif > 180 ? 1 : 0;

    const arco = `A ${R_ARCO} ${R_ARCO} 0 ${grande} 0 ${p2.x} ${p2.y}`;

    this.arco.setAttribute("d", `M ${p1.x} ${p1.y} ${arco}`);
    this.sector.setAttribute("d", `M 0 0 L ${p1.x} ${p1.y} ${arco} Z`);
  }

  actualizar() {

    const dif = normalizar(this.anguloB - this.anguloA);

    this.colocar(this.mangoA, this.anguloA);
    this.colocar(this.mangoB, this.anguloB);

    this.dibujarRadio(this.radioA, this.anguloA);
    this.dibujarRadio(this.radioB, this.anguloB);

    this.dibujarSector(dif);

    const textoDif = formatear(dif, this.sistema);
    const { dif: elDif, a, b, frac } = this.salida;

    if (elDif) elDif.textContent = textoDif;
    if (a) a.textContent = formatear(this.anguloA, this.sistema);
    if (b) b.textContent = formatear(this.anguloB, this.sistema);
    if (frac) frac.textContent = `${(dif / 360 * 100).toFixed(1)} % de la vuelta`;

    this.svg.setAttribute(
      "aria-label",
      `Ángulo de ${textoDif} entre A y B`
    );
  }

  /*==========================================
      Eventos
  ==========================================*/

  // Posición del puntero en el sistema de coordenadas del círculo
  puntero(e) {
    const pt = this.svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;

    const p = pt.matrixTransform(this.svg.getScreenCTM().inverse());

    return { x: p.x, y: p.y };
  }

  // Elige el punto más cercano al toque, si cae dentro de la zona de agarre
  elegirPunto(p) {

    const A = this.punto(this.anguloA);
    const B = this.punto(this.anguloB);

    const dA = Math.hypot(p.x - A.x, p.y - A.y);
    const dB = Math.hypot(p.x - B.x, p.y - B.y);

    if (Math.min(dA, dB) > R_TOQUE)
      return null;

    // Si empatan (superpuestos) gana B, que es el que abre el ángulo
    return dA < dB ? "A" : "B";
  }

  registrarEventos() {

    this.svg.addEventListener("pointerdown", (e) => {

      const elegido = this.elegirPunto(this.puntero(e));

      if (!elegido)
        return;

      e.preventDefault();

      this.arrastrando = elegido;
      this.svg.setPointerCapture(e.pointerId);

      this.svg.classList.add("arrastrando");
      this.mangoA.classList.toggle("activo", elegido === "A");
      this.mangoB.classList.toggle("activo", elegido === "B");
    });

    const soltar = () => {
      this.arrastrando = null;

      this.svg.classList.remove("arrastrando");
      this.mangoA.classList.remove("activo");
      this.mangoB.classList.remove("activo");
    };

    this.svg.addEventListener("pointerup", soltar);
    this.svg.addEventListener("pointercancel", soltar);

    this.svg.addEventListener("pointermove", (e) => {

      if (!this.arrastrando)
        return;

      const p = this.puntero(e);

      // Ángulo del puntero (el eje y del SVG apunta hacia abajo)
      const angulo = normalizar(
        Math.atan2(-p.y, p.x) * 180 / Math.PI
      );

      if (this.arrastrando === "A") {

        // Se mueve A y B lo acompaña conservando la abertura
        const difActual = normalizar(this.anguloB - this.anguloA);

        this.anguloA = snap(angulo, this.sistema, this.pasoA);
        this.anguloB = normalizar(this.anguloA + difActual);

      } else {

        // Se mueve B y cambia la abertura
        const dif = snap(angulo - this.anguloA, this.sistema, this.pasoB);

        this.anguloB = normalizar(this.anguloA + dif);
      }

      this.actualizar();
    });
  }
}