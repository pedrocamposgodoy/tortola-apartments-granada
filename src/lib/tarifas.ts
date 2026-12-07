/**
 * TARIFAS · edita aquí los precios y las reglas de la página /tarifas.
 * Precio por noche, hasta 4 personas, limpieza final e IVA incluidos.
 * Son precios de apertura (diciembre 2026) y orientativos: finde y festivo
 * siguen pendientes de contrastar con el mercado.
 */

/** Periodo al que se refieren los precios; se muestra en la página. */
export const PERIODO_TARIFAS = "diciembre de 2026";

export type TipoDia = "normal" | "finde" | "festivo";

export type TarifaApartamento = {
  nombre: string;
  m2: number;
  nota: string;
  /** Colores propios de cada apartamento (fondo suave y color fuerte). */
  fondo: string;
  color: string;
  precios: Record<TipoDia, number>;
};

export const TARIFAS: TarifaApartamento[] = [
  {
    nombre: "Perla",
    m2: 37,
    nota: "Luminoso",
    fondo: "#F6EEDF",
    color: "#6B5236",
    precios: { normal: 80, finde: 95, festivo: 115 },
  },
  {
    nombre: "Jade",
    m2: 35,
    nota: "Acogedor · admite mascotas",
    fondo: "#E0F0EE",
    color: "#0F5E63",
    precios: { normal: 75, finde: 90, festivo: 105 },
  },
  {
    nombre: "Coral",
    m2: 43,
    nota: "Amplio · movilidad reducida",
    fondo: "#FCE7E2",
    color: "#A23E2A",
    precios: { normal: 90, finde: 105, festivo: 125 },
  },
];

export const TIPOS_DIA: { clave: TipoDia; titulo: string; detalle: string }[] = [
  { clave: "normal", titulo: "Normal", detalle: "Domingo a jueves" },
  { clave: "finde", titulo: "Finde", detalle: "Viernes y sábado" },
  { clave: "festivo", titulo: "Festivo", detalle: "Noches del 24, 25 y 31 dic" },
];

export const REGLAS_TARIFAS: string[] = [
  "Estancia mínima: 2 noches.",
  "De 4 a 6 noches: 5 € menos por noche. De 7 noches o más: 10 € menos por noche (no se aplica en festivos).",
  "Mascotas: solo en Jade, consulta el suplemento.",
  "Precios de apertura, sujetos a cambios. Te confirmamos el precio final por correo antes de reservar.",
];
