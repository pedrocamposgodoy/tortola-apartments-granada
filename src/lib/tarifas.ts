/**
 * TARIFAS · edita aquí los precios y las reglas de la página /tarifas.
 * Tarifa única para los tres apartamentos, por noche, hasta 4 personas,
 * con limpieza final e IVA incluidos. Son precios de apertura y orientativos:
 * se ajustarán según cómo se llenen los primeros fines de semana.
 * Las fechas clave (Semana Santa, fin de año, puentes) se fijan más adelante.
 */

export type Tramo = {
  clave: "semana" | "finde";
  titulo: string;
  detalle: string;
  precio: number;
  /** Tarjeta destacada (fondo oscuro de marca). */
  destacado: boolean;
};

export const TRAMOS: Tramo[] = [
  { clave: "semana", titulo: "Entre semana", detalle: "Domingo a miércoles", precio: 85, destacado: false },
  { clave: "finde", titulo: "Fin de semana", detalle: "Jueves, viernes y sábado", precio: 120, destacado: true },
];

/** PDF descargable con las mismas tarifas (archivo en /public). */
export const PDF_TARIFAS = "/tarifas-apartamentos-tortola.pdf";

export const REGLAS_TARIFAS: string[] = [
  "Misma tarifa en los tres apartamentos, por noche y hasta 4 personas.",
  "Limpieza final e IVA incluidos.",
  "Estancia mínima: 2 noches.",
  "Fechas especiales (Semana Santa, fin de año, puentes): consúltanos tarifa y disponibilidad.",
  "Mascotas: solo en Jade, consulta el suplemento.",
  "Precios de apertura, sujetos a cambios. Te confirmamos el precio final por correo antes de reservar.",
];
