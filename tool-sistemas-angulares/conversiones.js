export const Sistemas = {
  SEXAGESIMAL: "sexagesimal",
  CENTESIMAL: "centesimal",
  RADIANES: "radianes",
  PI_RADIANES: "pi_radianes",
  HORARIO: "horario"
};

/* Los ángulos siempre viajan en grados sexagesimales [0, 360).
   Este módulo convierte, redondea al "imán" y da formato. */

// Evita la deriva de punto flotante (89.99999999 → 90)
function limpiar(x) {
  return Math.round(x * 1e9) / 1e9;
}

export function normalizar(g) {
  const n = limpiar(((g % 360) + 360) % 360);
  return n >= 360 ? 0 : n;
}

export function convertir(grados, sistema) {

  switch (sistema) {

    case Sistemas.CENTESIMAL:
      return grados * 400 / 360;

    case Sistemas.RADIANES:
      return grados * Math.PI / 180;

    case Sistemas.PI_RADIANES:
      return grados / 180;

    case Sistemas.HORARIO:
      return grados * 24 / 360;

    default:
      return grados;
  }
}

export function descomponerHoras(horas) {

  let totalSegundos = Math.round(horas * 3600);

  const h = Math.floor(totalSegundos / 3600);
  totalSegundos %= 3600;

  const m = Math.floor(totalSegundos / 60);
  const s = totalSegundos % 60;

  return { horas: h, minutos: m, segundos: s };
}

export function dosDigitos(n) {
  return String(n).padStart(2, "0");
}

export function formatearPi(proporcion) {
  return proporcion.toFixed(3) + "π";
}

export function formatear(grados, sistema) {

  const valor = convertir(grados, sistema);

  switch (sistema) {

    case Sistemas.RADIANES:
      return valor.toFixed(3) + " rad";

    case Sistemas.PI_RADIANES:
      return formatearPi(valor);

    case Sistemas.CENTESIMAL:
      return valor.toFixed(1) + "g";

    case Sistemas.HORARIO: {
      const t = descomponerHoras(valor);
      return `${dosDigitos(t.horas)}:${dosDigitos(t.minutos)}:${dosDigitos(t.segundos)}`;
    }

    default:
      return valor.toFixed(1) + "°";
  }
}

// Rótulos de los cuatro cuadrantes (0°, 90°, 180°, 270°) en cada sistema
const MARCAS = {
  sexagesimal: ["0°", "90°", "180°", "270°"],
  centesimal: ["0g", "100g", "200g", "300g"],
  horario: ["0h", "6h", "12h", "18h"],
  pi_radianes: ["0", "π/2", "π", "3π/2"],
  radianes: ["0", "1.57", "3.14", "4.71"]
};

export function marcas(sistema) {
  return MARCAS[sistema] ?? MARCAS.sexagesimal;
}

export function snap(grados, sistema, paso = 1) {

  let incremento;

  switch (sistema) {

    case Sistemas.CENTESIMAL:
      // paso expresado en grados centesimales (400g = 360°)
      incremento = paso * 360 / 400;
      break;

    case Sistemas.RADIANES:
      // paso expresado en radianes
      incremento = paso * 180 / Math.PI;
      break;

    case Sistemas.PI_RADIANES:
      // paso expresado en múltiplos de π
      incremento = paso * 180;
      break;

    case Sistemas.HORARIO:
      // paso expresado en horas
      incremento = paso * 360 / 24;
      break;

    default:
      incremento = paso;
  }

  const resultado = Math.round(normalizar(grados) / incremento) * incremento;

  // Cerramos la circunferencia
  return normalizar(resultado);
}